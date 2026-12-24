'use strict';

import { ActivityDates } from '../../types/localTypes';
import { ApiSettings } from '../../assets/publicTypes';
import { filterFutureDates, httpsPromise, validateCountry, validateHousenumber, validateZipcode, verifyByName } from '../helpers';

const HOSTNAME = 'reinis.nl';
const ADDRESS_PATH = '/postcode';
const ACTION_NAME = 'ensureAnonSessionAction';
// Statuses the website answers with when the action ID belongs to an older build.
const STALE_ACTION_STATUSES = [400, 404, 405, 409];

interface ReinisSession {
  addressId: string;
  cookies: string;
}

/**
 * Reinis has no public calendar API, so this follows what their website does:
 * submit the address to a Next.js server action, which starts an anonymous session, and read the calendar with that session.
 * The ID of the server action changes with every build of the website. It is remembered and only looked up again when it is rejected.
 */
export class ReinisProvider {
  private static actionId: string | null = null;

  constructor(
    private log: (...args: any[]) => void,
    private request: typeof httpsPromise = httpsPromise,
  ) {}

  async reinis(apiSettings: ApiSettings): Promise<ActivityDates[]> {
    this.log('Checking afvalkalender Reinis');

    await validateCountry(apiSettings, 'NL');
    await validateZipcode(apiSettings);
    await validateHousenumber(apiSettings);

    const zipcode = `${apiSettings.zipcode}`.replace(/\s/g, '').toUpperCase();
    const houseNumber = `${apiSettings.housenumber}`.match(/\d+/)?.[0];
    if (!houseNumber) {
      throw new Error('Invalid house number');
    }
    const addition = `${apiSettings.housenumber}`
      .replace(/^\D*\d+/, '')
      .replace(/[^a-zA-Z0-9]/g, '')
      .toUpperCase();

    await this.checkRegion(zipcode, houseNumber);

    const session = await this.startSession(zipcode, houseNumber, addition);
    const calendar = await this.getCalendar(session);

    const fDates: ActivityDates[] = [];
    for (const day of calendar) {
      for (const pickup of day.pickups ?? []) {
        verifyByName(fDates, '', pickup.streamId, new Date(pickup.date));
      }
    }

    return filterFutureDates(fDates);
  }

  /** Cheap check without a session, so finding the provider for an address elsewhere stops after one small request. */
  private async checkRegion(zipcode: string, houseNumber: string): Promise<void> {
    let result: any;
    try {
      const response = await this.get(`/api/proxy/addresses/lookup?postcode=${encodeURIComponent(zipcode)}&huisnummer=${houseNumber}`);
      result = response.body;
    } catch (error) {
      // The server action validates the address as well, so this check is optional.
      this.log(`Reinis address lookup failed: ${error}`);
      return;
    }

    if (result?.ok === true && result.data?.address === null) {
      throw new Error(`No zipcode found for: ${zipcode} (${result.data.reason})`);
    }
  }

  private async startSession(zipcode: string, houseNumber: string, addition: string): Promise<ReinisSession> {
    if (ReinisProvider.actionId) {
      const session = await this.submitAddress(ReinisProvider.actionId, zipcode, houseNumber, addition);
      if (session) return session;

      this.log('Reinis website was updated, looking up the address action again.');
      ReinisProvider.actionId = null;
    }

    const actionId = await this.findActionId();
    const session = await this.submitAddress(actionId, zipcode, houseNumber, addition);
    if (!session) {
      throw new Error('Reinis did not accept the address action.');
    }

    ReinisProvider.actionId = actionId;
    return session;
  }

  private async findActionId(): Promise<string> {
    const page = await this.get(ADDRESS_PATH);
    const scripts = Array.from(new Set(`${page.body}`.match(/\/_next\/static\/chunks\/[\w.~-]+\.js/g) ?? []));
    const actionPattern = new RegExp(`"([0-9a-f]{40,})"[^"]{0,200}"${ACTION_NAME}"`);

    // Scripts specific to the page come last.
    for (const script of scripts.reverse()) {
      try {
        const response = await this.get(script);
        const match = `${response.body}`.match(actionPattern);
        if (match) return match[1];
      } catch (error) {
        this.log(`Could not read Reinis script ${script}: ${error}`);
      }
    }

    throw new Error('Could not find the address action on the Reinis website.');
  }

  /** Returns null when the action ID is no longer valid. */
  private async submitAddress(actionId: string, zipcode: string, houseNumber: string, addition: string): Promise<ReinisSession | null> {
    const body = JSON.stringify([{ postcode: zipcode, huisnummer: houseNumber, ...(addition ? { toev: addition } : {}) }]);

    let response;
    try {
      response = await this.request({
        hostname: HOSTNAME,
        path: ADDRESS_PATH,
        method: 'POST',
        headers: {
          'Next-Action': actionId,
          'Content-Type': 'text/plain;charset=UTF-8',
          'Content-Length': Buffer.byteLength(body),
          Accept: 'text/x-component',
          'User-Agent': 'Homey',
        },
        body,
        family: 4,
      });
    } catch (error) {
      const status = Number(`${(error as Error)?.message}`.match(/failed with status (\d+)/)?.[1]);
      if (STALE_ACTION_STATUSES.includes(status)) return null;
      throw error;
    }

    const result = this.parseActionResult(`${response.body}`);
    if (!result) return null;

    if (result.ok !== true) {
      if (result.error === 'ADDRESS_NOT_FOUND' || result.error === 'ADDRESS_OUT_OF_REGION') {
        throw new Error(`No zipcode found for: ${zipcode} ${houseNumber}${addition} (${result.error})`);
      }
      throw new Error(`Reinis did not accept the address: ${result.error}`);
    }

    return {
      addressId: result.data.addressId,
      cookies: (response.headers['set-cookie'] ?? []).map((cookie) => cookie.split(';')[0]).join('; '),
    };
  }

  /** The answer is a React stream with one `<id>:<value>` per line, the result is the line holding `ok`. */
  private parseActionResult(body: string): any | null {
    for (const line of body.split('\n')) {
      const value = line.slice(line.indexOf(':') + 1);
      if (!value.startsWith('{')) continue;

      try {
        const result = JSON.parse(value);
        if ('ok' in result) return result;
      } catch (error) {
        // Not a JSON line, continue with the next one.
      }
    }

    return null;
  }

  private async getCalendar(session: ReinisSession): Promise<any[]> {
    // The API accepts at most 366 days. Start a week back, as filterFutureDates keeps the last week.
    const from = new Date();
    from.setDate(from.getDate() - 7);
    const to = new Date(from);
    to.setDate(to.getDate() + 365);
    const toDateString = (date: Date) => date.toISOString().slice(0, 10);

    const response = await this.get(
      `/api/proxy/pickups/calendar?addressId=${encodeURIComponent(session.addressId)}&from=${toDateString(from)}&to=${toDateString(to)}`,
      { Cookie: session.cookies },
    );

    const days = (response.body as any)?.data?.days;
    if (!Array.isArray(days)) {
      throw new Error('Invalid calendar response from Reinis.');
    }

    return days;
  }

  private get(path: string, headers: { [key: string]: string } = {}) {
    return this.request({ hostname: HOSTNAME, path, method: 'GET', headers: { 'User-Agent': 'Homey', ...headers }, family: 4 });
  }
}

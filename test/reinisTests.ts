'use strict';

import assert from 'assert';
import { verifyByName } from '../lib/helpers';
import { ReinisProvider } from '../lib/providers/reinis';
import { ApiSettings, TrashType } from '../assets/publicTypes';
import { HttpsPromiseOptions } from '../types/apiRequestTypes';
import { ActivityDates } from '../types/localTypes';

// Offline tests: a small imitation of the Reinis website.
const OLD_ID = 'a'.repeat(42);
const NEW_ID = 'b'.repeat(42);

function createWebsite(options: { actionId: string; address?: object | null; actionResult?: object }) {
  const calls: string[] = [];
  const website = { ...options, calls, bodies: [] as string[], cookie: '' };
  const pickupDate = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  const request = async (req: HttpsPromiseOptions): Promise<any> => {
    const path = req.path.split('?')[0];
    calls.push(`${req.method} ${path}`);

    if (path === '/api/proxy/addresses/lookup') {
      const address = website.address === undefined ? { id: 'address-1' } : website.address;
      return { headers: {}, body: { ok: true, data: { address, reason: address ? null : 'out-of-region' } } };
    }
    if (req.method === 'POST') {
      website.bodies.push(`${req.body}`);
      if (req.headers?.['Next-Action'] !== website.actionId) throw new Error('Request failed with status 409. /postcode');
      const result = website.actionResult ?? { ok: true, data: { addressId: 'address-1' } };
      return { headers: { 'set-cookie': ['at=1; Path=/; HttpOnly', 'rt=2; Path=/'] }, body: `2:"$Sreact.fragment"\n1:${JSON.stringify(result)}\n` };
    }
    if (path === '/postcode') {
      return { headers: {}, body: '<script src="/_next/static/chunks/first.js"></script><script src="/_next/static/chunks/last~1.js"></script>' };
    }
    if (path === '/_next/static/chunks/last~1.js') return { headers: {}, body: 'nothing here' };
    if (path === '/_next/static/chunks/first.js') {
      return { headers: {}, body: `(0,t.createServerReference)("${website.actionId}",t.callServer,void 0,t.findSourceMapURL,"ensureAnonSessionAction")` };
    }
    if (path === '/api/proxy/pickups/calendar') {
      website.cookie = `${req.headers?.Cookie}`;
      const pickups = ['gft', 'opk', 'pmd', 'rest', 'kerstbomen', 'glas', 'textiel'].map((streamId) => ({ streamId, date: pickupDate }));
      return { headers: {}, body: { ok: true, data: { days: [{ date: pickupDate, pickups }] } } };
    }
    throw new Error(`Request failed with status 404. ${path}`);
  };

  return { website, provider: new ReinisProvider(() => {}, request) };
}

const settings = (housenumber = '9') => ({ zipcode: '3206 sn', housenumber, country: 'NL', apiId: 'aknw' }) as ApiSettings;

describe('Waste type matching', function () {
  const matchTypes = (description: string) => {
    const dates: ActivityDates[] = [];
    verifyByName(dates, '', description, new Date());
    return dates.map((entry) => entry.type).sort();
  };

  it('does not count Christmas trees as residual waste', function () {
    assert.deepEqual(matchTypes('kerstbomen'), [TrashType.KERSTBOOM]);
    assert.deepEqual(matchTypes('rst'), [TrashType.REST]);
    assert.deepEqual(matchTypes('Kerstbomen en restafval'), [TrashType.KERSTBOOM, TrashType.REST].sort());
  });
});

describe('Reinis provider', function () {
  beforeEach(function () {
    (ReinisProvider as any).actionId = null;
  });

  it('reads the calendar with the session cookies and maps every waste type', async function () {
    const { website, provider } = createWebsite({ actionId: OLD_ID });
    const result = await provider.reinis(settings());

    assert.deepEqual(
      result.map((entry) => entry.type).sort(),
      [TrashType.GFT, TrashType.PAPIER, TrashType.PMD, TrashType.REST, TrashType.KERSTBOOM, TrashType.GLAS, TrashType.TEXTIEL].sort(),
    );
    assert.ok(result.every((entry) => entry.dates.length === 1));
    assert.equal(website.cookie, 'at=1; rt=2');
    assert.deepEqual(JSON.parse(website.bodies[0]), [{ postcode: '3206SN', huisnummer: '9' }]);
  });

  it('remembers the action ID and looks it up again when the website was updated', async function () {
    const { website, provider } = createWebsite({ actionId: OLD_ID });
    await provider.reinis(settings());

    website.calls.length = 0;
    await provider.reinis(settings());
    assert.deepEqual(website.calls, ['GET /api/proxy/addresses/lookup', 'POST /postcode', 'GET /api/proxy/pickups/calendar']);

    website.actionId = NEW_ID;
    const result = await provider.reinis(settings());
    assert.ok(result.length > 0);
    assert.equal((ReinisProvider as any).actionId, NEW_ID);
  });

  it('stops after one request for an address outside the region', async function () {
    const { website, provider } = createWebsite({ actionId: OLD_ID, address: null });
    await assert.rejects(provider.reinis(settings()), /No zipcode found/);
    assert.deepEqual(website.calls, ['GET /api/proxy/addresses/lookup']);
  });

  it('passes the addition and reports an unknown address', async function () {
    const { website, provider } = createWebsite({ actionId: OLD_ID, actionResult: { ok: false, error: 'ADDRESS_NOT_FOUND' } });
    await assert.rejects(provider.reinis(settings('9-a')), /No zipcode found/);
    assert.deepEqual(JSON.parse(website.bodies[0]), [{ postcode: '3206SN', huisnummer: '9', toev: 'A' }]);
  });
});

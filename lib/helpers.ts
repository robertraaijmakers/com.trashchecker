'use strict';

import https from 'https';
import { HttpsPromiseOptions, HttpsPromiseResponse } from '../types/apiRequestTypes';
import { ActivityDates } from '../types/localTypes';
import { TrashType, ApiSettings } from '../assets/publicTypes';

const DUTCH_MONTHS: { [key: string]: number } = {
  januari: 0,
  februari: 1,
  maart: 2,
  april: 3,
  mei: 4,
  juni: 5,
  juli: 6,
  augustus: 7,
  september: 8,
  oktober: 9,
  november: 10,
  december: 11,
};

export async function httpsPromise(options: HttpsPromiseOptions): Promise<HttpsPromiseResponse> {
  const { body, ...requestOptions } = options;

  return new Promise((resolve, reject) => {
    const req = https.request(requestOptions, (res) => {
      const chunks: Uint8Array[] = [];
      res.on('data', (data: Uint8Array) => chunks.push(data));
      res.on('end', () => {
        if (res.statusCode && res.statusCode !== 200) {
          reject(new Error(`Request failed with status ${res.statusCode}. ${options.path}`));
          return;
        }

        let resBody = Buffer.concat(chunks).toString();
        switch (res.headers['content-type']) {
          case 'application/json':
            try {
              resBody = JSON.parse(resBody);
            } catch (error) {
              reject(new Error(`Exception parsing JSON: ${error}`));
              return;
            }
            break;
          default:
            try {
              resBody = JSON.parse(resBody);
            } catch (error) {
              resBody = resBody.toString();
            }
            break;
        }

        resolve({ body: resBody, headers: res.headers });
      });
    });
    req.on('error', reject);
    if (body) {
      req.write(body);
    }
    req.end();
  });
}

export async function validateCountry(apiSettings: ApiSettings, country: string) {
  if (apiSettings?.country !== country) {
    throw new Error(`This country is not supported, set country: ${apiSettings?.country}, expected country: ${country}.`);
  }

  return true;
}

export async function validateHousenumber(apiSettings: ApiSettings) {
  if (!apiSettings?.housenumber || apiSettings?.housenumber === '') {
    throw new Error('Housenumber should be filled.');
  }

  return true;
}

export async function validateStreet(apiSettings: ApiSettings) {
  if (!apiSettings?.streetname || apiSettings?.streetname === '') {
    throw new Error('Street should be filled.');
  }

  return true;
}

export async function validateCity(apiSettings: ApiSettings) {
  if (!apiSettings?.cityname || apiSettings?.cityname === '') {
    throw new Error('City should be filled.');
  }

  return true;
}

export async function validateZipcode(apiSettings: ApiSettings) {
  if (!apiSettings?.zipcode || apiSettings?.zipcode === '') {
    throw new Error('Zipcode should be filled.');
  }

  return true;
}

export function filterFutureDates(dates: ActivityDates[]): ActivityDates[] {
  const today = new Date();
  today.setDate(today.getDate() - 7); // Include the last week
  today.setHours(0, 0, 0, 0);

  return dates
    .map((activity) => ({
      ...activity,
      dates: activity.dates.filter((date) => {
        const collectionDate = new Date(date);
        collectionDate.setHours(0, 0, 0, 0);
        return collectionDate >= today;
      }),
    }))
    .filter((activity) => activity.dates.length > 0); // Remove activities with no future dates
}

export function addDate(activityDates: ActivityDates[], type: TrashType, date: Date, icon?: string, localText?: string, color?: string): void {
  const activityDate = activityDates.find((activity) => activity.type === type);
  if (activityDate) {
    activityDate.dates.push(date);
  } else {
    activityDates.push({
      type,
      icon,
      color: color === null ? undefined : color,
      localText,
      dates: [date],
    });
  }
}

export function normalizeActivityDates(activityDates: ActivityDates[]): ActivityDates[] {
  for (const entry of activityDates) {
    const deduplicated = Array.from(new Set(entry.dates.map((date) => new Date(date).setHours(0, 0, 0, 0))));
    entry.dates = deduplicated.map((date) => new Date(date)).sort((a, b) => a.getTime() - b.getTime());
  }

  return activityDates;
}

export function formatDate(date: Date | number) {
  var d = new Date(date),
    month = '' + (d.getMonth() + 1),
    day = '' + d.getDate(),
    year = d.getFullYear();

  if (month.length < 2) month = '0' + month;
  if (day.length < 2) day = '0' + day;

  return [year, month, day].join('-');
}

function parseDutchDateParts(input: string): { day: number; month: number; year?: number } | null {
  const parts = input.trim().toLowerCase().split(/\s+/);
  if (parts.length !== 3 && parts.length !== 4) return null;

  const day = parseInt(parts[1], 10);
  const month = DUTCH_MONTHS[parts[2]];
  if (isNaN(day) || month === undefined) return null;

  if (parts.length === 3) {
    return { day, month };
  }

  const year = parseInt(parts[3], 10);
  if (isNaN(year)) return null;

  return { day, month, year };
}

export function parseDutchDate(dutchDate: string, givenYear?: number): Date | null {
  const parsed = parseDutchDateParts(dutchDate);
  if (!parsed) return null;

  const year = givenYear !== undefined ? givenYear : (parsed.year ?? new Date(Date.now()).getFullYear());
  if (isNaN(year)) return null;

  return new Date(Date.UTC(year, parsed.month, parsed.day));
}

export function verifyDate(dateString: string) {
  var dateArray = dateString.split('-');
  if (dateArray[0].length === 4) {
    return new Date(dateString);
  } else {
    return new Date(dateArray[2] + '-' + dateArray[1] + '-' + dateArray[0]);
  }
}

export function verifyByName(activityDates: ActivityDates[], className: string, description: string, date: Date, icon?: string, color?: string): void {
  var foundType: boolean = false;

  if (!description || description === '' || typeof description === undefined) {
    if (className == 'dhm') {
      foundType = true;
      addDate(activityDates, TrashType.TEXTIEL, date, icon, className, color);
    }

    if (foundType === true) {
      return;
    }
  }

  const localDescription = description; // Keep original description
  description = description.toLowerCase(); // Convert description to lowercase for comparison

  if (
    description.indexOf('etensresten') !== -1 ||
    description.indexOf('groente') !== -1 ||
    description.indexOf('gft') !== -1 ||
    description.indexOf('bio') !== -1 ||
    description.indexOf('green') !== -1 ||
    description.indexOf('gfe') !== -1 ||
    description.indexOf('madaffald') !== -1 ||
    description.indexOf('mad/') !== -1 ||
    description.indexOf('/mad') !== -1 ||
    description.indexOf('og mad') !== -1 ||
    description.indexOf('bioaffald') !== -1
  ) {
    addDate(activityDates, TrashType.GFT, date, icon, localDescription, color);
    foundType = true;
  }

  if (
    (description.indexOf('rest') !== -1 && description.indexOf('etensresten') === -1) ||
    description.indexOf('residual') !== -1 ||
    description.indexOf('grey') !== -1 ||
    description.indexOf('sortibak') !== -1 ||
    description.indexOf('huisvuil') !== -1 ||
    (description.indexOf('rst') !== -1 && description.indexOf('kerst') === -1) || // 'rst' is also part of 'kerstboom'
    description.indexOf('restaffald') !== -1
  ) {
    addDate(activityDates, TrashType.REST, date, icon, localDescription, color);
    foundType = true;
  }

  if (
    description.indexOf('pmd') !== -1 ||
    description.indexOf('pbd') !== -1 ||
    description.indexOf('pd') !== -1 ||
    description.indexOf('metaal') !== -1 ||
    description.indexOf('drankkartons') !== -1 ||
    description.indexOf('packages') !== -1 ||
    description.indexOf('emballage') !== -1 ||
    description.indexOf('metal') !== -1 ||
    description.indexOf('drikkekarton') !== -1
  ) {
    addDate(activityDates, TrashType.PMD, date, icon, localDescription, color);
    foundType = true;
  } else if (description.indexOf('plastic') !== -1 || description.indexOf('plast') !== -1 || description.indexOf('plc') !== -1) {
    addDate(activityDates, TrashType.PLASTIC, date, icon, localDescription, color);
    foundType = true;
  }

  if (
    description.indexOf('papier') !== -1 ||
    description.indexOf('paper') !== -1 ||
    description.indexOf('pk') !== -1 ||
    description.indexOf('opk') !== -1 ||
    description.indexOf('papir') !== -1 ||
    description === 'pap'
  ) {
    addDate(activityDates, TrashType.PAPIER, date, icon, localDescription, color);
    foundType = true;
  }

  if (
    description.indexOf('kca') !== -1 ||
    description.indexOf('klein chemisch') !== -1 ||
    description.indexOf('chemisch afval') !== -1 ||
    description.indexOf('chemical waste') !== -1 ||
    description.indexOf('chemisch') !== -1 ||
    description.indexOf('hazardous waste') !== -1 ||
    description.indexOf('farlig avfall') !== -1 ||
    description.indexOf('milieubox') !== -1 ||
    description.indexOf('farligt affald') !== -1 ||
    description.indexOf('chemie') !== -1
  ) {
    addDate(activityDates, TrashType.KCA, date, icon, localDescription, color);
    foundType = true;
  }

  if (
    description.indexOf('snoei') !== -1 ||
    description.indexOf('snoeiafval') !== -1 ||
    description.indexOf('takken') !== -1 ||
    description.indexOf('branches') !== -1 ||
    description.indexOf('pruning') !== -1 ||
    description.indexOf('tuinafval') !== -1 ||
    description.indexOf('haveaffald') !== -1
  ) {
    addDate(activityDates, TrashType.SNOEI, date, icon, localDescription, color);
    foundType = true;
  }

  if (
    description.indexOf('textiel') !== -1 ||
    description.indexOf('retour') !== -1 ||
    description.indexOf('best') !== -1 ||
    description.indexOf('textile') !== -1 ||
    description.indexOf('tekstil') !== -1 ||
    description.indexOf('wijkinzameling') !== -1 ||
    description.indexOf('maas') !== -1 // Mobiel afvalaanbiedstation
  ) {
    addDate(activityDates, TrashType.TEXTIEL, date, icon, localDescription, color);
    foundType = true;
  }

  if (description.indexOf('kerstbomen') !== -1 || description.indexOf('kerst') !== -1 || description.indexOf('christmas') !== -1 || description.indexOf('juletr') !== -1) {
    addDate(activityDates, TrashType.KERSTBOOM, date, icon, localDescription, color);
    foundType = true;
  }

  if (
    description.indexOf('grof') !== -1 ||
    (description.indexOf('vuil') !== -1 && description.indexOf('huisvuil') === -1) ||
    description.indexOf('pruning') !== -1 ||
    description.indexOf('bulky') !== -1 ||
    description.indexOf('storskrald') !== -1
  ) {
    addDate(activityDates, TrashType.GROF, date, icon, localDescription, color);
    foundType = true;
  }

  if (description.indexOf('glas') !== -1 || description.indexOf('milieubus') !== -1) {
    addDate(activityDates, TrashType.GLAS, date, icon, localDescription, color);
    foundType = true;
  }

  if (foundType === false) {
    console.log(`Type not identified: ${description}, ${className}`);
  }
}

export function processWasteData(afvalstromenResponse: any, kalenderResponse: any) {
  let fDates: ActivityDates[] = [];
  let afvalstroomMap: { [key: string]: TrashType } = {};

  // Map afvalstroom_id to waste types
  afvalstromenResponse.forEach((afvalstroom: any) => {
    const checkTitle = afvalstroom.page_title.toUpperCase().replace(/\s+/g, '');
    let collectionType: TrashType | null = null;
    let typeFound = false;

    if (checkTitle.includes('GFT') || checkTitle.includes('GFE') || checkTitle.includes('GROENTE') || checkTitle.includes('GROENE')) {
      collectionType = TrashType.GFT;
      typeFound = true;
    }

    if (checkTitle.includes('PBD') || checkTitle.includes('PMD') || checkTitle.includes('PLASTIC')) {
      collectionType = TrashType.PMD;
      typeFound = true;
    }

    if (checkTitle.includes('PAPIER')) {
      collectionType = TrashType.PAPIER;
      typeFound = true;
    }

    if ((checkTitle.includes('REST') && typeFound === false) || checkTitle.includes('RESTAFVAL') || checkTitle.includes('GRIJZE')) {
      collectionType = TrashType.REST;
      typeFound = true;
    }

    if (checkTitle.includes('TEXTIEL')) {
      collectionType = TrashType.TEXTIEL;
      typeFound = true;
    }

    if (checkTitle.includes('KERSTBOOM') || checkTitle.includes('KERSTBOMEN')) {
      collectionType = TrashType.KERSTBOOM;
      typeFound = true;
    }

    if (checkTitle.includes('GROF')) {
      collectionType = TrashType.GROF;
      typeFound = true;
    }

    if (checkTitle.includes('GLAS')) {
      collectionType = TrashType.GLAS;
      typeFound = true;
    }

    if (checkTitle.includes('SNOEI')) {
      collectionType = TrashType.SNOEI;
      typeFound = true;
    }

    if (checkTitle.includes('KCA') || checkTitle.includes('CHEMISCH')) {
      collectionType = TrashType.KCA;
      typeFound = true;
    }

    if (collectionType === null) {
      console.log(`Couldn't find type: ${checkTitle}.`);
      return;
    }

    afvalstroomMap[afvalstroom.id] = collectionType;
    const activityDate = fDates.find((activity) => activity.type === collectionType);
    if (!activityDate) {
      fDates.push({
        type: collectionType,
        icon: afvalstroom.icon_data,
        color: '',
        localText: afvalstroom.title,
        dates: [],
      });
    }
  });

  // Populate the result with collection dates
  kalenderResponse.forEach((entry: any) => {
    const type = afvalstroomMap[entry.afvalstroom_id];
    if (type) {
      addDate(fDates, type, entry.ophaaldatum);
    }
  });

  return fDates;
}

'use strict';

/*
  Disabled tests are to make sure we don't spam the APIs with requests when not needed.
  Enable tests when needed to test against the APIs.
*/

import { TrashApis } from '../lib/trashapis';
import { describe, it } from 'node:test';
import { ActivityDates } from '../types/localTypes';
import assert from 'assert';
import { ApiSettings, TrashType } from '../assets/publicTypes';
import { processWasteData, verifyByName } from '../lib/helpers';
/*
describe('Blink Manager', function () {
  it('API - Blink Manager', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5741WT',
      housenumber: '9',
      country: 'NL',
      apiId: 'mba',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Blink Manager', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5751ps',
      housenumber: '3',
      country: 'NL',
      apiId: 'mba',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});
*/
describe('GAD - Gooi and Vechtstreek', function () {
  it('API - GAD', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '1221GC',
      housenumber: '79',
      country: 'NL',
      apiId: 'gad',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  //1216CE
});
/*
describe('Kliko Manager', function () {
  it('API - Klikomanager Oude IJsselstreek', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7051AA',
      housenumber: '8',
      country: 'NL',
      apiId: 'kmoij',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiApn', function () {
  it('API - Afvalkalender Alfen aan den Rijn', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2406XT',
      housenumber: '21',
      country: 'NL',
      apiId: 'apn',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiWaalre', function () {
  it('API - Afvalkalender Waalre', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5581GK',
      housenumber: '22',
      country: 'NL',
      apiId: 'akwr',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
    assert.ok(result?.some((entry) => entry.type === TrashType.KCA));
  });
});

describe('TrashApiAkwl', function () {
  it('API - Afvalkalender Westland', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2671BK',
      housenumber: '12',
      country: 'NL',
      apiId: 'akwl',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiRmn', function () {
  it('API - Afvalkalender RMN', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3768MJ',
      housenumber: '40',
      country: 'NL',
      apiId: 'afrm',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAvx', function () {
  it('API - Avalex', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2627AD',
      housenumber: '33',
      country: 'NL',
      apiId: 'avx',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAfrm', function () {
  it('API - Afvalkalender RMN', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3768MJ',
      housenumber: '40',
      country: 'NL',
      apiId: 'afrm',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAkm', function () {
  it('API - Meerlanden', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2134PJ',
      housenumber: '105',
      country: 'NL',
      apiId: 'akm',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiGemas', function () {
  it('API - Afvalkalender Assen', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '9402JW',
      housenumber: '254',
      country: 'NL',
      apiId: 'gemas',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAfc', function () {
  it('API - Mijn Cyclus', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2741jb',
      housenumber: '37',
      country: 'NL',
      apiId: 'afc',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Cyclus (2)', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2914EM',
      housenumber: '107',
      country: 'NL',
      apiId: 'afc',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiSvr', function () {
  it('API - Saver (1)', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4715EP',
      housenumber: '7',
      country: 'NL',
      apiId: 'svr',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Saver (2)', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4707RE',
      housenumber: '1',
      country: 'NL',
      apiId: 'svr',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Saver (3) - Roosendaal', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4702AN',
      housenumber: '7',
      country: 'NL',
      apiId: 'svr',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiRov', function () {
  it('API - Afvalwijzer - Rova', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3824GL',
      housenumber: '11',
      country: 'NL',
      apiId: 'rov',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalwijzer - Rova - Niet bestaand adres', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7461JC',
      housenumber: '12',
      country: 'NL',
      apiId: 'rov',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    try {
      const result = await testAPI(apiSettings);
      assert.ok(false, 'Expected an error for non-existing address');
    } catch (error) {
      console.log('Error caught as expected for non-existing address');
      assert.ok(true);
    }
  });

  it('API - Afvalwijzer - Drimmelen - Bestaand adres', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4924BE',
      housenumber: '2',
      country: 'NL',
      apiId: 'akdr',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiRad', function () {
  it('API - RAD 2', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3241CM',
      housenumber: '22',
      country: 'NL',
      apiId: 'rad',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - RAD', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3284XR',
      housenumber: '17',
      country: 'NL',
      apiId: 'rad',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiRecbe', function () {
  it('API - Afvalkalender Recycle BE - 1', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '8930',
      housenumber: '58',
      country: 'BE',
      apiId: 'recbe',
      cleanApiId: '',
      streetname: 'Rozenstraat',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalkalender Recycle BE - 2', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '1731',
      housenumber: '30',
      country: 'BE',
      apiId: 'recbe',
      cleanApiId: '',
      streetname: 'Plataanlaan',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalkalender Recycle BE - 3', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '9100',
      housenumber: '87',
      country: 'BE',
      apiId: 'recbe',
      cleanApiId: '',
      streetname: 'Paddeschootdreef',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalkalender Recycle BE - 4', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '8470',
      housenumber: '64',
      country: 'BE',
      apiId: 'recbe',
      cleanApiId: '',
      streetname: 'Voetweg',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - RECYCLE BE 5', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2650',
      housenumber: '24',
      country: 'BE',
      apiId: 'recbe',
      cleanApiId: '',
      streetname: 'De Pelgrim',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - RECYCLE BE 6', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '9820-44088',
      housenumber: '24',
      country: 'BE',
      apiId: 'recbe',
      cleanApiId: '',
      streetname: 'Bosstraat',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAvr', function () {
  it('API - Afvalkalender AVRI', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4002AK',
      housenumber: '14',
      country: 'NL',
      apiId: 'avr',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiTwenteMilieu', function () {
  it('API - Afvalkalender Twente Milieu - 1', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7641BR',
      housenumber: '19',
      country: 'NL',
      apiId: 'twm',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalkalender Twente Milieu - 2', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7581TN',
      housenumber: '11',
      country: 'NL',
      apiId: 'twm',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('HuisvuilDenHaag', function () {
  it('API - Huisvuil Den Haag', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2492NN',
      housenumber: '9',
      country: 'NL',
      apiId: 'hkdh',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiRd4', function () {
  it('API - RD4', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '6374BA',
      housenumber: '159',
      country: 'NL',
      apiId: 'rd4',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - RD4 - Toevoeging', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '6471CD',
      housenumber: '57A',
      country: 'NL',
      apiId: 'rd4',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAfw', function () {
  it('API - Mijn Afvalwijzer (7) - Eindhoven', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5632PN',
      housenumber: '42',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Mijn Afvalwijzer (7) - Rotterdam', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3077SJ',
      housenumber: '9',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Mijn Afvalwijzer (1)', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '9821TT',
      housenumber: '9',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalwijzer (2) - #204', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5122GP',
      housenumber: '94',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalwijzer (3)', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '9681TP',
      housenumber: '5',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalwijzer (5) - Extra GFT', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '9321GZ',
      housenumber: '52',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalwijzer (1)', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7007HS',
      housenumber: '35',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalwijzer - Den Bosch', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5231PB',
      housenumber: '4',
      country: 'NL',
      apiId: 'dbafw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afvalwijzer - Den Bosch', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5384HN',
      housenumber: '10',
      country: 'NL',
      apiId: 'dbafw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Mijn Afvalwijzer - Oosterhout', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4902BX',
      housenumber: '42',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Mijn Afvalwijzer - Dongen', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5103NN',
      housenumber: '42',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Mijn Afvalwijzer - Meppel', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7944HB',
      housenumber: '10',
      country: 'NL',
      apiId: 'afw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('Woerden Ximmio', function () {
  it('API - Ximmio - Woerden', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3441AX',
      housenumber: '9',
      country: 'NL',
      apiId: 'akwrd',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAknw', function () {
  it('API - Nissewaard', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3204BJ',
      housenumber: '5',
      country: 'NL',
      apiId: 'aknw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiArei', function () {
  it('API - Area Reiniging', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7812GL',
      housenumber: '280',
      country: 'NL',
      apiId: 'arei',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiArn', function () {
  it('API - Suez', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '6836ME',
      housenumber: '10',
      country: 'NL',
      apiId: 'arn',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiRewl', function () {
  it('API - Waardlanden', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4132BL',
      housenumber: '48',
      country: 'NL',
      apiId: 'rewl',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAfzrd', function () {
  it('API - ZRD - 1', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4569AD',
      housenumber: '26',
      country: 'NL',
      apiId: 'afzrd',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - ZRD - 2 - Lege respons', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4443AK',
      housenumber: '22',
      country: 'NL',
      apiId: 'afzrd',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    console.log(result);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, false);
    assert.equal(result?.length, 0);
  });
});

describe('TrashApiMba', function () {
  it('API - Mijn Blink', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5673RE',
      housenumber: '2',
      country: 'NL',
      apiId: 'mba',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAcb', function () {
  it('API - Circulus Berkel', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7415TW',
      housenumber: '66',
      country: 'NL',
      apiId: 'acb',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Circulus - Henk', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7326RK',
      housenumber: '305',
      country: 'NL',
      apiId: 'acb',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Circulus - Francien', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7425PE',
      housenumber: '40',
      country: 'NL',
      apiId: 'acb',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Circulus - Apeldoorn', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '7331VE',
      housenumber: '42',
      country: 'NL',
      apiId: 'acb',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAfa', function () {
  it('API - Afval App', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5427CB',
      housenumber: '10',
      country: 'NL',
      apiId: 'afa',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Afval App', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5427CW',
      housenumber: '6',
      country: 'NL',
      apiId: 'afa',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiSwf', function () {
  it('API - Afvalkalender Súdwest-Fryslân', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '9021CK',
      housenumber: '27',
      country: 'NL',
      apiId: 'swf',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiAfc', function () {
  it('API - Afvalkalender Cyclus Gouda', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2806KL',
      housenumber: '26',
      country: 'NL',
      apiId: 'afc',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiRwm', function () {
  it('API - RWM', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '6191CE',
      housenumber: '20',
      country: 'NL',
      apiId: 'rwm',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiBAR', function () {
  it('API - BAR', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2992WG',
      housenumber: '19',
      country: 'NL',
      apiId: 'afbar',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiHVC', function () {
  it('API - HVC - 1', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '2671BK',
      housenumber: '12',
      country: 'NL',
      apiId: 'hvc',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - HVC - 2', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '1771AR',
      housenumber: '42',
      country: 'NL',
      apiId: 'hvc',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - HVC - 3 - Monnickendam', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '1141SL',
      housenumber: '15',
      country: 'NL',
      apiId: 'hvc',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiBurgerportaalAssen', function () {
  it('API - HVC', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '9405HA',
      housenumber: '7',
      country: 'NL',
      apiId: 'gemas',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiVenlo', function () {
  it('API - Venlo', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '5922BT',
      housenumber: '48',
      country: 'NL',
      apiId: 'akvnl',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiGroningen', function () {
  it('API - Groningen', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '9712KJ',
      housenumber: '41',
      country: 'NL',
      apiId: 'akgr',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiMijnAfvalzaken', function () {
  it('API - Mijn Afvalzaken', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '1852GK',
      housenumber: '42',
      country: 'NL',
      apiId: 'afz',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiIrado', function () {
  it('API - Irado - 1', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3114PJ',
      housenumber: '23',
      country: 'NL',
      apiId: 'akird',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Irado - 2', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3131SP',
      housenumber: '42',
      country: 'NL',
      apiId: 'akird',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiOmrin', function () {
  it('API - Omrin - 1', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '8925JC',
      housenumber: '66',
      country: 'NL',
      apiId: 'akom',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Omrin - #255', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3845EP',
      housenumber: '51',
      country: 'NL',
      apiId: 'akom',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiLimburgNET', function () {
  it('API - Limburg.NET - 1', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3600',
      housenumber: '67',
      country: 'BE',
      apiId: 'aklbn',
      cleanApiId: '',
      streetname: 'Reinpadstraat',
      cityname: 'Genk',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiReinis', function () {
  it('API - Reinis', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3206SN',
      housenumber: '9',
      country: 'NL',
      apiId: 'aknw',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('ACV', function () {
  it('API - ACV', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3905KA',
      housenumber: '10',
      country: 'NL',
      apiId: 'acv',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashAPI Nederland', function () {
  it('API - TrashAPI Nederland', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4443AK',
      housenumber: '20',
      country: 'NL',
      apiId: 'trapi',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});*/

/*
describe('DiscoveryTests', function () {
  it('API - Unknown', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4443AK',
      housenumber: '20',
      country: 'NL',
      apiId: '',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    let result = null;
    try {
      result = await testDiscovery(apiSettings);
    } catch (error) {
      console.log('Error caught as expected for unknown API');
      assert.ok(true);
      return;
    }

    console.log(result);
    assert.equal(result?.id, null);
    assert.equal(result?.name, null);
  });
});

function testDiscovery(apiSettings: ApiSettings) {
  const trashApis = new TrashApis(console.log);
  try {
    return trashApis.FindApi(apiSettings);
  } catch (error) {
    console.log(error);
  }

  return null;
}*/

describe('TrashApiBurgerportaalUtrecht', function () {
  it('API - Gemeente Utrecht', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3544AA',
      housenumber: '2',
      country: 'NL',
      apiId: 'akut',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });

  it('API - Gemeente Utrecht - Nummer 2s', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '3544NH',
      housenumber: '310',
      country: 'NL',
      apiId: 'akut',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiBurgerportaalBreda', function () {
  it('API - Gemeente Breda', async function () {
    const apiSettings: ApiSettings = {
      zipcode: '4834TJ',
      housenumber: '306',
      country: 'NL',
      apiId: 'akbr',
      cleanApiId: '',
      streetname: '',
      cityname: '',
    };

    const result = await testAPI(apiSettings);
    const isValid = validateApiResults(apiSettings, result);
    assert.equal(isValid, true);
  });
});

describe('TrashApiDenmark', function () {
  const cases: { name: string; apiId: string; zipcode: string; housenumber: string; streetname: string; externalId?: string }[] = [
    { name: 'Vestforbrænding', apiId: 'vfdk', zipcode: '2740', housenumber: '61', streetname: 'Kløvertoften' },
    { name: 'RessourceIndsamling', apiId: 'ridk', zipcode: '2740', housenumber: '61', streetname: 'Kløvertoften' },
    // Identifier based providers: the identifier goes into the externalId field.
    { name: 'Renosyd', apiId: 'rsdk', zipcode: '', housenumber: '', streetname: '', externalId: '013000' },
    { name: 'Reno Djurs', apiId: 'rddk', zipcode: '', housenumber: '', streetname: '', externalId: '46000' },
    { name: 'Kalundborg Kommune', apiId: 'kbdk', zipcode: '', housenumber: '', streetname: '', externalId: '00008d18-0002-0001-4164-647265737320' },
    // Kolding (kodk) has no test case: the id from the Home Assistant sources returns no containers anymore.
  ];

  for (const testCase of cases) {
    it(`API - ${testCase.name}`, async function () {
      const apiSettings: ApiSettings = {
        zipcode: testCase.zipcode,
        housenumber: testCase.housenumber,
        country: 'DK',
        apiId: testCase.apiId,
        cleanApiId: '',
        streetname: testCase.streetname,
        cityname: '',
        externalId: testCase.externalId,
      };

      const result = await testAPI(apiSettings);
      const isValid = validateApiResults(apiSettings, result);
      assert.equal(isValid, true);
    });
  }
});
/*
describe('Danish trash type matching', function () {
  const matchTypes = (description: string) => {
    const dates: ActivityDates[] = [];
    verifyByName(dates, '', description, new Date('2026-11-01'));
    return dates.map((entry) => entry.type).sort();
  };

  it('maps combined bins to several types', function () {
    assert.deepEqual(matchTypes('Mad/Rest affald'), [TrashType.GFT, TrashType.REST].sort());
    assert.deepEqual(matchTypes('Rest og Mad 190 l beh. rest/mad - ny'), [TrashType.GFT, TrashType.REST].sort());
    assert.deepEqual(matchTypes('Papir/Plast & MDK'), [TrashType.PAPIER, TrashType.PLASTIC].sort());
  });

  it('maps single bins', function () {
    assert.deepEqual(matchTypes('Restaffald'), [TrashType.REST]);
    assert.deepEqual(matchTypes('Madaffald'), [TrashType.GFT]);
    assert.deepEqual(matchTypes('Pap'), [TrashType.PAPIER]);
    assert.deepEqual(matchTypes('Haveaffald'), [TrashType.SNOEI]);
    assert.deepEqual(matchTypes('Storskrald'), [TrashType.GROF]);
    assert.deepEqual(matchTypes('Juletræer'), [TrashType.KERSTBOOM]);
    assert.deepEqual(matchTypes('Metal/Glas affald'), [TrashType.GLAS, TrashType.PMD].sort());
  });
});*/

describe('Waste type mapping - afvalstromen', function () {
  it('maps chemical waste to KCA', function () {
    const types = [
      { id: 1, title: 'Klein Chemisch Afval (KCA)', page_title: 'Klein Chemisch Afval (KCA)' },
      { id: 2, title: 'Restafval', page_title: 'Restafval' },
    ];
    const calendar = [
      { afvalstroom_id: 1, ophaaldatum: '2027-03-18' },
      { afvalstroom_id: 2, ophaaldatum: '2027-03-19' },
    ];

    const result = processWasteData(types, calendar);
    assert.deepEqual(
      result.map((entry) => [entry.type, entry.dates.length]),
      [
        [TrashType.KCA, 1],
        [TrashType.REST, 1],
      ],
    );
  });
});

function testAPI(apiSettings: ApiSettings) {
  const trashApis = new TrashApis(console.log);
  try {
    return trashApis.ExecuteApi(apiSettings);
  } catch (error) {
    console.log(error);
  }

  return null;
}

function validateApiResults(apiSettings: ApiSettings, apiResults: ActivityDates[] | null) {
  console.log('Results for: ' + apiSettings.apiId + ' - ' + apiSettings.zipcode + ':' + apiSettings.housenumber);
  console.log(apiResults);

  if (apiResults === null) {
    console.log('Error in API');
    return false;
  } else if (Object.keys(apiResults).length > 0) {
    console.log('API Settings found.');
    return true;
  } else if (Object.keys(apiResults).length === 0) {
    console.log('No information found, go to settings to reset your API settings.');
    return false;
  } else {
    console.log('fail');
    return false;
  }
}

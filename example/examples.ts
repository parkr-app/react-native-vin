import { Asset } from 'expo-asset';

export type Example = {
  id: string;
  title: string;
  note: string;
  expected?: string;
  hasNoVin?: boolean;
  credit: string;
  source?: string;
  module: number;
};

export type ExampleSection = { title: string; data: Example[] };

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;

export const EXAMPLE_SECTIONS: ExampleSection[] = [
  {
    title: 'Labels and plates',
    data: [
      {
        id: 'honda-sticker',
        title: 'Door jamb sticker',
        note: 'Printed label, check digit',
        expected: '1HGCM82633A004352',
        credit: 'Rendered sample for this app',
        module: require('./assets/examples/honda-sticker.jpg'),
      },
      {
        id: 'dodge-sticker',
        title: 'Dodge certification label',
        note: 'Misread B is repaired with the check digit',
        expected: '1D4GP25B03B108775',
        credit: 'Public domain, Wikimedia Commons',
        source: commons('Vin number 11.jpg'),
        module: require('./assets/examples/dodge-sticker.jpg'),
      },
      {
        id: 'jincheng',
        title: 'Jincheng motorcycle plate',
        note: 'Engraved metal plate',
        expected: 'LJCPCBLCX11000237',
        credit: 'Michiel1972, CC BY-SA 3.0, Wikimedia Commons',
        source: commons('Framenummer voorbeeld.jpg'),
        module: require('./assets/examples/jincheng.jpg'),
      },
      {
        id: 'volvo-bus',
        title: 'Volvo bus body plate',
        note: 'Small text among other numbers',
        expected: 'YV3U1W124NA207687',
        credit: 'Hullian111, CC BY-SA 4.0, Wikimedia Commons',
        source: commons('Volvo BZL Demonstrator BV72 KPF Body and Chassis VIN.jpg'),
        module: require('./assets/examples/volvo-bus.jpg'),
      },
      {
        id: 'audi-plate',
        title: 'Audi strut tower plate',
        note: 'European VIN without a check digit',
        expected: 'WAUZZZ8CZRA166666',
        credit: 'Hans Haase, CC BY-SA 3.0, Wikimedia Commons',
        source: commons('VIN - Audi 80-90 B4.JPG'),
        module: require('./assets/examples/audi-plate.jpg'),
      },
      {
        id: 'pegaso',
        title: 'Pegaso truck plate',
        note: 'Weathered plate on a cab',
        expected: 'VS11231T8K4FP1162',
        credit: 'Schumi4ever, CC BY-SA 3.0, Wikimedia Commons',
        source: commons('Pegaso Bocanegra abandonado bastidor.JPG'),
        module: require('./assets/examples/pegaso.jpg'),
      },
      {
        id: 'tesla-windshield',
        title: 'Tesla through the windshield',
        note: 'Tilted plate behind glass',
        expected: 'SFZRE11BX73V00011',
        credit: 'Spencer T., CC BY 2.0, Flickr',
        source: 'https://www.flickr.com/photos/35828669@N00/2893147924',
        module: require('./assets/examples/tesla-windshield.jpg'),
      },
      {
        id: 'xiaomi-su7',
        title: 'Xiaomi SU7 label',
        note: 'VIN among Chinese text',
        expected: 'LNBSC1WK0RB000258',
        credit: 'Shwangtianyuan, CC BY-SA 4.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/w/index.php?curid=147337038',
        module: require('./assets/examples/xiaomi-su7.jpg'),
      },
      {
        id: 'im-l6-sideways',
        title: 'IM L6 door pillar',
        note: 'Label turned sideways',
        expected: 'LSJWT4092RS060367',
        credit: 'Shwangtianyuan, CC BY-SA 4.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/w/index.php?curid=148681233',
        module: require('./assets/examples/im-l6-sideways.jpg'),
      },
      {
        id: 'hongqi-hq9',
        title: 'Hongqi HQ9 label',
        note: 'White print on glossy black',
        expected: 'LFB1F0098N2A75308',
        credit: 'N509FZ, CC BY-SA 4.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/w/index.php?curid=129520755',
        module: require('./assets/examples/hongqi-hq9.jpg'),
      },
      {
        id: 'stelato-s9',
        title: 'Stelato S9 label',
        note: 'Small label at an angle',
        expected: 'LNBSC2UK7RSA02553',
        credit: 'Shwangtianyuan, CC BY-SA 4.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/w/index.php?curid=152383822',
        module: require('./assets/examples/stelato-s9.jpg'),
      },
      {
        id: 'yangwang-u8',
        title: 'Yangwang U8 label',
        note: 'Very small and slanted text',
        expected: 'LGXEK1C42P0851220',
        credit: 'Shwangtianyuan, CC BY-SA 4.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/w/index.php?curid=149646858',
        module: require('./assets/examples/yangwang-u8.jpg'),
      },
      {
        id: 'proton-saga',
        title: 'Proton Saga plate',
        note: 'Scratched metal, no check digit',
        expected: 'PL1BT3STRHB000471',
        credit: 'Aero7MY, CC BY-SA 2.0, Flickr',
        source: 'https://www.flickr.com/photos/60373961@N04/30383932006',
        module: require('./assets/examples/proton-saga.jpg'),
      },
      {
        id: 'proton-persona',
        title: 'Proton Persona plate',
        note: 'Out of focus',
        expected: 'PL1BH6STRHG003745',
        credit: 'Aero7MY, CC BY-SA 2.0, Flickr',
        source: 'https://www.flickr.com/photos/60373961@N04/29258405015',
        module: require('./assets/examples/proton-persona.jpg'),
      },
    ],
  },
  {
    title: 'Hard cases',
    data: [
      {
        id: 'mitsubishi-plate',
        title: 'Mitsubishi compliance plate',
        note: 'Embossed text with low contrast',
        credit: 'SipleDailyUser, CC BY-SA 4.0, Wikimedia Commons',
        source: commons('Vin Sample.jpg'),
        module: require('./assets/examples/mitsubishi-plate.jpg'),
      },
      {
        id: 'audi-stamped',
        title: 'Stamped into the body',
        note: 'Stamped metal needs a trained model',
        credit: 'Hans Haase, CC BY-SA 3.0, Wikimedia Commons',
        source: commons('VIN - Audi 80-90 B4 - 2.JPG'),
        module: require('./assets/examples/audi-stamped.jpg'),
      },
      {
        id: 'windshield',
        title: 'Through the windshield',
        note: 'Too small and behind glass',
        credit: 'Hans Haase, CC BY-SA 3.0, Wikimedia Commons',
        source: commons('VIN - IMG 0467.JPG'),
        module: require('./assets/examples/windshield.jpg'),
      },
      {
        id: 'proton-iriz',
        title: 'Proton Iriz plate',
        note: 'Glare hides the engraving',
        expected: 'PL1BH6LTRFG000650',
        credit: 'Aero7MY, CC BY-SA 2.0, Flickr',
        source: 'https://www.flickr.com/photos/60373961@N04/19123561011',
        module: require('./assets/examples/proton-iriz.jpg'),
      },
      {
        id: 'aito-m9',
        title: 'AITO M9 label',
        note: 'Sharp print on a patterned label',
        expected: 'LM8F7J3B9SC020683',
        credit: 'RichardBi0129, CC BY-SA 4.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/w/index.php?curid=182019645',
        module: require('./assets/examples/aito-m9.jpg'),
      },
      {
        id: 'bmw-m1',
        title: 'BMW M1 plate',
        note: 'A worn 3 can be read as 7',
        expected: 'WBS59910004301248',
        credit: 'Micham6, CC BY-SA 3.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/w/index.php?curid=23389284',
        module: require('./assets/examples/bmw-m1.jpg'),
      },
      {
        id: 'liaz-bus',
        title: 'LiAZ bus plate',
        note: 'Dotted G can be read as 6',
        expected: 'XTY429260G0000877',
        credit: 'Stolbovsky, CC BY-SA 3.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/wiki/File:LiAZ_bus_nameplate.jpg',
        module: require('./assets/examples/liaz-bus.jpg'),
      },
      {
        id: 'nefaz-bus',
        title: 'NefAZ bus plate',
        note: 'VIN split between two boxes',
        expected: 'X1F529900M1004349',
        credit: 'Stolbovsky, CC BY-SA 3.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/wiki/File:NefAZ_bus_nameplate.jpg',
        module: require('./assets/examples/nefaz-bus.jpg'),
      },
      {
        id: 'gm-tcar',
        title: 'GM T-car floor stamp',
        note: 'Tiny stamp, far away',
        credit: 'Hans Haase, CC BY-SA 3.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/wiki/File:VIN_-_Fahrgestellnummer_IMG_0470.JPG',
        module: require('./assets/examples/gm-tcar.jpg'),
      },
    ],
  },
  {
    title: 'No valid VIN',
    data: [
      {
        id: 'gm-plate',
        title: 'GM plate before 1981',
        note: 'Old 13 character number, not a VIN',
        hasNoVin: true,
        credit: 'A62dave, CC BY-SA 3.0, Wikimedia Commons',
        source: commons('Gmcvin.jpg'),
        module: require('./assets/examples/gm-plate.jpg'),
      },
      {
        id: 'tampered',
        title: 'Tampered VIN',
        note: 'Number ground off and stamped again',
        hasNoVin: true,
        credit: 'Thilo Parg, CC BY-SA 3.0, Wikimedia Commons',
        source: 'https://commons.wikimedia.org/wiki/File:Manipulierte_Fahrzeug-Identifizierungsnummer_FIN_VIN.JPG',
        module: require('./assets/examples/tampered.jpg'),
      },
      {
        id: 'inspection-sticker',
        title: 'Inspection sticker',
        note: 'Half of the VIN is scratched out',
        hasNoVin: true,
        credit: 'mroach, CC BY-SA 2.0, Flickr',
        source: 'https://www.flickr.com/photos/73569497@N00/2965647924',
        module: require('./assets/examples/inspection-sticker.jpg'),
      },
      {
        id: 'amphicar',
        title: '1962 Amphicar plate',
        note: 'Six-digit chassis number',
        hasNoVin: true,
        credit: 'Corvair Owner, CC BY-SA 2.0, Flickr',
        source: 'https://www.flickr.com/photos/59398780@N00/1143485157',
        module: require('./assets/examples/amphicar.jpg'),
      },
    ],
  },
];

export async function resolveExampleUri(module: number): Promise<string> {
  const asset = Asset.fromModule(module);
  await asset.downloadAsync();
  return asset.localUri ?? asset.uri;
}

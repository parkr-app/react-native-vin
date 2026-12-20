import { Asset } from 'expo-asset';

export type Example = {
  id: string;
  title: string;
  note: string;
  expected?: string;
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
        id: 'gm-plate',
        title: 'GM plate before 1981',
        note: 'Old 13 character number, not a VIN',
        credit: 'A62dave, CC BY-SA 3.0, Wikimedia Commons',
        source: commons('Gmcvin.jpg'),
        module: require('./assets/examples/gm-plate.jpg'),
      },
    ],
  },
];

export async function resolveExampleUri(module: number): Promise<string> {
  const asset = Asset.fromModule(module);
  await asset.downloadAsync();
  return asset.localUri ?? asset.uri;
}

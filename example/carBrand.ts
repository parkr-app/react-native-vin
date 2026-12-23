import { findBrand } from 'car-logos/brands';
import type { VinInfo } from 'react-native-vin';

const aliases: Record<string, string> = {
  'Renault Dacia': 'Dacia',
  'Opel/Vauxhall': 'Opel',
  'SAIC MG': 'MG',
  'SAIC Volkswagen': 'Volkswagen',
  'SAIC Maxus / LDV': 'Maxus',
  'BMW Brilliance': 'BMW',
  'Beijing Benz': 'Mercedes-Benz',
  'Beijing Hyundai': 'Hyundai',
  'Guangzhou Honda': 'Honda',
  'SsangYong / KG Mobility': 'SsangYong',
};

const companyWords = [
  'automobiles',
  'automóveis',
  'automobile',
  'automotive',
  'auto',
  'cars?',
  'motors?',
  'trucks?',
  'commercial vehicles',
  'professional',
  'sprinter',
];

const places = [
  'algeria',
  'argentina',
  'australia',
  'brazil',
  'chile',
  'colombia',
  'ecuador',
  'europe',
  'germany',
  'india',
  'indonesia',
  'korea',
  'mexico',
  'new zealand',
  'north america',
  'russia',
  'south africa',
  'taiwan',
  'thailand',
  'turkey',
];

const suffix = new RegExp(`(\\s+(${[...companyWords, ...places].join('|')}))+$`, 'i');

export function carBrand({ make, vehicleType }: Pick<VinInfo, 'make' | 'vehicleType'>) {
  if (!make || /trailer/i.test(vehicleType ?? '')) return undefined;
  return findBrand(aliases[make] ?? make) ?? findBrand(make.replace(suffix, ''));
}

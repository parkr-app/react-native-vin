import type { ColorValue } from 'react-native';

export type VinSource = 'barcode' | 'text';

export type VinInfo = {
  vin: string;
  wmi: string;
  vds: string;
  vis: string;
  region?: string;
  country?: string;
  make?: string;
  manufacturer?: string;
  vehicleType?: string;
  modelYears: number[];
  plantCode: string;
  serialNumber: string;
  checkDigit: string;
  checksumValid: boolean;
  checksumRequired: boolean;
};

export type VinResult = {
  vin: string;
  source: VinSource;
  checksumValid: boolean;
  info: VinInfo;
};

export type VinCameraError = {
  code: string;
  message: string;
};

export type VinOverlayStyle = {
  boxColor?: ColorValue;
  boxBorderWidth?: number;
  boxCornerRadius?: number;
  labelBackgroundColor?: ColorValue;
  labelTextColor?: ColorValue;
  labelFontSize?: number;
  showLabel?: boolean;
};

export type BoundingBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

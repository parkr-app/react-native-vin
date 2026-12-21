import type { PermissionResponse } from 'expo-modules-core';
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
  details?: VinDetails;
};

export type VinDetails = {
  modelYear: number;
  model?: string;
  series?: string;
  trim?: string;
  bodyClass?: string;
  doors?: number;
  driveType?: string;
  transmission?: string;
  fuelType?: string;
  secondaryFuelType?: string;
  electrification?: string;
  engineModel?: string;
  engineManufacturer?: string;
  engineConfiguration?: string;
  cylinders?: number;
  displacementLiters?: number;
  horsepower?: number;
  turbo?: boolean;
  batteryType?: string;
  batteryKwh?: number;
  grossWeight?: string;
  plantCity?: string;
  plantState?: string;
  plantCountry?: string;
  plantCompany?: string;
};

export type VinResult = {
  vin: string;
  source: VinSource;
  checksumValid: boolean;
  info: VinInfo;
  box?: BoundingBox;
  frameWidth?: number;
  frameHeight?: number;
};

export interface FrameInfo {
  frameWidth: number;
  frameHeight: number;
}

export type CameraPermissionResponse = PermissionResponse;

export type VinErrorCode = 'ERR_CAMERA' | 'ERR_FILE' | 'ERR_DATA' | 'ERR_LICENSE_REQUIRED';

export type VinCameraError = {
  code: VinErrorCode;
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

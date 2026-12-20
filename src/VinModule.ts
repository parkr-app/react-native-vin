import { requireNativeModule } from 'expo-modules-core';
import type { VinInfo, VinResult } from './types';

type VinNativeModule = {
  isValid(vin: string): boolean;
  decode(vin: string): VinInfo | null;
  findInText(text: string): string[];
  scanImage(uri: string): Promise<VinResult[]>;
  requestCameraPermissionsAsync(): Promise<boolean | { granted?: boolean }>;
};

export const VinModule = requireNativeModule<VinNativeModule>('Vin');

import { requireOptionalNativeModule, UnavailabilityError } from 'expo-modules-core';
import { Platform } from 'react-native';
import type { CameraPermissionResponse, VinInfo, VinResult } from './types';

export interface VinNativeModule {
  isValid(vin: string): boolean;
  decode(vin: string): VinInfo | null;
  findInText(text: string): string[];
  scanImage(uri: string): Promise<VinResult[]>;
  setTelemetryEnabled(enabled: boolean): void;
  setFrameworkVersion(version: string): void;
  getCameraPermissionsAsync(): Promise<CameraPermissionResponse>;
  requestCameraPermissionsAsync(): Promise<CameraPermissionResponse>;
}

let cached: VinNativeModule | null | undefined;

export function getNativeModule(): VinNativeModule | null {
  if (cached === undefined) {
    cached = requireOptionalNativeModule<VinNativeModule>('Vin');
    const { major, minor, patch } = Platform.constants.reactNativeVersion;
    cached?.setFrameworkVersion(`${major}.${minor}.${patch}`);
  }
  return cached;
}

export function requireModule(methodName: string): VinNativeModule {
  const module = getNativeModule();
  if (!module) {
    throw new UnavailabilityError('react-native-vin', methodName);
  }
  return module;
}

import { VinModule } from './VinModule';
import type { VinInfo, VinResult } from './types';

export { VinCameraView } from './VinCameraView';
export type { VinCameraViewProps } from './VinCameraView';
export * from './types';

export function isValidVin(vin: string): boolean {
  return VinModule.isValid(vin);
}

export function decodeVin(vin: string): VinInfo | null {
  return VinModule.decode(vin);
}

export function findVins(text: string): string[] {
  return VinModule.findInText(text);
}

export function scanImage(uri: string): Promise<VinResult[]> {
  return VinModule.scanImage(uri);
}

export async function requestCameraPermission(): Promise<boolean> {
  const response = await VinModule.requestCameraPermissionsAsync();
  return typeof response === 'boolean' ? response : response?.granted === true;
}

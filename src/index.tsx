import { createPermissionHook } from 'expo-modules-core';
import { requireModule } from './VinModule';
import type { BoundingBox, CameraPermissionResponse, FrameInfo, VinInfo, VinResult } from './types';

export { PermissionStatus } from 'expo-modules-core';
export { VinCameraView } from './VinCameraView';
export type { VinCameraViewProps } from './VinCameraView';
export * from './types';

export function isValidVin(vin: string): boolean {
  return requireModule('isValid').isValid(vin);
}

export function decodeVin(vin: string): VinInfo | null {
  return requireModule('decode').decode(vin);
}

export function findVins(text: string): string[] {
  return requireModule('findInText').findInText(text);
}

export function scanImage(uri: string): Promise<VinResult[]> {
  return requireModule('scanImage').scanImage(uri);
}

export function setTelemetryEnabled(enabled: boolean): void {
  requireModule('setTelemetryEnabled').setTelemetryEnabled(enabled);
}

export async function getCameraPermissionsAsync(): Promise<CameraPermissionResponse> {
  return requireModule('getCameraPermissionsAsync').getCameraPermissionsAsync();
}

export async function requestCameraPermissionsAsync(): Promise<CameraPermissionResponse> {
  return requireModule('requestCameraPermissionsAsync').requestCameraPermissionsAsync();
}

export const useCameraPermissions = createPermissionHook({
  getMethod: getCameraPermissionsAsync,
  requestMethod: requestCameraPermissionsAsync,
});

export function toViewRect(
  bbox: BoundingBox,
  frame: FrameInfo,
  view: { width: number; height: number }
): BoundingBox {
  const scale = Math.max(view.width / frame.frameWidth, view.height / frame.frameHeight);
  const displayedWidth = frame.frameWidth * scale;
  const displayedHeight = frame.frameHeight * scale;
  const offsetX = (view.width - displayedWidth) / 2;
  const offsetY = (view.height - displayedHeight) / 2;
  return {
    x: offsetX + bbox.x * displayedWidth,
    y: offsetY + bbox.y * displayedHeight,
    width: bbox.width * displayedWidth,
    height: bbox.height * displayedHeight,
  };
}

import { requireNativeViewManager } from 'expo-modules-core';
import type { StyleProp, ViewStyle } from 'react-native';
import type { VinCameraError, VinResult } from './types';

export type VinCameraViewProps = {
  style?: StyleProp<ViewStyle>;
  isActive?: boolean;
  torch?: boolean;
  zoom?: number;
  showOverlay?: boolean;
  scansBarcodes?: boolean;
  scansText?: boolean;
  onVin?: (result: VinResult) => void;
  onError?: (error: VinCameraError) => void;
};

type NativeProps = Omit<VinCameraViewProps, 'onVin' | 'onError'> & {
  onVin?: (event: { nativeEvent: VinResult }) => void;
  onError?: (event: { nativeEvent: VinCameraError }) => void;
};

const NativeView = requireNativeViewManager<NativeProps>('Vin');

export function VinCameraView({
  isActive = true,
  torch = false,
  zoom = 1,
  showOverlay = true,
  scansBarcodes = true,
  scansText = true,
  onVin,
  onError,
  ...rest
}: VinCameraViewProps) {
  return (
    <NativeView
      {...rest}
      isActive={isActive}
      torch={torch}
      zoom={zoom}
      showOverlay={showOverlay}
      scansBarcodes={scansBarcodes}
      scansText={scansText}
      onVin={onVin ? (event) => onVin(event.nativeEvent) : undefined}
      onError={onError ? (event) => onError(event.nativeEvent) : undefined}
    />
  );
}

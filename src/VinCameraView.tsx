import { requireNativeViewManager } from 'expo-modules-core';
import { useEffect, useMemo } from 'react';
import { Image, processColor, type ColorValue, type StyleProp, type ViewStyle } from 'react-native';
import { getNativeModule } from './VinModule';
import type { BoundingBox, VinCameraError, VinOverlayStyle, VinResult } from './types';

export type VinCameraViewProps = {
  style?: StyleProp<ViewStyle>;
  isActive?: boolean;
  torch?: boolean;
  zoom?: number;
  throttle?: number;
  showOverlay?: boolean;
  overlayStyle?: VinOverlayStyle;
  region?: BoundingBox;
  showRegion?: boolean;
  showFps?: boolean;
  mockImage?: string | number;
  scansBarcodes?: boolean;
  scansText?: boolean;
  onVin?: (result: VinResult) => void;
  onError?: (error: VinCameraError) => void;
};

type NativeOverlayStyle = Omit<VinOverlayStyle, 'boxColor' | 'labelBackgroundColor' | 'labelTextColor'> & {
  boxColor?: number;
  labelBackgroundColor?: number;
  labelTextColor?: number;
};

type NativeProps = Omit<VinCameraViewProps, 'onVin' | 'onError' | 'overlayStyle' | 'mockImage'> & {
  overlayStyle?: NativeOverlayStyle;
  mockImage?: string;
  onVin?: (event: { nativeEvent: VinResult }) => void;
  onError?: (event: { nativeEvent: VinCameraError }) => void;
};

const NativeView = requireNativeViewManager<NativeProps>('Vin');

function toNativeColor(color: ColorValue | undefined): number | undefined {
  if (color == null) return undefined;
  const processed = processColor(color);
  return typeof processed === 'number' ? processed : undefined;
}

function resolveImageUri(source: string | number | undefined): string | undefined {
  if (source == null) return undefined;
  if (typeof source === 'string') return source;
  return Image.resolveAssetSource(source)?.uri;
}

function toNativeOverlayStyle(style: VinOverlayStyle | undefined): NativeOverlayStyle | undefined {
  if (!style) return undefined;
  return {
    ...style,
    boxColor: toNativeColor(style.boxColor),
    labelBackgroundColor: toNativeColor(style.labelBackgroundColor),
    labelTextColor: toNativeColor(style.labelTextColor),
  };
}

export function VinCameraView({
  isActive = true,
  torch = false,
  zoom = 1,
  throttle = 100,
  showOverlay = true,
  overlayStyle,
  showRegion = true,
  showFps = false,
  mockImage,
  scansBarcodes = true,
  scansText = true,
  onVin,
  onError,
  ...rest
}: VinCameraViewProps) {
  const nativeOverlayStyle = useMemo(() => toNativeOverlayStyle(overlayStyle), [overlayStyle]);
  useEffect(() => {
    getNativeModule();
  }, []);
  return (
    <NativeView
      {...rest}
      isActive={isActive}
      torch={torch}
      zoom={zoom}
      throttle={throttle}
      showOverlay={showOverlay}
      overlayStyle={nativeOverlayStyle}
      showRegion={showRegion}
      showFps={showFps}
      mockImage={resolveImageUri(mockImage)}
      scansBarcodes={scansBarcodes}
      scansText={scansText}
      onVin={onVin ? (event) => onVin(event.nativeEvent) : undefined}
      onError={onError ? (event) => onError(event.nativeEvent) : undefined}
    />
  );
}

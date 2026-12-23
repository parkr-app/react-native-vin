import { createContext, useContext, useState, type ReactNode } from 'react';
import type { VinOverlayStyle } from 'react-native-vin';

export type ScanSettings = {
  scansText: boolean;
  scansBarcodes: boolean;
  singleScan: boolean;
};

export const DEFAULT_SETTINGS: ScanSettings = {
  scansText: true,
  scansBarcodes: true,
  singleScan: false,
};

export const MOCK_CAMERA_IMAGE = require('../assets/mock/jincheng-phone.jpg');

export type OverlaySettings = {
  showOverlay: boolean;
  showRegion: boolean;
  boxColor: string;
  boxBorderWidth: number;
  boxCornerRadius: number;
  labelBackgroundColor: string;
  labelTextColor: string;
  labelFontSize: number;
  showLabel: boolean;
};

export const DEFAULT_OVERLAY: OverlaySettings = {
  showOverlay: true,
  showRegion: true,
  boxColor: '#FFD60A',
  boxBorderWidth: 3,
  boxCornerRadius: 6,
  labelBackgroundColor: '#FFD60A',
  labelTextColor: '#1C1C1E',
  labelFontSize: 13,
  showLabel: true,
};

export function toOverlayStyle({ showOverlay, showRegion, ...style }: OverlaySettings): VinOverlayStyle {
  return style;
}

type VinSettingsContextValue = {
  settings: ScanSettings;
  setSettings: (settings: ScanSettings) => void;
  restrictRegion: boolean;
  setRestrictRegion: (restrictRegion: boolean) => void;
  showFps: boolean;
  setShowFps: (showFps: boolean) => void;
  mockCamera: boolean;
  setMockCamera: (mockCamera: boolean) => void;
  overlay: OverlaySettings;
  setOverlay: (overlay: OverlaySettings) => void;
};

const VinSettingsContext = createContext<VinSettingsContextValue | null>(null);

export function VinSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [restrictRegion, setRestrictRegion] = useState(false);
  const [showFps, setShowFps] = useState(false);
  const [mockCamera, setMockCamera] = useState(false);
  const [overlay, setOverlay] = useState(DEFAULT_OVERLAY);
  return (
    <VinSettingsContext.Provider
      value={{
        settings,
        setSettings,
        restrictRegion,
        setRestrictRegion,
        showFps,
        setShowFps,
        mockCamera,
        setMockCamera,
        overlay,
        setOverlay,
      }}
    >
      {children}
    </VinSettingsContext.Provider>
  );
}

export function useVinSettings(): VinSettingsContextValue {
  const ctx = useContext(VinSettingsContext);
  if (!ctx) throw new Error('useVinSettings must be used within a VinSettingsProvider');
  return ctx;
}

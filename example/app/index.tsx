import { useEffect, useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import * as Haptics from 'expo-haptics';
import { useIsFocused } from 'expo-router';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { VinCameraView, useCameraPermissions, type VinResult } from 'react-native-vin';
import { SettingsModal } from '../components/SettingsModal';
import { VinDetailsModal } from '../components/VinDetailsModal';
import { VinList } from '../components/VinList';
import { MOCK_CAMERA_IMAGE, toOverlayStyle, useVinSettings } from '../contexts/VinSettingsContext';

const ZOOM_LEVELS = [1, 2, 3, 5];
const KEEP_AWAKE_TAG = 'scan';
const RECENT_LIMIT = 3;
const SCAN_REGION = { x: 0.05, y: 0.12, width: 0.9, height: 0.25 };

export default function ScanScreen() {
  const { top, bottom } = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const { settings, restrictRegion, showFps, mockCamera, overlay } = useVinSettings();
  const overlayStyle = useMemo(() => toOverlayStyle(overlay), [overlay]);
  const [showSettings, setShowSettings] = useState(false);
  const [permission, requestPermission] = useCameraPermissions({ request: true });
  const [recent, setRecent] = useState<VinResult[]>([]);
  const [opened, setOpened] = useState<VinResult | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [torch, setTorch] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const scanning = isFocused && (mockCamera || !!permission?.granted) && !(settings.singleScan && showDetails);

  const openDetails = (found: VinResult) => {
    setOpened(found);
    setShowDetails(true);
  };

  const onVin = (found: VinResult) => {
    if (!recent.some(({ vin }) => vin === found.vin)) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setRecent([found, ...recent].slice(0, RECENT_LIMIT));
    }
    if (settings.singleScan) openDetails(found);
  };

  const removeRecent = ({ vin }: VinResult) => setRecent(recent.filter((result) => result.vin !== vin));

  useEffect(() => {
    if (!scanning) return;
    activateKeepAwakeAsync(KEEP_AWAKE_TAG);
    return () => {
      deactivateKeepAwake(KEEP_AWAKE_TAG);
    };
  }, [scanning]);

  if (!mockCamera && !permission) return <View style={styles.container} />;

  if (!mockCamera && !permission?.granted) {
    const blocked = permission?.canAskAgain === false;
    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>
          {blocked
            ? 'Camera access was denied. Enable it in Settings to scan VINs.'
            : 'Camera access is needed to scan VINs.'}
        </Text>
        <Pressable
          style={styles.primaryButton}
          onPress={() => (blocked ? Linking.openSettings() : requestPermission())}
        >
          <Text style={styles.primaryButtonText}>{blocked ? 'Open Settings' : 'Grant permission'}</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => setShowSettings(true)}>
          <Text style={styles.secondaryButtonText}>Settings</Text>
        </Pressable>
        <SettingsModal visible={showSettings} onClose={() => setShowSettings(false)} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <VinCameraView
        style={StyleSheet.absoluteFill}
        isActive={scanning}
        torch={torch}
        zoom={zoom}
        scansText={settings.scansText}
        scansBarcodes={settings.scansBarcodes}
        region={restrictRegion ? SCAN_REGION : undefined}
        showRegion={overlay.showRegion}
        showFps={showFps}
        mockImage={mockCamera ? MOCK_CAMERA_IMAGE : undefined}
        showOverlay={overlay.showOverlay}
        overlayStyle={overlayStyle}
        onVin={onVin}
        onError={(e) => setError(`${e.code}: ${e.message}`)}
      />

      <View style={[styles.sideBar, { top: top + 8 }]}>
        <Pressable style={styles.chip} onPress={() => setShowSettings(true)} accessibilityLabel="Settings">
          <Ionicons name="settings-sharp" size={20} color="white" />
        </Pressable>
        {ZOOM_LEVELS.map((level) => (
          <Pressable
            key={level}
            style={[styles.chip, zoom === level && styles.chipActive]}
            onPress={() => setZoom(level)}
          >
            <Text style={[styles.chipText, zoom === level && styles.chipTextActive]}>{level}×</Text>
          </Pressable>
        ))}
        <Pressable style={[styles.chip, torch && styles.chipActive]} onPress={() => setTorch(!torch)}>
          <Ionicons name={torch ? 'flashlight' : 'flashlight-outline'} size={20} color={torch ? '#111827' : 'white'} />
        </Pressable>
      </View>

      {recent.length > 0 ? (
        <View style={[styles.recent, { bottom: bottom + 16 }]}>
          <VinList results={recent} onOpen={openDetails} onRemove={removeRecent} />
        </View>
      ) : (
        <View style={[styles.bottomBar, { bottom: bottom + 16 }]} pointerEvents="none">
          <Text style={error ? styles.error : styles.hint} numberOfLines={2}>
            {error ?? 'Point at a VIN label or barcode'}
          </Text>
        </View>
      )}

      <VinDetailsModal visible={showDetails} result={opened} onClose={() => setShowDetails(false)} />
      <SettingsModal visible={showSettings} onClose={() => setShowSettings(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'black' },
  permissionText: { color: 'white', textAlign: 'center', marginBottom: 16 },
  primaryButton: { backgroundColor: '#FFD60A', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 12, alignItems: 'center' },
  primaryButtonText: { color: '#1C1C1E', fontWeight: '700' },
  secondaryButton: { marginTop: 12, paddingHorizontal: 20, paddingVertical: 12 },
  secondaryButtonText: { color: 'white', fontWeight: '600' },
  recent: { position: 'absolute', left: 16, right: 16 },
  sideBar: { position: 'absolute', right: 16, gap: 8 },
  chip: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(17,24,39,0.85)',
    borderRadius: 999,
  },
  chipActive: { backgroundColor: '#FFD60A' },
  chipText: { color: 'white', fontWeight: '600' },
  chipTextActive: { color: '#1C1C1E' },
  bottomBar: { position: 'absolute', left: 16, right: 16, alignItems: 'center' },
  hint: { color: 'white', fontWeight: '600', textAlign: 'center', textShadowColor: 'black', textShadowRadius: 4 },
  error: { color: '#F87171', fontWeight: '600', textAlign: 'center' },
});

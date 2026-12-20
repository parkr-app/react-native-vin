import { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useIsFocused } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { VinCameraView, requestCameraPermission, type VinResult } from 'react-native-vin';
import { VinInfoCard } from '../components/VinInfoCard';

const ZOOM_LEVELS = [1, 2, 3, 5];
const KEEP_AWAKE_TAG = 'scan';

export default function ScanScreen() {
  const { top, bottom } = useSafeAreaInsets();
  const isFocused = useIsFocused();
  const [granted, setGranted] = useState<boolean | null>(null);
  const [result, setResult] = useState<VinResult | null>(null);
  const [torch, setTorch] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const scanning = isFocused && granted === true && !result;

  useEffect(() => {
    requestCameraPermission().then(setGranted);
  }, []);

  useEffect(() => {
    if (!scanning) return;
    activateKeepAwakeAsync(KEEP_AWAKE_TAG);
    return () => {
      deactivateKeepAwake(KEEP_AWAKE_TAG);
    };
  }, [scanning]);

  if (granted === null) return <View style={styles.container} />;

  if (!granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>Camera access was denied. Enable it in Settings to scan VINs.</Text>
        <Pressable style={styles.primaryButton} onPress={() => Linking.openSettings()}>
          <Text style={styles.primaryButtonText}>Open Settings</Text>
        </Pressable>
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
        onVin={setResult}
        onError={(e) => setError(`${e.code}: ${e.message}`)}
      />

      <View style={[styles.sideBar, { top: top + 8 }]}>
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

      {result ? (
        <View style={[styles.sheet, { paddingBottom: bottom + 16 }]}>
          <ScrollView contentContainerStyle={styles.sheetContent}>
            <Text style={styles.muted}>Read from {result.source}</Text>
            <VinInfoCard info={result.info} />
          </ScrollView>
          <Pressable style={[styles.primaryButton, styles.sheetButton]} onPress={() => setResult(null)}>
            <Text style={styles.primaryButtonText}>Scan again</Text>
          </Pressable>
        </View>
      ) : (
        <View style={[styles.bottomBar, { bottom: bottom + 16 }]} pointerEvents="none">
          <Text style={error ? styles.error : styles.hint} numberOfLines={2}>
            {error ?? 'Point at a VIN label or barcode'}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'black' },
  permissionText: { color: 'white', textAlign: 'center', marginBottom: 16 },
  primaryButton: { backgroundColor: '#FFD60A', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 12, alignItems: 'center' },
  primaryButtonText: { color: '#1C1C1E', fontWeight: '700' },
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
  muted: { color: '#9CA3AF', textAlign: 'center' },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: '75%',
    backgroundColor: '#111827',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  sheetContent: { padding: 16, gap: 12 },
  sheetButton: { marginHorizontal: 16 },
});

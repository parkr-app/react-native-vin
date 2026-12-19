import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import { Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  VinCameraView,
  decodeVin,
  findVins,
  requestCameraPermission,
  scanImage,
  type VinInfo,
  type VinResult,
} from 'react-native-vin';
import { VinInfoCard } from './VinInfoCard';

type Mode = 'scan' | 'photo' | 'type';

const MODES: { key: Mode; label: string }[] = [
  { key: 'scan', label: 'Camera' },
  { key: 'photo', label: 'Photo' },
  { key: 'type', label: 'Type' },
];

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Main />
    </SafeAreaProvider>
  );
}

function Main() {
  const { top, bottom } = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode>('scan');

  return (
    <View style={[styles.root, { paddingTop: top }]}>
      <View style={styles.tabs}>
        {MODES.map(({ key, label }) => (
          <Pressable key={key} style={[styles.tab, mode === key && styles.tabActive]} onPress={() => setMode(key)}>
            <Text style={[styles.tabText, mode === key && styles.tabTextActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>
      <View style={[styles.body, { paddingBottom: bottom }]}>
        {mode === 'scan' ? <ScanMode /> : mode === 'photo' ? <PhotoMode /> : <TypeMode />}
      </View>
    </View>
  );
}

function ScanMode() {
  const [granted, setGranted] = useState<boolean | null>(null);
  const [result, setResult] = useState<VinResult | null>(null);
  const [torch, setTorch] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    requestCameraPermission().then(setGranted);
  }, []);

  if (granted === null) return null;
  if (!granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Camera access is needed to scan VINs.</Text>
        <Pressable style={styles.button} onPress={() => Linking.openSettings()}>
          <Text style={styles.buttonText}>Open Settings</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <VinCameraView
        style={StyleSheet.absoluteFill}
        isActive={!result}
        torch={torch}
        onVin={setResult}
        onError={(e) => setError(`${e.code}: ${e.message}`)}
      />
      <Pressable style={[styles.chip, torch && styles.chipActive]} onPress={() => setTorch(!torch)}>
        <Text style={[styles.chipText, torch && styles.chipTextActive]}>Torch</Text>
      </Pressable>
      {error ? <Text style={[styles.error, styles.cameraError]}>{error}</Text> : null}
      {result ? (
        <ScrollView style={styles.sheet} contentContainerStyle={styles.sheetContent}>
          <Text style={styles.muted}>Read from {result.source}</Text>
          <VinInfoCard info={result.info} />
          <Pressable style={styles.button} onPress={() => setResult(null)}>
            <Text style={styles.buttonText}>Scan again</Text>
          </Pressable>
        </ScrollView>
      ) : (
        <View style={styles.hint} pointerEvents="none">
          <Text style={styles.hintText}>Point at a VIN sticker, barcode or document</Text>
        </View>
      )}
    </View>
  );
}

function PhotoMode() {
  const [results, setResults] = useState<VinResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const pick = async () => {
    setError(null);
    try {
      const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 1 };
      const picked = await ImagePicker.launchImageLibraryAsync(options).catch(() =>
        ImagePicker.launchImageLibraryAsync({ ...options, legacy: true })
      );
      const uri = picked.assets?.[0]?.uri;
      if (picked.canceled || !uri) return;
      setBusy(true);
      setResults(await scanImage(uri));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Pressable style={styles.button} onPress={pick} disabled={busy}>
        <Text style={styles.buttonText}>{busy ? 'Scanning…' : 'Pick a photo'}</Text>
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {results?.length === 0 ? <Text style={styles.muted}>No VIN found in this photo.</Text> : null}
      {results?.map((r) => (
        <View key={r.vin} style={styles.gap}>
          <Text style={styles.muted}>Read from {r.source}</Text>
          <VinInfoCard info={r.info} />
        </View>
      ))}
    </ScrollView>
  );
}

function TypeMode() {
  const [text, setText] = useState('');
  const vins = findVins(text);
  const direct = text.trim().length === 17 ? decodeVin(text.trim()) : null;
  const infos: VinInfo[] = vins.length
    ? vins.map((v) => decodeVin(v)).filter((i): i is VinInfo => i !== null)
    : direct
      ? [direct]
      : [];

  return (
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Type or paste a VIN, or any text containing one"
        placeholderTextColor="#6B7280"
        autoCapitalize="characters"
        autoCorrect={false}
        multiline
      />
      {text.trim() && infos.length === 0 ? <Text style={styles.muted}>No VIN found.</Text> : null}
      {infos.map((info) => (
        <VinInfoCard key={info.vin} info={info} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  flex: { flex: 1 },
  tabs: { flexDirection: 'row', margin: 12, backgroundColor: '#1F2937', borderRadius: 10, padding: 3 },
  tab: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  tabActive: { backgroundColor: '#FFD60A' },
  tabText: { color: '#D1D5DB', fontWeight: '600' },
  tabTextActive: { color: '#111827' },
  body: { flex: 1, backgroundColor: '#111827' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  page: { padding: 16, gap: 16 },
  gap: { gap: 6 },
  muted: { color: '#9CA3AF', textAlign: 'center' },
  error: { color: '#F87171', textAlign: 'center', margin: 12 },
  cameraError: { position: 'absolute', bottom: 72, left: 0, right: 0 },
  button: { backgroundColor: '#FFD60A', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 20, alignItems: 'center' },
  buttonText: { color: '#111827', fontWeight: '700', fontSize: 16 },
  chip: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(0,0,0,0.55)', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 8 },
  chipActive: { backgroundColor: '#FFD60A' },
  chipText: { color: 'white', fontWeight: '600' },
  chipTextActive: { color: '#111827' },
  hint: { position: 'absolute', bottom: 24, left: 16, right: 16, alignItems: 'center' },
  hintText: { color: 'white', backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, overflow: 'hidden' },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '75%', backgroundColor: '#111827', borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  sheetContent: { padding: 16, gap: 12 },
  input: { backgroundColor: '#1F2937', color: 'white', borderRadius: 10, padding: 12, fontSize: 18, fontFamily: 'Menlo', minHeight: 56 },
});

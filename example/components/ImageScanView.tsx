import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { VinResult } from 'react-native-vin';
import type { Example } from '../examples';
import { VinInfoCard } from './VinInfoCard';

export type ImageScan = {
  uri: string;
  results: VinResult[] | null;
  error: string | null;
};

function describeOutcome({ expected, hasNoVin }: Example, found: string[]) {
  if (hasNoVin) return found.length ? 'Read by mistake: there is no valid VIN here' : 'Correct: there is no valid VIN to read here';
  if (expected && found.includes(expected)) return `Read correctly: ${expected}`;
  if (expected) return `${found.length ? 'Misread' : 'Not read'}. The VIN is ${expected}`;
  return found.length ? 'Read, although this is a hard case' : 'Not read. This is a known limit of the built-in text recognition.';
}

export function ImageScanView({ scan, example }: { scan: ImageScan; example?: Example }) {
  const { bottom } = useSafeAreaInsets();
  const found = scan.results?.map((r) => r.vin) ?? [];
  const verdict = example && scan.results ? describeOutcome(example, found) : null;

  return (
    <ScrollView style={styles.background} contentContainerStyle={[styles.page, { paddingBottom: bottom + 24 }]}>
      <Image source={{ uri: scan.uri }} style={styles.preview} resizeMode="contain" />
      {example ? <Text style={styles.credit}>{example.credit}</Text> : null}
      {verdict ? <Text style={styles.verdict}>{verdict}</Text> : null}
      {scan.error ? <Text style={styles.error}>{scan.error}</Text> : null}
      {!scan.results && !scan.error ? <ActivityIndicator color="#FFD60A" /> : null}
      {scan.results?.length === 0 ? <Text style={styles.muted}>No VIN found in this image.</Text> : null}
      {scan.results?.map((r) => (
        <View key={r.vin} style={styles.gap}>
          <Text style={styles.muted}>Read from {r.source}</Text>
          <VinInfoCard info={r.info} />
        </View>
      ))}
    </ScrollView>
  );
}

export function errorMessage(e: unknown) {
  return e instanceof Error ? e.message : String(e);
}

const styles = StyleSheet.create({
  background: { backgroundColor: 'black' },
  page: { padding: 16, gap: 12 },
  gap: { gap: 6 },
  preview: { width: '100%', aspectRatio: 4 / 3, borderRadius: 12, backgroundColor: '#111827' },
  credit: { color: '#6B7280', fontSize: 12, textAlign: 'center' },
  verdict: { color: 'white', fontWeight: '600', textAlign: 'center' },
  muted: { color: '#9CA3AF', textAlign: 'center' },
  error: { color: '#F87171', textAlign: 'center', fontWeight: '600' },
});

import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { decodeVin, findVins, type VinInfo } from 'react-native-vin';
import { VinInfoCard } from '../components/VinInfoCard';

export default function DecodeScreen() {
  const { top, bottom } = useSafeAreaInsets();
  const [text, setText] = useState('');
  const vins = findVins(text);
  const direct = text.trim().length === 17 ? decodeVin(text.trim()) : null;
  const infos: VinInfo[] = vins.length
    ? vins.map((v) => decodeVin(v)).filter((i): i is VinInfo => i !== null)
    : direct
      ? [direct]
      : [];

  return (
    <ScrollView
      style={styles.background}
      contentContainerStyle={[styles.page, { paddingTop: top + 16, paddingBottom: bottom + 24 }]}
      keyboardShouldPersistTaps="handled"
    >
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
  background: { backgroundColor: 'black' },
  page: { padding: 16, gap: 16 },
  muted: { color: '#9CA3AF', textAlign: 'center' },
  input: { backgroundColor: '#1F2937', color: 'white', borderRadius: 10, padding: 12, fontSize: 18, fontFamily: 'Menlo', minHeight: 56 },
});

import { StyleSheet, Text, View } from 'react-native';
import type { VinInfo } from 'react-native-vin';

export function VinInfoCard({ info }: { info: VinInfo }) {
  const rows: [string, string | undefined][] = [
    ['Make', info.make],
    ['Manufacturer', info.manufacturer],
    ['Country', info.country],
    ['Region', info.region],
    ['Vehicle type', info.vehicleType],
    ['Model year', info.modelYears.length ? info.modelYears.join(' or ') : undefined],
    ['WMI', info.wmi],
    ['VDS', info.vds],
    ['Plant', info.plantCode],
    ['Serial', info.serialNumber],
    ['Check digit', `${info.checkDigit} ${info.checksumValid ? 'valid' : info.checksumRequired ? 'invalid' : 'not used'}`],
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.vin} selectable>
        {info.vin}
      </Text>
      {rows
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#1F2937', borderRadius: 12, padding: 16, gap: 6 },
  vin: { color: '#FFD60A', fontSize: 20, fontWeight: '700', fontFamily: 'Menlo', letterSpacing: 1, marginBottom: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  label: { color: '#9CA3AF' },
  value: { color: 'white', fontWeight: '500', flexShrink: 1, textAlign: 'right' },
});

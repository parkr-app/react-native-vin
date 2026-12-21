import { StyleSheet, Text, View } from 'react-native';
import type { VinDetails, VinInfo } from 'react-native-vin';

function engine({ displacementLiters, engineConfiguration, cylinders, horsepower, engineModel }: VinDetails) {
  const parts = [
    displacementLiters ? `${displacementLiters.toFixed(1)} L` : undefined,
    engineConfiguration,
    cylinders ? `${cylinders} cyl` : undefined,
    horsepower ? `${horsepower} hp` : undefined,
    engineModel,
  ];
  return parts.filter(Boolean).join(' · ') || undefined;
}

function place({ plantCity, plantState, plantCountry }: VinDetails) {
  return [plantCity, plantState, plantCountry].filter(Boolean).join(', ') || undefined;
}

export function VinInfoCard({ info }: { info: VinInfo }) {
  const { details } = info;
  const years = details ? [details.modelYear] : info.modelYears;
  const rows: [string, string | undefined][] = [
    ['Make', info.make],
    ['Model', details?.model],
    ['Series', details?.series],
    ['Trim', details?.trim],
    ['Body', details?.bodyClass],
    ['Doors', details?.doors?.toString()],
    ['Engine', details && engine(details)],
    ['Fuel', details?.fuelType],
    ['Electrification', details?.electrification],
    ['Transmission', details?.transmission],
    ['Drive', details?.driveType],
    ['Built in', details && place(details)],
    ['Manufacturer', info.manufacturer],
    ['Country', info.country],
    ['Region', info.region],
    ['Vehicle type', info.vehicleType],
    ['Model year', years.length ? years.join(' or ') : undefined],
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

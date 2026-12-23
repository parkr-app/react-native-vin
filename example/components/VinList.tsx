import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { VinInfo, VinResult } from 'react-native-vin';
import { BrandLogo } from './BrandLogo';

type Props = {
  results: VinResult[];
  onOpen: (result: VinResult) => void;
  onRemove: (result: VinResult) => void;
};

function vehicleTitle({ make, manufacturer, country, modelYears, details }: VinInfo) {
  const year = details?.modelYear ?? (modelYears.length === 1 ? modelYears[0] : undefined);
  return [year, make ?? manufacturer ?? country, details?.model].filter(Boolean).join(' ') || 'Unknown vehicle';
}

export function VinList({ results, onOpen, onRemove }: Props) {
  return (
    <View style={styles.list}>
      {results.map((result) => (
        <View key={result.vin} style={styles.row}>
          <Pressable
            style={({ pressed }) => [styles.open, pressed && styles.pressed]}
            onPress={() => onOpen(result)}
            accessibilityRole="button"
            accessibilityLabel={`${vehicleTitle(result.info)}, ${result.vin}`}
            accessibilityHint="Shows everything known about this vehicle"
          >
            <BrandLogo info={result.info} />
            <View style={styles.texts}>
              <Text style={styles.title} numberOfLines={1}>
                {vehicleTitle(result.info)}
              </Text>
              <Text style={styles.vin} numberOfLines={1}>
                {result.vin}
              </Text>
            </View>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.remove, pressed && styles.pressed]}
            onPress={() => onRemove(result)}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${result.vin}`}
          >
            <Ionicons name="close" size={22} color="#D1D5DB" />
          </Pressable>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: 8 },
  row: { flexDirection: 'row', backgroundColor: 'rgba(17,24,39,0.92)', borderRadius: 16 },
  open: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 16, paddingVertical: 10 },
  remove: { width: 52, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  texts: { flex: 1, gap: 2 },
  title: { color: 'white', fontSize: 16, fontWeight: '700' },
  vin: { color: '#D1D5DB', fontSize: 14, fontFamily: 'Menlo' },
});

import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { VinInfo } from 'react-native-vin';

function vehicleTitle({ make, manufacturer, country, modelYears, details }: VinInfo) {
  const year = details?.modelYear ?? (modelYears.length === 1 ? modelYears[0] : undefined);
  return [year, make ?? manufacturer ?? country, details?.model].filter(Boolean).join(' ') || 'Unknown vehicle';
}

export function VinBanner({ info, onPress }: { info: VinInfo; onPress: () => void }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.banner, pressed && styles.pressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${vehicleTitle(info)}, ${info.vin}`}
      accessibilityHint="Shows everything known about this vehicle"
    >
      <Ionicons name="car-sport" size={24} color="#FFD60A" />
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={1}>
          {vehicleTitle(info)}
        </Text>
        <Text style={styles.vin} numberOfLines={1}>
          {info.vin}
        </Text>
      </View>
      <Ionicons name="chevron-up" size={20} color="#9CA3AF" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(17,24,39,0.92)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  pressed: { opacity: 0.7 },
  texts: { flex: 1, gap: 2 },
  title: { color: 'white', fontSize: 17, fontWeight: '700' },
  vin: { color: '#D1D5DB', fontSize: 14, fontFamily: 'Menlo' },
});

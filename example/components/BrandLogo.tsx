import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { VinInfo } from 'react-native-vin';
import { carBrand } from '../carBrand';

const logos = require.context(
  '../../node_modules/car-logos/dist/png/m',
  false,
  /^(?!.*-(black|white)\.png$).*\.png$/
);
const available = new Set(logos.keys());

function logoSource(info: VinInfo) {
  const file = `./${carBrand(info)?.slug}.png`;
  return available.has(file) ? (logos(file) as ImageSourcePropType) : undefined;
}

export function BrandLogo({ info }: { info: VinInfo }) {
  const source = logoSource(info);
  if (!source) {
    return (
      <View style={styles.box}>
        <Ionicons name="car-sport" size={26} color="#FFD60A" />
      </View>
    );
  }
  return (
    <View style={[styles.box, styles.tile]}>
      <Image source={source} style={styles.logo} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  tile: { backgroundColor: 'white', borderRadius: 10 },
  logo: { width: 34, height: 34 },
});

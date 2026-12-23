import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { VinResult } from 'react-native-vin';
import { VinInfoCard } from './VinInfoCard';

type Props = {
  visible: boolean;
  result: VinResult | null;
  onClose: () => void;
};

export function VinDetailsModal({ visible, result, onClose }: Props) {
  const { bottom } = useSafeAreaInsets();
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.container}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close details" />
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Vehicle details</Text>
            <Pressable accessibilityLabel="Close" hitSlop={12} onPress={onClose}>
              <Ionicons name="close" size={24} color="white" />
            </Pressable>
          </View>
          {result ? (
            <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottom + 16 }]}>
              <VinInfoCard info={result.info} />
              <Text style={styles.source}>Read from {result.source}</Text>
            </ScrollView>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-end' },
  sheet: { maxHeight: '75%', backgroundColor: '#111827', borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  title: { color: 'white', fontSize: 18, fontWeight: '700' },
  content: { paddingHorizontal: 16, gap: 12 },
  source: { color: '#9CA3AF', textAlign: 'center' },
});

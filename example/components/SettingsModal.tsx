import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { Modal, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { DEFAULT_OVERLAY, useVinSettings, type OverlaySettings } from '../contexts/VinSettingsContext';

const COLORS = ['#FFD60A', '#22C55E', '#EF4444', '#3B82F6', '#FFFFFF', '#1C1C1E'];

type Props = {
  visible: boolean;
  onClose: () => void;
};

function SwitchRow({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.label, styles.rowLabel]}>{label}</Text>
      <Switch value={value} onValueChange={onChange} />
    </View>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  digits = 0,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  digits?: number;
  onChange: (value: number) => void;
}) {
  return (
    <>
      <Text style={styles.label}>
        {label}: {value.toFixed(digits)}
      </Text>
      <Slider minimumValue={min} maximumValue={max} step={step} value={value} onValueChange={onChange} />
    </>
  );
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.swatches}>
        {COLORS.map((color) => (
          <Pressable
            key={color}
            accessibilityLabel={color}
            style={[styles.swatch, { backgroundColor: color }, value === color && styles.swatchSelected]}
            onPress={() => onChange(color)}
          />
        ))}
      </View>
    </>
  );
}

export function SettingsModal({ visible, onClose }: Props) {
  const {
    settings,
    setSettings,
    restrictRegion,
    setRestrictRegion,
    showFps,
    setShowFps,
    mockCamera,
    setMockCamera,
    overlay,
    setOverlay,
  } = useVinSettings();
  const update = <K extends keyof OverlaySettings>(key: K) => (value: OverlaySettings[K]) =>
    setOverlay({ ...overlay, [key]: value });

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Settings</Text>
            <Pressable accessibilityLabel="Close" hitSlop={12} style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={20} color="#374151" />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.content}>
            <SwitchRow
              label="Read printed text"
              value={settings.scansText}
              onChange={(scansText) => setSettings({ ...settings, scansText })}
            />
            <SwitchRow
              label="Read barcodes"
              value={settings.scansBarcodes}
              onChange={(scansBarcodes) => setSettings({ ...settings, scansBarcodes })}
            />
            <SwitchRow
              label="Scan one VIN and stop"
              value={settings.singleScan}
              onChange={(singleScan) => setSettings({ ...settings, singleScan })}
            />
            <SwitchRow label="Show FPS" value={showFps} onChange={setShowFps} />
            <SwitchRow label="Restrict scan area" value={restrictRegion} onChange={setRestrictRegion} />
            <SwitchRow label="Dim outside scan area" value={overlay.showRegion} onChange={update('showRegion')} />
            <SwitchRow label="Use test image instead of camera" value={mockCamera} onChange={setMockCamera} />

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Overlay</Text>
              <Pressable onPress={() => setOverlay(DEFAULT_OVERLAY)}>
                <Text style={styles.resetText}>Reset</Text>
              </Pressable>
            </View>

            <SwitchRow label="Show overlay" value={overlay.showOverlay} onChange={update('showOverlay')} />
            <ColorRow label="Box color" value={overlay.boxColor} onChange={update('boxColor')} />
            <SliderRow
              label="Border width"
              value={overlay.boxBorderWidth}
              min={0}
              max={10}
              step={1}
              onChange={update('boxBorderWidth')}
            />
            <SliderRow
              label="Corner radius"
              value={overlay.boxCornerRadius}
              min={0}
              max={24}
              step={1}
              onChange={update('boxCornerRadius')}
            />
            <SwitchRow label="Show label" value={overlay.showLabel} onChange={update('showLabel')} />
            <ColorRow
              label="Label background"
              value={overlay.labelBackgroundColor}
              onChange={update('labelBackgroundColor')}
            />
            <ColorRow label="Label text" value={overlay.labelTextColor} onChange={update('labelTextColor')} />
            <SliderRow
              label="Label font size"
              value={overlay.labelFontSize}
              min={8}
              max={28}
              step={1}
              onChange={update('labelFontSize')}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  sheet: {
    maxHeight: '60%',
    backgroundColor: 'white',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  content: { paddingBottom: 24 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: { fontSize: 18, fontWeight: '700' },
  label: { fontSize: 14, color: '#374151', marginTop: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  rowLabel: { marginTop: 0, flex: 1, marginRight: 12 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 28,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#D1D5DB',
  },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  resetText: { color: '#2563EB', fontWeight: '600' },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 },
  swatch: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  swatchSelected: { borderWidth: 3, borderColor: '#2563EB' },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

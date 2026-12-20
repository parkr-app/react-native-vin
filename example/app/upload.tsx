import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scanImage } from 'react-native-vin';
import { ImageScanView, errorMessage, type ImageScan } from '../components/ImageScanView';
import { pickPhoto } from '../components/pickPhoto';

export default function UploadScreen() {
  const { top } = useSafeAreaInsets();
  const router = useRouter();
  const { uri } = useLocalSearchParams<{ uri?: string }>();
  const [scan, setScan] = useState<ImageScan | null>(null);

  useEffect(() => {
    if (!uri) return;
    let cancelled = false;
    setScan({ uri, results: null, error: null });
    scanImage(uri)
      .then((results) => !cancelled && setScan({ uri, results, error: null }))
      .catch((e) => !cancelled && setScan({ uri, results: null, error: errorMessage(e) }));
    return () => {
      cancelled = true;
    };
  }, [uri]);

  const pickAndScan = async () => {
    const picked = await pickPhoto();
    if (picked) router.setParams({ uri: picked });
  };

  return (
    <View style={[styles.container, { paddingTop: top + 64 }]}>
      {scan ? (
        <ImageScanView scan={scan} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Pick a photo to scan for a VIN.</Text>
        </View>
      )}

      <Pressable style={[styles.uploadButton, { top: top + 8 }]} onPress={pickAndScan}>
        <Text style={styles.uploadButtonText}>Upload photo</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  placeholderText: { color: '#9ca3af', textAlign: 'center', fontSize: 15 },
  uploadButton: {
    position: 'absolute',
    right: 16,
    backgroundColor: 'rgba(17,24,39,0.85)',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  uploadButtonText: { color: 'white', fontWeight: '600' },
});

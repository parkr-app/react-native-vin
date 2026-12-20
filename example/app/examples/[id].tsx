import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { scanImage } from 'react-native-vin';
import { ImageScanView, errorMessage, type ImageScan } from '../../components/ImageScanView';
import { EXAMPLE_SECTIONS, resolveExampleUri } from '../../examples';

export default function ExampleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const example = EXAMPLE_SECTIONS.flatMap((s) => s.data).find((e) => e.id === id);
  const [scan, setScan] = useState<ImageScan | null>(null);

  useEffect(() => {
    if (!example) return;
    let cancelled = false;
    setScan(null);
    (async () => {
      const uri = await resolveExampleUri(example.module);
      if (cancelled) return;
      setScan({ uri, results: null, error: null });
      try {
        const results = await scanImage(uri);
        if (!cancelled) setScan({ uri, results, error: null });
      } catch (e) {
        if (!cancelled) setScan({ uri, results: null, error: errorMessage(e) });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [example]);

  return (
    <>
      <Stack.Screen options={{ title: example?.title ?? 'Example' }} />
      {scan && example ? <ImageScanView scan={scan} example={example} /> : null}
    </>
  );
}

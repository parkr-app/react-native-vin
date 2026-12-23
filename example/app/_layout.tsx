import { NativeTabs } from 'expo-router/native-tabs';
import { StatusBar } from 'expo-status-bar';
import { VinSettingsProvider } from '../contexts/VinSettingsContext';

export default function RootLayout() {
  return (
    <VinSettingsProvider>
      <StatusBar style="light" />
      <NativeTabs tintColor="#FFD60A" labelVisibilityMode="unlabeled">
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Icon sf="camera.viewfinder" md="photo_camera" />
          <NativeTabs.Trigger.Label hidden>Scan</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="upload">
          <NativeTabs.Trigger.Icon sf="square.and.arrow.up" md="upload" />
          <NativeTabs.Trigger.Label hidden>Upload</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="examples">
          <NativeTabs.Trigger.Icon sf="photo.on.rectangle" md="collections" />
          <NativeTabs.Trigger.Label hidden>Examples</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="decode">
          <NativeTabs.Trigger.Icon sf="keyboard" md="keyboard" />
          <NativeTabs.Trigger.Label hidden>Decode</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </VinSettingsProvider>
  );
}

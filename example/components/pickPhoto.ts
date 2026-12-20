import * as ImagePicker from 'expo-image-picker';

export async function pickPhoto(): Promise<string | null> {
  const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 1 };
  try {
    const picked = await ImagePicker.launchImageLibraryAsync(options).catch(() =>
      ImagePicker.launchImageLibraryAsync({ ...options, legacy: true })
    );
    return picked.canceled ? null : (picked.assets?.[0]?.uri ?? null);
  } catch {
    return null;
  }
}

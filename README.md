# react-native-vin

On-device VIN scanner and decoder for React Native and Expo. Reads VINs from printed text and from barcodes (Code 39, Code 128, Data Matrix, QR, PDF417), checks them, and decodes the manufacturer, country and model year offline.

> Private preview. Not published to npm yet.

```sh
npx expo install react-native-vin
```

```json
{ "plugins": [["react-native-vin", { "cameraPermission": "Scan the VIN of your car" }]] }
```

```tsx
import { VinCameraView, decodeVin, requestCameraPermission } from 'react-native-vin';

await requestCameraPermission();

<VinCameraView
  style={{ flex: 1 }}
  onVin={({ vin, source, info }) => console.log(vin, source, info.make, info.modelYears)}
/>;

decodeVin('WVWZZZ1KZ8W123456');
```

| API | What |
| --- | --- |
| `<VinCameraView>` | Camera preview. `onVin` fires once per VIN when it is confirmed. Props: `isActive`, `torch`, `scansBarcodes`, `scansText`, `onError` |
| `scanImage(uri)` | VINs in a photo |
| `decodeVin(vin)` | Offline decoding: region, country, make, manufacturer, vehicle type, model years, plant, serial, check digit |
| `isValidVin(vin)` | 17 valid characters, with a valid check digit where one is required |
| `findVins(text)` | VINs in any text |

## Development

Build the core from source:

```sh
export VIN_CORE_DIR=$HOME/Documents/GitHub/vin-core/core
```

On iOS add `pod 'VinKit', :path => "#{ENV['VIN_CORE_DIR']}/ios"` to the app's Podfile.

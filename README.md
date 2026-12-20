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
| `<VinCameraView>` | Camera preview. `onVin` fires once per VIN when it is confirmed. Props: `isActive`, `torch`, `zoom`, `showOverlay` (live boxes, on by default), `overlayStyle` (box and label colours, widths and font size), `region` (scan only inside `{ x, y, width, height }`, fractions of the view) and `showRegion` (dim outside it), `showFps` (frames scanned per second) and `mockImage` (scan a still image instead of the camera, for simulators and demos; a URI or a `require()`d asset), `scansBarcodes`, `scansText`, `onError` |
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

## Example

The [`example/`](example) app uses the same tab layout as the ALPR example: Scan (live camera with zoom, torch and live boxes), Upload, Examples (sample photos from Wikimedia Commons, credited in `example/assets/examples/CREDITS.md`) and Decode for typed or pasted VINs. It builds the core from a `vin-core` checkout next to this repo; set `VIN_CORE_DIR` to use another one.

```sh
yarn install
yarn example prebuild
yarn example ios
yarn example android
```

If `pod install` fails with `Unicode Normalization not appropriate for ASCII-8BIT`, run it with `LANG=en_US.UTF-8`.

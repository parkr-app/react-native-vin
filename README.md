<p align="center">
  <img src=".github/assets/logo.svg" width="96" height="96" alt="react-native-vin logo">
</p>

<h1 align="center">react-native-vin</h1>

<p align="center">On-device VIN scanner and decoder for React Native and Expo.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/react-native-vin"><img src="https://img.shields.io/npm/v/react-native-vin?color=ffd60a&labelColor=000" alt="npm version"></a>
  <a href="https://github.com/parkr-app/react-native-vin/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/parkr-app/react-native-vin/ci.yml?branch=main&labelColor=000" alt="CI"></a>
  <img src="https://img.shields.io/badge/platforms-iOS%20%7C%20Android-ffd60a?labelColor=000" alt="iOS and Android">
</p>

<p align="center">
  <img src="https://vin.parkr.app/screenshots/ios-scan-tesla.webp" width="200" alt="iPhone: a live scan reads the VIN of a 2007 Tesla through the windshield">
  <img src="https://vin.parkr.app/screenshots/ios-details-honda.webp" width="200" alt="iPhone: a Honda VIN decoded to model, trim, engine and factory">
  <img src="https://vin.parkr.app/screenshots/android-barcode-honda.webp" width="200" alt="Android: a live scan reads the VIN barcode on a Honda label">
  <img src="https://vin.parkr.app/screenshots/android-decode-volkswagen.webp" width="200" alt="Android: a typed Volkswagen VIN decoded to make, factory and model year">
</p>
<p align="center"><sub>The <a href="example">example app</a> on iPhone and Android. Tesla photo: <a href="https://www.flickr.com/photos/35828669@N00/2893147924">Spencer T.</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>, cropped and sharpened. The Honda label is a sample.</sub></p>

- Fully offline, runs on the device (Apple Vision on iOS, bundled ML Kit models on Android)
- Live camera scanning at 30 FPS, with a box around every VIN in view
- Reads printed VINs and barcodes: Code 39, Code 128, Data Matrix, QR and PDF417
- Checks the check digit and combines several reads before it reports a VIN
- Decodes make, manufacturer, country, model year and plant, plus model, trim and engine with the optional offline database (vehicles sold in the US)
- Recognition in photos

**The basic scanner is free, also in production.** PRO features need a license key in release builds and work without one in development builds. See [Licensing](#licensing) and [vin.parkr.app](https://vin.parkr.app/?utm_source=readme-react-native).

## Platforms

One license key covers your app on every platform.

| Platform | Package | Repository |
| --- | --- | --- |
| Expo and React Native | `react-native-vin` on npm | [parkr-app/react-native-vin](https://github.com/parkr-app/react-native-vin) |
| iOS (Swift) | `VinKit` through Swift Package Manager | [parkr-app/vin-ios](https://github.com/parkr-app/vin-ios) |
| Android (Kotlin) | `app.parkr:vin` on Maven Central | [parkr-app/vin-android](https://github.com/parkr-app/vin-android) |
| Flutter | `flutter_vin` on pub.dev | [parkr-app/flutter_vin](https://github.com/parkr-app/flutter_vin) |
| Capacitor | `capacitor-vin` on npm | [parkr-app/capacitor-vin](https://github.com/parkr-app/capacitor-vin) |

## Installation

```sh
npx expo install react-native-vin
```

```json
{ "plugins": [["react-native-vin", { "cameraPermission": "Scan the VIN of your car" }]] }
```

## Usage

```tsx
import { VinCameraView, decodeVin, useCameraPermissions } from 'react-native-vin';

const [permission, requestPermission] = useCameraPermissions({ request: true });

<VinCameraView
  style={{ flex: 1 }}
  isActive={!!permission?.granted}
  onVin={({ vin, source, info }) => console.log(vin, source, info.make, info.modelYears)}
/>;

decodeVin('WVWZZZ1KZ8W123456');
```

| API | What |
| --- | --- |
| `<VinCameraView>` | Camera preview. `onVin` fires once per VIN when it is confirmed. Props: `isActive`, `torch`, `zoom`, `throttle` (minimum milliseconds between `onVin` calls, 100 by default; scanning and boxes are not slowed), `showOverlay` (live boxes, on by default), `overlayStyle` (box and label colours, widths and font size), `region` (scan only inside `{ x, y, width, height }`, fractions of the view) and `showRegion` (dim outside it), `showFps` (frames scanned per second) and `mockImage` (scan a still image instead of the camera, for simulators and demos; a URI or a `require()`d asset), `scansBarcodes`, `scansText`, `onError` |
| `scanImage(uri)` | VINs in a photo (PRO) |
| `decodeVin(vin)` | Offline decoding: region, country, make, manufacturer, vehicle type, model years, plant, serial, check digit |
| `isValidVin(vin)` | 17 valid characters, with a valid check digit where one is required |
| `findVins(text)` | VINs in any text |
| `useCameraPermissions()`, `getCameraPermissionsAsync()`, `requestCameraPermissionsAsync()` | Camera permission, the same API as `expo-camera` |
| `toViewRect(box, frame, view)` | Converts a result's `box` (fractions of the frame) to view coordinates, for drawing your own overlay: `toViewRect(result.box, result, { width, height })` |
| `setTelemetryEnabled(enabled)` | Turns runtime telemetry on or off |

Camera results carry `box` (where the VIN was, as fractions of the upright frame) and `frameWidth` and `frameHeight`. Photo results carry them when the VIN was found in the photo's own orientation.

Errors have a `code`: `ERR_CAMERA`, `ERR_FILE`, `ERR_DATA` or `ERR_LICENSE_REQUIRED`.

## Offline vehicle database (PRO)

Without it, decoding gives the make, country, model year and plant code. The optional database, about 1.9 MB, adds a `details` object with the model, series, trim, body, engine, fuel, transmission, drive and factory. It is read by the native SDK and never goes online. It covers vehicles sold in the US, of every type; for other vehicles `details` is missing. PRO feature: it needs a license key in release builds.

Turn it on in the Expo config plugin and run `npx expo prebuild`:

```json
["react-native-vin", { "offlineDatabase": true }]
```

```ts
decodeVin('1HGCM82633A004352')?.details
```

Without the plugin, add `node_modules/react-native-vin/db/vin-db.bin` to the app target in Xcode and to `android/app/src/main/assets`.

## Licensing

Development builds are debug, iOS simulator, TestFlight and ad-hoc builds. On Android only debuggable builds count, so a release build needs a key on an emulator too. Every feature works in them.

Without a key, release builds fall back quietly and never crash:

- live scanning, `onVin` and offline decoding keep working
- the default throttle, styling and full frame are used
- the overlay and scan region dimming are always shown
- torch and zoom stay off
- `scanImage` rejects with `ERR_LICENSE_REQUIRED`
- `details` from the offline vehicle database is missing
- the camera view shows "VIN: functionality is limited", and each disabled feature is logged once

Get a key at [vin.parkr.app](https://vin.parkr.app/?utm_source=readme-react-native).

Add the key with the config plugin:

```json
["react-native-vin", { "licenseKey": "eyJ2Ijox..." }]
```

Without Expo prebuild, add `VinLicenseKey` (String) to `Info.plist`, and to `AndroidManifest.xml`:

```xml
<meta-data android:name="app.parkr.vin.LICENSE_KEY" android:value="eyJ2Ijox..." />
```

The JavaScript and bridge code in this repository is MIT licensed. The bundled VinKit native SDK is licensed under the [Parkr VIN SDK License Agreement](SDK-LICENSE.md). Third-party data: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Telemetry

The SDK sends small anonymous reports to `vin.parkr.app`. They never contain device or user identifiers, images or VINs.

- **Build time:** when the app is built (Expo prebuild, Gradle, CocoaPods), it sends the app id, platform, build type, versions and license state. Set `DO_NOT_TRACK=1` or `VIN_TELEMETRY=0` in the build environment to turn it off.
- **Runtime:** at most once a day per device, the app sends its app id and version, platform, OS and SDK versions, build type, license state and the names of disabled PRO features. Change it with `setTelemetryEnabled(false)` or the plugin's `telemetry` option.

## Development

Build the core from source:

```sh
export VIN_CORE_DIR=$HOME/Documents/GitHub/vin-core/core
```

On iOS add `pod 'VinKit', :path => "#{ENV['VIN_CORE_DIR']}/ios"` to the app's Podfile.

## Example

The [`example/`](example) app uses the same tab layout as the ALPR example: Scan (live camera with zoom, torch and live boxes), Upload, Examples (sample photos from Wikimedia Commons and Flickr, credited in `example/assets/examples/CREDITS.md`) and Decode for typed or pasted VINs. It builds the core from a `vin-core` checkout next to this repo; set `VIN_CORE_DIR` to use another one.

```sh
yarn install
yarn example prebuild
yarn example ios
yarn example android
```

If `pod install` fails with `Unicode Normalization not appropriate for ASCII-8BIT`, run it with `LANG=en_US.UTF-8`.

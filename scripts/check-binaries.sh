#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
version=$(node -p "require('./package.json').version")
missing=()

plist=ios/VinKit.xcframework/Info.plist
[ -f "$plist" ] || missing+=("$plist")
for slice in ios-arm64 ios-arm64_x86_64-simulator; do
  framework="ios/VinKit.xcframework/$slice/VinKit.framework"
  [ -d "$framework" ] || { missing+=("$framework"); continue; }
  [ -f "$framework/wmi.json" ] || missing+=("$framework/wmi.json")
done

[ -f db/vin-db.bin ] || missing+=("db/vin-db.bin")

extra=$(find ios/VinKit.xcframework \( -name '*.dSYM' -o -name '*.private.swiftinterface' \) 2>/dev/null || true)
if [ -n "$extra" ]; then
  echo "react-native-vin $version: debug symbols or private interfaces must not be packed:" >&2
  echo "$extra" | sed 's/^/  /' >&2
  exit 1
fi

if [ ${#missing[@]} -gt 0 ]; then
  echo "react-native-vin $version: the package must bundle VinKit.xcframework and the vehicle database, but these are missing:" >&2
  printf '  %s\n' "${missing[@]}" >&2
  echo "Run yarn fetch-binaries first." >&2
  exit 1
fi
echo "react-native-vin $version: bundling VinKit.xcframework"

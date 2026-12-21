const fs = require('fs');
const path = require('path');
const {
  AndroidConfig,
  IOSConfig,
  createRunOncePlugin,
  withAndroidManifest,
  withDangerousMod,
  withInfoPlist,
  withXcodeProject,
} = require('expo/config-plugins');
const pkg = require('./package.json');
const { verifyLicenseKey } = require('./plugin/license');
const { sendBuildTelemetry } = require('./plugin/telemetry');

const DEFAULT_CAMERA_PERMISSION = 'Allow $(PRODUCT_NAME) to access your camera to scan VINs.';
const LICENSE_META = 'app.parkr.vin.LICENSE_KEY';
const TELEMETRY_META = 'app.parkr.vin.TELEMETRY_ENABLED';

function licenseState(key, appId, platform) {
  const result = verifyLicenseKey(key, appId);
  if (!result.valid) {
    console.warn(
      `\u001b[33mreact-native-vin: ${result.reason} for ${appId} (${platform}). ` +
        'Pro features will be disabled in release builds. Get a key or a 30-day trial at https://vin.parkr.app\u001b[0m'
    );
    return 'unlicensed';
  }
  return result.payload.trial ? 'trial' : 'licensed';
}

function expoSdkVersion(config) {
  return config.sdkVersion ?? (() => {
    try {
      return require('expo/package.json').version;
    } catch {
      return undefined;
    }
  })();
}

const DATABASE_FILE = 'vin-db.bin';
const DATABASE_SOURCE = path.join(__dirname, 'db', DATABASE_FILE);

function syncDatabase(target, enabled) {
  if (enabled) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(DATABASE_SOURCE, target);
  } else {
    fs.rmSync(target, { force: true });
  }
}

function withOfflineDatabase(config, enabled) {
  config = withDangerousMod(config, [
    'android',
    (config) => {
      syncDatabase(path.join(config.modRequest.platformProjectRoot, 'app/src/main/assets', DATABASE_FILE), enabled);
      return config;
    },
  ]);
  return withXcodeProject(config, (config) => {
    const { platformProjectRoot, projectName } = config.modRequest;
    const filepath = path.join(projectName, DATABASE_FILE);
    syncDatabase(path.join(platformProjectRoot, filepath), enabled);
    if (enabled && !config.modResults.hasFile(filepath)) {
      IOSConfig.XcodeUtils.addResourceFileToGroup({
        filepath,
        groupName: projectName,
        project: config.modResults,
        isBuildFile: true,
        verbose: true,
      });
    } else if (!enabled && config.modResults.hasFile(filepath)) {
      config.modResults.removeResourceFile(filepath, {
        target: IOSConfig.XcodeUtils.getApplicationNativeTarget({ project: config.modResults, projectName }).uuid,
      });
    }
    return config;
  });
}

const withVin = (config, props = {}) => {
  const { cameraPermission, licenseKey, telemetry, offlineDatabase = false } = props;

  config = withOfflineDatabase(config, offlineDatabase);

  config = withInfoPlist(config, (config) => {
    if (cameraPermission !== false) {
      config.modResults.NSCameraUsageDescription =
        cameraPermission || config.modResults.NSCameraUsageDescription || DEFAULT_CAMERA_PERMISSION;
    }
    if (licenseKey) config.modResults.VinLicenseKey = licenseKey;
    if (typeof telemetry === 'boolean') config.modResults.VinTelemetryEnabled = telemetry;
    return config;
  });

  config = withAndroidManifest(config, (config) => {
    const app = AndroidConfig.Manifest.getMainApplicationOrThrow(config.modResults);
    if (licenseKey) AndroidConfig.Manifest.addMetaDataItemToMainApplication(app, LICENSE_META, licenseKey);
    if (typeof telemetry === 'boolean') {
      AndroidConfig.Manifest.addMetaDataItemToMainApplication(app, TELEMETRY_META, String(telemetry));
    }
    return config;
  });

  for (const platform of ['ios', 'android']) {
    config = withDangerousMod(config, [
      platform,
      async (config) => {
        const appId = platform === 'ios' ? config.ios?.bundleIdentifier : config.android?.package;
        if (!appId) return config;
        const state = licenseState(licenseKey, appId, platform);
        await sendBuildTelemetry({
          source: 'expo-prebuild',
          appId,
          platform,
          buildType: process.env.EAS_BUILD_PROFILE ?? 'prebuild',
          sdkVersion: pkg.version,
          framework: 'expo',
          frameworkVersion: expoSdkVersion(config),
          licenseState: state,
          eas: Boolean(process.env.EAS_BUILD),
        });
        return config;
      },
    ]);
  }

  return config;
};

module.exports = createRunOncePlugin(withVin, pkg.name, pkg.version);

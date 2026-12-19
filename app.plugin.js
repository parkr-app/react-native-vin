const { createRunOncePlugin, withInfoPlist } = require('expo/config-plugins');
const pkg = require('./package.json');

const DEFAULT_CAMERA_PERMISSION = 'Allow $(PRODUCT_NAME) to access your camera to scan VINs.';

const withVin = (config, props = {}) =>
  withInfoPlist(config, (config) => {
    if (props.cameraPermission !== false) {
      config.modResults.NSCameraUsageDescription =
        props.cameraPermission || config.modResults.NSCameraUsageDescription || DEFAULT_CAMERA_PERMISSION;
    }
    return config;
  });

module.exports = createRunOncePlugin(withVin, pkg.name, pkg.version);

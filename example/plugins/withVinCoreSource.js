const { withPodfile } = require('expo/config-plugins');

const LINE = "  pod 'VinKit', :path => File.join(ENV['VIN_CORE_DIR'], 'ios') unless ENV['VIN_CORE_DIR'].to_s.empty?";

module.exports = function withVinCoreSource(config) {
  return withPodfile(config, (config) => {
    const contents = config.modResults.contents.replace(/\n\s*pod 'VinKit', .*(?=\n)/, '');
    config.modResults.contents = contents.replace(/(\n\s*use_expo_modules!.*\n)/, `$1${LINE}\n`);
    return config;
  });
};

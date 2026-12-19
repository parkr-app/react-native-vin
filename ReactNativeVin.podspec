require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))
xcframework = File.join(__dir__, "ios", "VinKit.xcframework")

Pod::Spec.new do |s|
  s.name         = "ReactNativeVin"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]
  s.platforms    = { :ios => "15.1" }
  s.source       = { :git => package["repository"]["url"], :tag => "v#{s.version}" }
  s.swift_version = "5.9"
  s.source_files = "ios/*.swift"
  s.frameworks = "AVFoundation", "UIKit"

  if File.exist?(xcframework) && ENV["VIN_CORE_DIR"].to_s.empty?
    s.vendored_frameworks = "ios/VinKit.xcframework"
  else
    s.dependency "VinKit"
  end

  s.dependency "ExpoModulesCore"
end

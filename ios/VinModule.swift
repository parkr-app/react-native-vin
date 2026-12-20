import AVFoundation
import ExpoModulesCore
import UIKit
import VinKit

public class VinModule: Module {
  public func definition() -> ModuleDefinition {
    Name("Vin")

    OnCreate {
      Vin.framework = "react-native"
    }

    Function("setTelemetryEnabled") { (enabled: Bool) in
      Vin.setTelemetryEnabled(enabled)
    }

    Function("setFrameworkVersion") { (version: String) in
      Vin.frameworkVersion = version
    }

    AsyncFunction("getCameraPermissionsAsync") { () -> CameraPermissionResponse in
      CameraPermissionResponse(AVCaptureDevice.authorizationStatus(for: .video))
    }

    Function("isValid") { (vin: String) -> Bool in
      Vin.isValid(vin)
    }

    Function("decode") { (vin: String) -> [String: Any]? in
      Vin.decode(vin)?.dictionary
    }

    Function("findInText") { (text: String) -> [String] in
      Vin.find(inText: text)
    }

    AsyncFunction("scanImage") { (uri: String) -> [[String: Any]] in
      guard let url = uri.hasPrefix("/") ? URL(fileURLWithPath: uri) : URL(string: uri) else {
        throw Exception(name: "VinError", description: "Invalid image URI \(uri)", code: "ERR_FILE")
      }
      do {
        return try Vin.scanImage(contentsOf: url).map(\.dictionary)
      } catch let error as VinError {
        throw Exception(name: "VinError", description: error.message, code: error.code.rawValue)
      }
    }

    AsyncFunction("requestCameraPermissionsAsync") { (promise: Promise) in
      AVCaptureDevice.requestAccess(for: .video) { _ in
        promise.resolve(CameraPermissionResponse(AVCaptureDevice.authorizationStatus(for: .video)))
      }
    }

    View(VinExpoView.self) {
      Prop("isActive") { (view: VinExpoView, value: Bool) in view.camera.isActive = value }
      Prop("torch") { (view: VinExpoView, value: Bool) in view.camera.torch = value }
      Prop("throttle") { (view: VinExpoView, value: Double) in view.camera.throttle = value }
      Prop("zoom") { (view: VinExpoView, value: Double) in view.camera.zoom = value }
      Prop("showOverlay") { (view: VinExpoView, value: Bool) in view.camera.showOverlay = value }
      Prop("region") { (view: VinExpoView, value: RegionRecord?) in view.camera.region = value?.rect }
      Prop("showRegion") { (view: VinExpoView, value: Bool) in view.camera.showRegion = value }
      Prop("showFps") { (view: VinExpoView, value: Bool) in view.camera.showFps = value }
      Prop("mockImage") { (view: VinExpoView, value: String?) in view.camera.mockImage = value }
      Prop("overlayStyle") { (view: VinExpoView, value: OverlayStyleRecord?) in
        view.camera.overlayStyle = value?.style ?? VinOverlayStyle()
      }
      Prop("scansBarcodes") { (view: VinExpoView, value: Bool) in view.camera.scansBarcodes = value }
      Prop("scansText") { (view: VinExpoView, value: Bool) in view.camera.scansText = value }
      Events("onVin", "onError")
    }
  }
}

final class VinExpoView: ExpoView {
  let onVin = EventDispatcher()
  let onError = EventDispatcher()
  let camera = VinCameraView(frame: .zero)

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    clipsToBounds = true
    camera.onVin = { [weak self] result in self?.onVin(result.dictionary) }
    camera.onError = { [weak self] error in self?.onError(["code": error.code.rawValue, "message": error.message]) }
    addSubview(camera)
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    camera.frame = bounds
  }
}

struct OverlayStyleRecord: Record {
  @Field var boxColor: Double?
  @Field var boxBorderWidth: Double?
  @Field var boxCornerRadius: Double?
  @Field var labelBackgroundColor: Double?
  @Field var labelTextColor: Double?
  @Field var labelFontSize: Double?
  @Field var showLabel: Bool?

  init() {}

  var style: VinOverlayStyle {
    var style = VinOverlayStyle()
    style.boxColor = Self.color(boxColor) ?? style.boxColor
    style.boxBorderWidth = boxBorderWidth.map { CGFloat($0) } ?? style.boxBorderWidth
    style.boxCornerRadius = boxCornerRadius.map { CGFloat($0) } ?? style.boxCornerRadius
    style.labelBackgroundColor = Self.color(labelBackgroundColor)
    style.labelTextColor = Self.color(labelTextColor) ?? style.labelTextColor
    style.labelFontSize = labelFontSize.map { CGFloat($0) } ?? style.labelFontSize
    style.showLabel = showLabel ?? style.showLabel
    return style
  }

  private static func color(_ value: Double?) -> UIColor? {
    guard let value else { return nil }
    let argb = UInt32(truncatingIfNeeded: Int64(value))
    return UIColor(
      red: CGFloat((argb >> 16) & 0xFF) / 255,
      green: CGFloat((argb >> 8) & 0xFF) / 255,
      blue: CGFloat(argb & 0xFF) / 255,
      alpha: CGFloat((argb >> 24) & 0xFF) / 255
    )
  }
}

struct RegionRecord: Record {
  @Field var x: Double = 0
  @Field var y: Double = 0
  @Field var width: Double = 0
  @Field var height: Double = 0

  init() {}

  var rect: CGRect? {
    width > 0 && height > 0 ? CGRect(x: x, y: y, width: width, height: height) : nil
  }
}

struct CameraPermissionResponse: Record {
  @Field var status: String = "undetermined"
  @Field var granted: Bool = false
  @Field var canAskAgain: Bool = true
  @Field var expires: String = "never"

  init() {}

  init(_ authorization: AVAuthorizationStatus) {
    switch authorization {
    case .authorized:
      status = "granted"
      granted = true
    case .notDetermined:
      status = "undetermined"
    default:
      status = "denied"
      canAskAgain = false
    }
  }
}

import AVFoundation
import ExpoModulesCore
import UIKit
import VinKit

public class VinModule: Module {
  public func definition() -> ModuleDefinition {
    Name("Vin")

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
      AVCaptureDevice.requestAccess(for: .video) { granted in
        promise.resolve(granted)
      }
    }

    View(VinExpoView.self) {
      Prop("isActive") { (view: VinExpoView, value: Bool) in view.camera.isActive = value }
      Prop("torch") { (view: VinExpoView, value: Bool) in view.camera.torch = value }
      Prop("zoom") { (view: VinExpoView, value: Double) in view.camera.zoom = value }
      Prop("showOverlay") { (view: VinExpoView, value: Bool) in view.camera.showOverlay = value }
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

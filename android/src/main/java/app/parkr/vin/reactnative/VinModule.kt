package app.parkr.vin.reactnative

import android.Manifest
import android.content.Context
import app.parkr.vin.Vin
import app.parkr.vin.VinCameraView
import app.parkr.vin.VinError
import app.parkr.vin.toMap
import expo.modules.interfaces.permissions.Permissions
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.Promise
import expo.modules.kotlin.exception.CodedException
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView

class VinModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("Vin")

    Function("isValid") { vin: String -> Vin.isValid(vin) }

    Function("decode") { vin: String -> Vin.decode(vin)?.toMap() }

    Function("findInText") { text: String -> Vin.findInText(text) }

    AsyncFunction("scanImage") { uri: String ->
      try {
        Vin.scanImage(requireContext(), uri).map { it.toMap() }
      } catch (error: VinError) {
        throw CodedException(error.code.value, error.message, error)
      }
    }

    AsyncFunction("requestCameraPermissionsAsync") { promise: Promise ->
      Permissions.askForPermissionsWithPermissionsManager(appContext.permissions, promise, Manifest.permission.CAMERA)
    }

    View(VinExpoView::class) {
      Prop("isActive") { view: VinExpoView, value: Boolean -> view.camera.isActive = value }
      Prop("torch") { view: VinExpoView, value: Boolean -> view.camera.torch = value }
      Prop("zoom") { view: VinExpoView, value: Double -> view.camera.zoom = value }
      Prop("showOverlay") { view: VinExpoView, value: Boolean -> view.camera.showOverlay = value }
      Prop("scansBarcodes") { view: VinExpoView, value: Boolean -> view.camera.scansBarcodes = value }
      Prop("scansText") { view: VinExpoView, value: Boolean -> view.camera.scansText = value }
      Events("onVin", "onError")
    }
  }

  private fun requireContext(): Context =
    requireNotNull(appContext.reactContext) { "react-native-vin: reactContext is not available yet." }
}

class VinExpoView(context: Context, appContext: AppContext) : ExpoView(context, appContext) {
  override val shouldUseAndroidLayout: Boolean = true

  private val onVin by EventDispatcher()
  private val onError by EventDispatcher()
  val camera = VinCameraView(context)

  init {
    camera.onVin = { onVin(it.toMap()) }
    camera.onError = { onError(mapOf("code" to it.code.value, "message" to (it.message ?: ""))) }
    addView(camera, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
  }
}

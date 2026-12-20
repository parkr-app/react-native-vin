package app.parkr.vin.reactnative

import android.Manifest
import android.content.Context
import android.graphics.RectF
import app.parkr.vin.Vin
import app.parkr.vin.VinCameraView
import app.parkr.vin.VinError
import app.parkr.vin.VinOverlayStyle
import app.parkr.vin.toMap
import expo.modules.interfaces.permissions.Permissions
import expo.modules.kotlin.AppContext
import expo.modules.kotlin.Promise
import expo.modules.kotlin.exception.CodedException
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.records.Field
import expo.modules.kotlin.records.Record
import expo.modules.kotlin.viewevent.EventDispatcher
import expo.modules.kotlin.views.ExpoView

class VinModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("Vin")

    Function("isValid") { vin: String -> Vin.isValid(vin) }

    OnCreate {
      Vin.framework = "react-native"
      appContext.reactContext?.let { Vin.init(it) }
    }

    Function("setTelemetryEnabled") { enabled: Boolean ->
      appContext.reactContext?.let { Vin.init(it) }
      Vin.setTelemetryEnabled(enabled)
    }

    Function("setFrameworkVersion") { version: String ->
      Vin.frameworkVersion = version
    }

    AsyncFunction("getCameraPermissionsAsync") { promise: Promise ->
      Permissions.getPermissionsWithPermissionsManager(appContext.permissions, promise, Manifest.permission.CAMERA)
    }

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
      Prop("throttle") { view: VinExpoView, value: Double -> view.camera.throttle = value.toLong() }
      Prop("zoom") { view: VinExpoView, value: Double -> view.camera.zoom = value }
      Prop("showOverlay") { view: VinExpoView, value: Boolean -> view.camera.showOverlay = value }
      Prop("region") { view: VinExpoView, value: RegionRecord? -> view.camera.region = value?.toRect() }
      Prop("showRegion") { view: VinExpoView, value: Boolean -> view.camera.showRegion = value }
      Prop("showFps") { view: VinExpoView, value: Boolean -> view.camera.showFps = value }
      Prop("mockImage") { view: VinExpoView, value: String? -> view.camera.mockImage = value }
      Prop("overlayStyle") { view: VinExpoView, value: OverlayStyleRecord? ->
        view.camera.overlayStyle = value?.toStyle() ?: VinOverlayStyle()
      }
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

class OverlayStyleRecord(
  @Field val boxColor: Double? = null,
  @Field val boxBorderWidth: Double? = null,
  @Field val boxCornerRadius: Double? = null,
  @Field val labelBackgroundColor: Double? = null,
  @Field val labelTextColor: Double? = null,
  @Field val labelFontSize: Double? = null,
  @Field val showLabel: Boolean? = null,
) : Record {
  fun toStyle(): VinOverlayStyle {
    val defaults = VinOverlayStyle()
    return VinOverlayStyle(
      boxColor = boxColor?.toLong()?.toInt() ?: defaults.boxColor,
      boxBorderWidth = boxBorderWidth?.toFloat() ?: defaults.boxBorderWidth,
      boxCornerRadius = boxCornerRadius?.toFloat() ?: defaults.boxCornerRadius,
      labelBackgroundColor = labelBackgroundColor?.toLong()?.toInt(),
      labelTextColor = labelTextColor?.toLong()?.toInt() ?: defaults.labelTextColor,
      labelFontSize = labelFontSize?.toFloat() ?: defaults.labelFontSize,
      showLabel = showLabel ?: defaults.showLabel,
    )
  }
}

class RegionRecord(
  @Field val x: Double = 0.0,
  @Field val y: Double = 0.0,
  @Field val width: Double = 0.0,
  @Field val height: Double = 0.0,
) : Record {
  fun toRect(): RectF? =
    if (width > 0 && height > 0) RectF(x.toFloat(), y.toFloat(), (x + width).toFloat(), (y + height).toFloat()) else null
}

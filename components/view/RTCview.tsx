import { cssInterop } from "nativewind"
import { createElement, forwardRef } from "react"
import type { ViewProps } from "react-native"
import { View as RNView } from "react-native"

const RTCView = forwardRef<RNView, ViewProps>((props, ref) => {
  return createElement("RCTView", { ...props, ref })
})
RTCView.displayName = "RTCView"
cssInterop(RTCView, {
  className: {
    target: "style",
  },
})
export { RTCView }

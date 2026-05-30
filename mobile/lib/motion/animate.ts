import {
  Easing,
  withSpring,
  withTiming,
  type WithSpringConfig,
  type WithTimingConfig,
} from "react-native-reanimated";

import { spring, type SpringPreset } from "@/constants/design-system/motion";

export function springConfig(preset: SpringPreset = "fluid"): WithSpringConfig {
  return spring[preset];
}

export function runSpring(to: number, preset: SpringPreset = "fluid") {
  "worklet";
  return withSpring(to, springConfig(preset));
}

export function runCalmTiming(
  to: number,
  config?: WithTimingConfig,
) {
  "worklet";
  return withTiming(to, {
    duration: 360,
    easing: Easing.out(Easing.cubic),
    ...config,
  });
}

export function staggerDelay(index: number, baseMs = 48, initialMs = 80) {
  return initialMs + index * baseMs;
}

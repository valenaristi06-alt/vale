import { Extrapolation, interpolate } from "react-native-reanimated";

import { parallax } from "@/constants/design-system/motion";

export function parallaxTranslate(scrollY: number, factor: number = parallax.background) {
  "worklet";
  return scrollY * factor;
}

export function headerCompress(scrollY: number) {
  "worklet";
  const scale = interpolate(
    scrollY,
    [0, 80],
    [1, 0.97],
    Extrapolation.CLAMP,
  );
  const opacity = interpolate(
    scrollY,
    [0, 100],
    [1, 0.9],
    Extrapolation.CLAMP,
  );
  return { scale, opacity };
}

export function titleLift(scrollY: number) {
  "worklet";
  return interpolate(scrollY, [0, 60], [0, -6], Extrapolation.CLAMP);
}

export function contentFadeOnScroll(scrollY: number) {
  "worklet";
  return interpolate(
    scrollY,
    [parallax.fadeStart, parallax.fadeEnd],
    [1, 0.92],
    Extrapolation.CLAMP,
  );
}

import { type ReactNode } from "react";
import { StyleSheet, type ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";

import { parallaxTranslate } from "@/lib/motion/scroll-parallax";

type ParallaxLayerProps = {
  children: ReactNode;
  scrollY: SharedValue<number>;
  factor?: number;
  style?: ViewStyle;
};

export function ParallaxLayer({
  children,
  scrollY,
  factor,
  style,
}: ParallaxLayerProps) {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: parallaxTranslate(scrollY.value, factor) }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, style, animatedStyle]}
    >
      {children}
    </Animated.View>
  );
}

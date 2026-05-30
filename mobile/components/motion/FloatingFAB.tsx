import { type ReactNode } from "react";
import { View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

import { PressableScale } from "@/components/design-system/PressableScale";
import { FloatingSurface } from "@/components/design-system/FloatingSurface";
import { duration, spring } from "@/constants/design-system/motion";
import { microinteractions } from "@/constants/design-system/motion-philosophy";
import { useMotion } from "@/components/motion/MotionProvider";

type FloatingFABProps = {
  children: ReactNode;
  onPress?: () => void;
  style?: { bottom: number; right?: number };
};

/** FAB flotante — entrada desde abajo + sombra float */
export function FloatingFAB({ children, onPress, style }: FloatingFABProps) {
  const { reducedMotion } = useMotion();
  const { haptic } = microinteractions.fabPress;

  const content = (
    <FloatingSurface>
      <PressableScale
        haptic={haptic}
        scalePreset="fluid"
        onPress={onPress}
        style={{
          transform: [{ scale: 1 }],
        }}
      >
        <View className="h-14 flex-row items-center gap-2 rounded-pill bg-ink px-5">
          {children}
        </View>
      </PressableScale>
    </FloatingSurface>
  );

  if (reducedMotion) {
    return (
      <View style={[{ position: "absolute", right: 24 }, style]}>{content}</View>
    );
  }

  return (
    <Animated.View
      entering={FadeInUp.delay(400)
        .duration(duration.slow)
        .springify()
        .damping(spring.cinematic.damping!)
        .stiffness(spring.cinematic.stiffness!)}
      style={[{ position: "absolute", right: 24 }, style]}
    >
      {content}
    </Animated.View>
  );
}

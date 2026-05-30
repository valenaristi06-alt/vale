import { type ReactNode } from "react";
import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

import { spring } from "@/constants/design-system/motion";
import { triggerHaptic } from "@/lib/haptics";
import { useMotion } from "@/components/motion/MotionProvider";

type OnboardingTransitionProps = {
  children: ReactNode;
  onSwipeNext?: () => void;
};

/**
 * Contenedor de onboarding — deslizamiento elástico suave entre pasos.
 */
export function OnboardingTransition({
  children,
  onSwipeNext,
}: OnboardingTransitionProps) {
  const { reducedMotion } = useMotion();
  const translateX = useSharedValue(0);

  const pan = Gesture.Pan()
    .activeOffsetX([-20, 20])
    .onUpdate((e) => {
      if (e.translationX < 0) return;
      translateX.value = e.translationX * 0.35;
    })
    .onEnd((e) => {
      if (e.translationX > 80 && onSwipeNext) {
        void triggerHaptic("select");
        onSwipeNext();
      }
      translateX.value = withSpring(0, spring.elastic);
    });

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: reducedMotion ? 0 : translateX.value }],
  }));

  if (reducedMotion) {
    return <View style={{ flex: 1 }}>{children}</View>;
  }

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[{ flex: 1 }, style]}>{children}</Animated.View>
    </GestureDetector>
  );
}

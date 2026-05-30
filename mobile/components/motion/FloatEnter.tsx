import { type ReactNode } from "react";
import Animated, { FadeInDown } from "react-native-reanimated";

import { duration, spring } from "@/constants/design-system/motion";
import { useMotion } from "@/components/motion/MotionProvider";
import { staggerDelay } from "@/lib/motion/animate";

type FloatEnterProps = {
  children: ReactNode;
  delay?: number;
  index?: number;
};

/** Entrada flotante — modales, sheets, bloques hero */
export function FloatEnter({
  children,
  delay = 0,
  index = 0,
}: FloatEnterProps) {
  const { reducedMotion } = useMotion();
  const resolvedDelay = delay || staggerDelay(index);

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <Animated.View
      entering={FadeInDown.delay(resolvedDelay)
        .duration(duration.slow)
        .springify()
        .damping(spring.cinematic.damping!)
        .stiffness(spring.cinematic.stiffness!)}
    >
      {children}
    </Animated.View>
  );
}

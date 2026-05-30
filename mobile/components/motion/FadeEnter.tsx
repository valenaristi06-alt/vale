import { type ReactNode } from "react";
import Animated, { FadeIn } from "react-native-reanimated";

import { duration, spring } from "@/constants/design-system/motion";
import { useMotion } from "@/components/motion/MotionProvider";
import { staggerDelay } from "@/lib/motion/animate";

type FadeEnterProps = {
  children: ReactNode;
  delay?: number;
  index?: number;
  className?: string;
};

export function FadeEnter({
  children,
  delay = 0,
  index = 0,
  className,
}: FadeEnterProps) {
  const { reducedMotion } = useMotion();
  const resolvedDelay = delay || staggerDelay(index);

  if (reducedMotion) {
    return <Animated.View className={className}>{children}</Animated.View>;
  }

  return (
    <Animated.View
      entering={FadeIn.delay(resolvedDelay)
        .duration(duration.normal)
        .springify()
        .damping(spring.cinematic.damping!)
        .stiffness(spring.cinematic.stiffness!)}
      className={className}
    >
      {children}
    </Animated.View>
  );
}

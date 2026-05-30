import { type ReactNode } from "react";
import Animated, { FadeInDown } from "react-native-reanimated";

import { Card, type CardVariant } from "@/components/design-system/Card";
import { duration, spring } from "@/constants/design-system/motion";
import { useMotion } from "@/components/motion/MotionProvider";
import { staggerDelay } from "@/lib/motion/animate";

type AnimatedCardProps = {
  children: ReactNode;
  index?: number;
  variant?: CardVariant;
  onPress?: () => void;
  className?: string;
};

/** Card con entrada suave y profundidad percibida */
export function AnimatedCard({
  children,
  index = 0,
  variant = "default",
  onPress,
  className = "",
}: AnimatedCardProps) {
  const { reducedMotion } = useMotion();

  const card = (
    <Card variant={variant} onPress={onPress} className={className}>
      {children}
    </Card>
  );

  if (reducedMotion) return card;

  return (
    <Animated.View
      entering={FadeInDown.delay(staggerDelay(index))
        .duration(duration.normal)
        .springify()
        .damping(spring.fluid.damping!)
        .stiffness(spring.fluid.stiffness!)}
    >
      {card}
    </Animated.View>
  );
}

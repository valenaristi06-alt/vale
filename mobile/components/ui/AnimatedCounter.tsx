import { useEffect, useRef, useState } from "react";
import { Text, type TextProps } from "react-native";
import {
  Easing,
  runOnJS,
  useAnimatedReaction,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { duration } from "@/constants/design-system/motion";
import { formatMoney } from "@/lib/format";
import { triggerHaptic } from "@/lib/haptics";

type AnimatedCounterProps = TextProps & {
  value: number;
  durationMs?: number;
  hapticOnSettle?: boolean;
  format?: (n: number) => string;
};

/** Contador premium — desaceleración cúbica, haptic sutil al asentar */
export function AnimatedCounter({
  value,
  durationMs = duration.counter,
  hapticOnSettle = true,
  format = formatMoney,
  className,
  ...rest
}: AnimatedCounterProps) {
  const animatedValue = useSharedValue(0);
  const settled = useRef(false);
  const [label, setLabel] = useState(() => format(0));

  useEffect(() => {
    settled.current = false;
    animatedValue.value = withTiming(value, {
      duration: durationMs,
      easing: Easing.out(Easing.cubic),
    });
  }, [animatedValue, durationMs, value]);

  useAnimatedReaction(
    () => Math.round(animatedValue.value),
    (current, previous) => {
      if (current === previous) return;
      runOnJS(setLabel)(format(current));
      if (
        hapticOnSettle &&
        !settled.current &&
        Math.abs(current - value) < 1
      ) {
        settled.current = true;
        runOnJS(triggerHaptic)("select");
      }
    },
    [value, hapticOnSettle, format],
  );

  return (
    <Text className={className} {...rest}>
      {label}
    </Text>
  );
}

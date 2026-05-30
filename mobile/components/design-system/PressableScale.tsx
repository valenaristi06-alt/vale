import { type ReactNode } from "react";
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { spring as springTokens } from "@/constants/design-system";
import { triggerHaptic, type HapticIntent } from "@/lib/haptics";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type PressableScaleProps = PressableProps & {
  children: ReactNode;
  haptic?: HapticIntent;
  scalePreset?: keyof typeof springTokens;
  style?: StyleProp<ViewStyle>;
};

export function PressableScale({
  children,
  haptic = "navigate",
  scalePreset = "fluid",
  onPress,
  disabled,
  style,
  ...rest
}: PressableScaleProps) {
  const scale = useSharedValue(1);
  const preset = springTokens[scalePreset];

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      disabled={disabled}
      onPress={(e) => {
        void triggerHaptic(haptic);
        onPress?.(e);
      }}
      onPressIn={() => {
        scale.value = withSpring(0.98, preset);
      }}
      onPressOut={() => {
        scale.value = withSpring(1, springTokens.gentle);
      }}
      style={[animatedStyle, style]}
      {...rest}
    >
      {children}
    </AnimatedPressable>
  );
}

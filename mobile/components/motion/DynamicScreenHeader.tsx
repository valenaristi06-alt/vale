import { type ReactNode } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  type SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";

import { Text } from "@/components/design-system/Text";
import { headerCompress, titleLift } from "@/lib/motion/scroll-parallax";
type DynamicScreenHeaderProps = {
  title: string;
  subtitle?: string;
  scrollY: SharedValue<number>;
  trailing?: ReactNode;
};

/** Cabecera cinematográfica — comprime y se desvanece con el scroll */
export function DynamicScreenHeader({
  title,
  subtitle,
  scrollY,
  trailing,
}: DynamicScreenHeaderProps) {
  const containerStyle = useAnimatedStyle(() => {
    const { scale, opacity } = headerCompress(scrollY.value);
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: titleLift(scrollY.value) }],
  }));

  return (
    <Animated.View style={[styles.header, containerStyle]}>
      <Animated.View style={titleStyle}>
        <Text variant="hero">{title}</Text>
      </Animated.View>
      {subtitle ? (
        <Text variant="callout" muted className="mt-2">
          {subtitle}
        </Text>
      ) : null}
      {trailing ? <Animated.View style={styles.trailing}>{trailing}</Animated.View> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 28,
    paddingTop: 8,
  },
  trailing: {
    position: "absolute",
    right: 0,
    top: 8,
  },
});

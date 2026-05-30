import { type ReactNode } from "react";
import { View, type ViewStyle } from "react-native";

import { PressableScale } from "@/components/design-system/PressableScale";
import { radius, shadowStyle, type ShadowLevel } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";
import { cn } from "@/lib/cn";

export type CardVariant = "default" | "elevated" | "insight" | "ghost";

type CardProps = {
  children: ReactNode;
  variant?: CardVariant;
  onPress?: () => void;
  shadow?: ShadowLevel;
  className?: string;
  style?: ViewStyle;
  padded?: boolean;
};

export function Card({
  children,
  variant = "default",
  onPress,
  shadow: shadowLevel = "md",
  className = "",
  style,
  padded = true,
}: CardProps) {
  const { colors } = useDesignTheme();

  const backgroundColor =
    variant === "insight"
      ? colors.insight
      : variant === "ghost"
        ? "transparent"
        : variant === "elevated"
          ? colors.surfaceElevated
          : colors.surface;

  const borderWidth = variant === "ghost" ? 0 : 1;
  const borderColor = variant === "ghost" ? "transparent" : colors.border;

  const content = (
    <View
      className={cn(
        "overflow-hidden rounded-card",
        padded && "px-ds-2xl py-ds-2xl",
        variant !== "ghost" && "shadow-card",
        className,
      )}
      style={[
        {
          backgroundColor,
          borderWidth,
          borderColor,
          borderRadius: radius.card,
          ...shadowStyle(shadowLevel, colors.shadow),
        },
        style,
      ]}
    >
      {children}
    </View>
  );

  if (!onPress) return content;

  return <PressableScale onPress={onPress}>{content}</PressableScale>;
}

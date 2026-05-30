import { type ReactNode } from "react";
import { ActivityIndicator, View } from "react-native";

import { Text } from "@/components/design-system/Text";
import { PressableScale } from "@/components/design-system/PressableScale";
import { radius } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "tonal";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4",
  md: "h-12 px-5",
  lg: "h-14 px-6",
};

const labelVariant: Record<ButtonSize, "subhead" | "callout" | "bodyEmphasis"> = {
  sm: "subhead",
  md: "callout",
  lg: "bodyEmphasis",
};

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "md",
  disabled,
  loading,
  icon,
  fullWidth,
  className = "",
}: ButtonProps) {
  const { colors } = useDesignTheme();

  const bg =
    variant === "primary"
      ? colors.ink
      : variant === "tonal"
        ? colors.accentSoft
        : variant === "secondary"
          ? colors.surfaceMuted
          : "transparent";

  const labelColor =
    variant === "primary"
      ? colors.inkInverse
      : variant === "tonal"
        ? colors.accent
        : colors.ink;

  const borderStyle =
    variant === "secondary"
      ? { borderWidth: 1, borderColor: colors.border }
      : undefined;

  return (
    <PressableScale
      haptic="primary"
      disabled={disabled || loading}
      onPress={onPress}
      style={{ alignSelf: fullWidth ? "stretch" : "flex-start", opacity: disabled ? 0.5 : 1 }}
    >
      <View
        className={cn(
          "flex-row items-center justify-center gap-2 rounded-pill",
          sizeClasses[size],
          fullWidth && "w-full",
          variant === "ghost" && "px-3",
          className,
        )}
        style={[{ backgroundColor: bg, borderRadius: radius.pill }, borderStyle]}
      >
        {loading ? (
          <ActivityIndicator color={labelColor} />
        ) : (
          <>
            {icon}
            <Text
              variant={labelVariant[size]}
              style={{ color: labelColor, fontWeight: "600" }}
            >
              {label}
            </Text>
          </>
        )}
      </View>
    </PressableScale>
  );
}

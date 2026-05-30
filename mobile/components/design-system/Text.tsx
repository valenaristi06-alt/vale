import {
  Text as RNText,
  type TextProps as RNTextProps,
  type TextStyle,
} from "react-native";

import {
  typography,
  typographyClasses,
  type TypographyVariant,
} from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";
import { cn } from "@/lib/cn";

type ValeTextProps = RNTextProps & {
  variant?: TypographyVariant;
  muted?: boolean;
  accent?: boolean;
  className?: string;
};

export function Text({
  variant = "body",
  muted,
  accent,
  className = "",
  style,
  ...props
}: ValeTextProps) {
  const { colors } = useDesignTheme();
  const token = typography[variant];

  const color = accent
    ? colors.accent
    : muted
      ? colors.inkMuted
      : colors.ink;

  return (
    <RNText
      className={cn(typographyClasses[variant], className)}
      style={[
        {
          fontSize: token.fontSize,
          lineHeight: token.lineHeight,
          fontWeight: token.fontWeight as TextStyle["fontWeight"],
          letterSpacing: "letterSpacing" in token ? token.letterSpacing : 0,
          color,
          textTransform:
            "textTransform" in token ? token.textTransform : undefined,
        },
        style,
      ]}
      {...props}
    />
  );
}

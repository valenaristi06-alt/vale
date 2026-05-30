import { BlurView } from "expo-blur";
import { type ReactNode } from "react";
import { Platform, StyleSheet, View, type ViewStyle } from "react-native";

import { blur, radius, type BlurIntensity } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

type BlurChromeProps = {
  children: ReactNode;
  intensity?: BlurIntensity;
  borderRadius?: number;
  style?: ViewStyle;
  fallbackColor?: string;
};

export function BlurChrome({
  children,
  intensity = "chrome",
  borderRadius = radius.pill,
  style,
  fallbackColor,
}: BlurChromeProps) {
  const { colors } = useDesignTheme();
  const tint = colors.blurTint;
  const fallback = fallbackColor ?? colors.tabBar;

  return (
    <View
      style={[
        {
          overflow: "hidden",
          borderRadius,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      {Platform.OS === "ios" ? (
        <BlurView
          intensity={blur[intensity]}
          tint={tint}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: fallback }]} />
      )}
      {children}
    </View>
  );
}

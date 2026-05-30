import { type ReactNode } from "react";
import { View, type ViewStyle } from "react-native";

import { shadowStyle } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

type FloatingSurfaceProps = {
  children: ReactNode;
  style?: ViewStyle;
  className?: string;
};

/** Anchored FABs, floating pills — uses float elevation */
export function FloatingSurface({ children, style, className = "" }: FloatingSurfaceProps) {
  const { colors } = useDesignTheme();

  return (
    <View
      className={className}
      style={[shadowStyle("float", colors.shadow), style]}
    >
      {children}
    </View>
  );
}

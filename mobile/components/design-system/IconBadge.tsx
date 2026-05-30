import { type ReactNode } from "react";
import { View } from "react-native";

import { radius } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

type IconBadgeProps = {
  children: ReactNode;
  size?: number;
};

export function IconBadge({ children, size = 40 }: IconBadgeProps) {
  const { colors } = useDesignTheme();

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius.lg,
        backgroundColor: colors.accentSoft,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </View>
  );
}

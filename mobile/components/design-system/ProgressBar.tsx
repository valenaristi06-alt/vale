import { View } from "react-native";

import { radius } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";
import { cn } from "@/lib/cn";

type ProgressBarProps = {
  value: number;
  height?: number;
  className?: string;
};

export function ProgressBar({ value, height = 6, className = "" }: ProgressBarProps) {
  const { colors } = useDesignTheme();
  const clamped = Math.min(Math.max(value, 0), 1);

  return (
    <View
      className={cn("overflow-hidden", className)}
      style={{
        height,
        borderRadius: radius.pill,
        backgroundColor: colors.progressTrack,
      }}
    >
      <View
        style={{
          width: `${clamped * 100}%`,
          height: "100%",
          borderRadius: radius.pill,
          backgroundColor: colors.progressFill,
        }}
      />
    </View>
  );
}

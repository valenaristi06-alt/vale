import { View } from "react-native";

import { Text } from "@/components/design-system/Text";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

type ProgressRingProps = {
  value: number;
  size?: number;
};

/** Quiet score ring — solid soft fill, no loud gradient */
export function ProgressRing({ value, size = 48 }: ProgressRingProps) {
  const { colors } = useDesignTheme();
  const clamped = Math.min(Math.max(value, 0), 100);

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.accentSoft,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text variant="bodyEmphasis" accent>
        {Math.round(clamped)}
      </Text>
    </View>
  );
}

import { View } from "react-native";

import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

export function Divider() {
  const { colors } = useDesignTheme();

  return (
    <View
      style={{
        height: 1,
        backgroundColor: colors.divider,
      }}
    />
  );
}

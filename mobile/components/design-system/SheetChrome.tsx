import { type ReactNode } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/design-system/Text";
import { layout, radius } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

type SheetChromeProps = {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
};

/** Modal / bottom sheet scaffold — calm, handle-first */
export function SheetChrome({ title, subtitle, children, footer }: SheetChromeProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useDesignTheme();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.canvas,
        paddingTop: insets.top + layout.screenPaddingTop,
        paddingHorizontal: layout.screenPaddingX,
        paddingBottom: insets.bottom + layout.screenPaddingTop,
      }}
    >
      <View
        style={{
          alignSelf: "center",
          width: 36,
          height: 5,
          borderRadius: radius.pill,
          backgroundColor: colors.fillStrong,
          marginBottom: 24,
        }}
      />

      {title ? <Text variant="title1">{title}</Text> : null}
      {subtitle ? (
        <Text variant="callout" muted className="mt-2">
          {subtitle}
        </Text>
      ) : null}

      <View style={{ flex: 1, marginTop: title ? 28 : 0 }}>{children}</View>

      {footer ? <View style={{ marginTop: 16 }}>{footer}</View> : null}
    </View>
  );
}

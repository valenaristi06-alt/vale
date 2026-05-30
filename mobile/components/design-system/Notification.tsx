import { View } from "react-native";

import { Text } from "@/components/design-system/Text";
import { radius } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";
import { cn } from "@/lib/cn";

type NotificationTone = "neutral" | "success" | "warning";

type NotificationProps = {
  title: string;
  body?: string;
  tone?: NotificationTone;
  className?: string;
};

const toneBg: Record<NotificationTone, (c: ReturnType<typeof useDesignTheme>["colors"]) => string> = {
  neutral: (c) => c.surfaceMuted,
  success: (c) => c.successSoft,
  warning: (c) => c.warningSoft,
};

export function Notification({
  title,
  body,
  tone = "neutral",
  className = "",
}: NotificationProps) {
  const { colors } = useDesignTheme();

  return (
    <View
      className={cn("px-ds-2xl py-ds-lg", className)}
      style={{
        backgroundColor: toneBg[tone](colors),
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <Text variant="subhead" style={{ fontWeight: "500" }}>
        {title}
      </Text>
      {body ? (
        <Text variant="footnote" muted className="mt-1">
          {body}
        </Text>
      ) : null}
    </View>
  );
}

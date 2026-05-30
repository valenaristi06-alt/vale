import { View } from "react-native";

import { Card } from "@/components/design-system/Card";
import { Text } from "@/components/design-system/Text";
import { IconBadge } from "@/components/design-system/IconBadge";
import { SymbolIcon } from "@/components/ui/SymbolIcon";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

type InsightCardProps = {
  label?: string;
  message: string;
  onPress?: () => void;
  className?: string;
};

/** AI insight — quiet, one message, soft insight surface */
export function InsightCard({
  label = "Insight",
  message,
  onPress,
  className = "",
}: InsightCardProps) {
  const { colors } = useDesignTheme();

  return (
    <Card variant="insight" onPress={onPress} className={className} shadow="sm">
      <View className="flex-row gap-3">
        <IconBadge>
          <SymbolIcon
            name={{
              ios: "wand.and.stars",
              android: "auto_awesome",
              web: "auto_awesome",
            }}
            size={20}
            color={colors.accent}
          />
        </IconBadge>
        <View className="flex-1">
          <Text variant="overline" accent>
            {label}
          </Text>
          <Text variant="callout" className="mt-2">
            {message}
          </Text>
        </View>
      </View>
    </Card>
  );
}

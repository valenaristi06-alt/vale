import { View } from "react-native";

import { Card } from "@/components/design-system/Card";
import { Text } from "@/components/design-system/Text";
import { ProgressBar } from "@/components/design-system/ProgressBar";
import { IconBadge } from "@/components/design-system/IconBadge";
import { SymbolIcon } from "@/components/ui/SymbolIcon";
import type { SymbolName } from "@/components/ui/SymbolIcon";
import { formatMoney } from "@/lib/format";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

type GoalCardProps = {
  title: string;
  progress: number;
  target: number;
  symbol: SymbolName;
  width?: number;
  className?: string;
};

export function GoalCard({
  title,
  progress,
  target,
  symbol,
  width = 248,
  className = "",
}: GoalCardProps) {
  const { colors } = useDesignTheme();
  const ratio = Math.min(progress / target, 1);

  return (
    <Card
      className={className}
      style={{ width }}
      shadow="sm"
      onPress={undefined}
    >
      <View className="flex-row items-center justify-between">
        <IconBadge>
          <SymbolIcon name={symbol} size={18} color={colors.accent} />
        </IconBadge>
        <Text variant="footnote" accent>
          {Math.round(ratio * 100)}%
        </Text>
      </View>
      <Text variant="title3" className="mt-4">
        {title}
      </Text>
      <Text variant="footnote" muted className="mt-1">
        {formatMoney(progress)} · meta {formatMoney(target, true)}
      </Text>
      <ProgressBar value={ratio} className="mt-4" />
    </Card>
  );
}

import { type ReactNode } from "react";
import { View } from "react-native";

import { Card } from "@/components/design-system/Card";
import { Text } from "@/components/design-system/Text";

type MetricWidgetProps = {
  overline: string;
  value: string;
  caption?: string;
  trailing?: ReactNode;
  className?: string;
};

/** Home-screen hero metric block */
export function MetricWidget({
  overline,
  value,
  caption,
  trailing,
  className = "",
}: MetricWidgetProps) {
  return (
    <Card variant="elevated" shadow="lg" className={className}>
      <Text variant="overline" muted>
        {overline}
      </Text>
      <Text variant="display" className="mt-3">
        {value}
      </Text>
      {caption ? (
        <Text variant="body" muted className="mt-2">
          {caption}
        </Text>
      ) : null}
      {trailing ? <View className="mt-6">{trailing}</View> : null}
    </Card>
  );
}

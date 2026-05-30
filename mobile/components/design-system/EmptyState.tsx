import { type ReactNode } from "react";
import { View } from "react-native";

import { Button } from "@/components/design-system/Button";
import { Text } from "@/components/design-system/Text";
import { layout } from "@/constants/design-system";

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: ReactNode;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}: EmptyStateProps) {
  return (
    <View
      style={{
        alignItems: "center",
        paddingHorizontal: layout.screenPaddingX,
        paddingVertical: layout.sectionGap,
      }}
    >
      {icon ? <View style={{ marginBottom: 20 }}>{icon}</View> : null}
      <Text variant="title3" style={{ textAlign: "center" }}>
        {title}
      </Text>
      <Text variant="callout" muted className="mt-3" style={{ textAlign: "center" }}>
        {description}
      </Text>
      {actionLabel && onAction ? (
        <View style={{ marginTop: 28 }}>
          <Button label={actionLabel} onPress={onAction} variant="tonal" />
        </View>
      ) : null}
    </View>
  );
}

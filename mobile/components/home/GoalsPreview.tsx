import { ScrollView, View } from "react-native";

import { GoalCard } from "@/components/design-system/GoalCard";
import { Text } from "@/components/design-system/Text";
import type { Goal } from "@/data/mockDashboard";

type GoalsPreviewProps = {
  goals: Goal[];
  sage?: string;
};

export function GoalsPreview({ goals }: GoalsPreviewProps) {
  return (
    <View className="mt-ds-4xl">
      <Text variant="title3" className="mb-4 px-1">
        Metas
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingRight: 24 }}
      >
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            title={goal.title}
            progress={goal.progress}
            target={goal.target}
            symbol={goal.symbol}
          />
        ))}
      </ScrollView>
    </View>
  );
}

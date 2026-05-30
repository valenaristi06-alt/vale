import { Text, View } from "react-native";

import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { SymbolIcon } from "@/components/ui/SymbolIcon";

type StreakSectionProps = {
  days: number;
  label: string;
  milestone: string;
  sage: string;
};

export function StreakSection({ days, label, milestone, sage }: StreakSectionProps) {
  return (
    <SurfaceCard className="mt-5 mb-10">
      <View className="flex-row items-center gap-4">
        <View className="h-14 w-14 items-center justify-center rounded-[20px] bg-sage-soft">
          <SymbolIcon
            name={{ ios: "flame.fill", android: "flame", web: "flame" }}
            size={24}
            color={sage}
          />
        </View>
        <View className="flex-1">
          <Text className="text-[28px] font-semibold tracking-tight text-ink">{days}</Text>
          <Text className="mt-0.5 text-[15px] text-ink-muted">{label}</Text>
          <Text className="mt-2 text-[13px] font-medium text-sage">{milestone}</Text>
        </View>
      </View>
    </SurfaceCard>
  );
}

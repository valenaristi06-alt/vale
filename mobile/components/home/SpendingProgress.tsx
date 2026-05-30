import { Text, View } from "react-native";

import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { formatMoney, formatPercent } from "@/lib/format";

type SpendingProgressProps = {
  progress: number;
  spent: number;
  budget: number;
};

export function SpendingProgress({ progress, spent, budget }: SpendingProgressProps) {
  return (
    <SurfaceCard className="mt-5">
      <View className="flex-row items-end justify-between">
        <View>
          <Text className="text-[13px] font-medium uppercase tracking-wide text-ink-faint">
            Progreso del mes
          </Text>
          <Text className="mt-1 text-[22px] font-semibold text-ink">
            {formatPercent(progress)}
          </Text>
        </View>
        <Text className="text-[15px] text-ink-muted">
          {formatMoney(spent, true)} de {formatMoney(budget, true)}
        </Text>
      </View>

      <View className="mt-5 h-2.5 overflow-hidden rounded-pill bg-[#EBE9E4]">
        <View
          className="h-full rounded-pill bg-sage"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </View>

      <View className="mt-4 flex-row gap-2">
        <Pill label="Semana estable" />
        <Pill label="Sin alertas" />
      </View>
    </SurfaceCard>
  );
}

function Pill({ label }: { label: string }) {
  return (
    <View className="rounded-pill bg-sage-soft px-3 py-1.5">
      <Text className="text-[12px] font-medium text-sage">{label}</Text>
    </View>
  );
}

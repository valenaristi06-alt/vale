import { Text, View } from "react-native";

import { SymbolIcon } from "@/components/ui/SymbolIcon";

type GreetingSectionProps = {
  name: string;
  statusLabel: string;
  sage: string;
};

export function GreetingSection({ name, statusLabel, sage }: GreetingSectionProps) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Buenos días" : hour < 19 ? "Buenas tardes" : "Buenas noches";

  return (
    <View className="flex-row items-start justify-between">
      <View className="flex-1 pr-4">
        <Text className="text-[15px] tracking-wide text-ink-faint">{greeting}</Text>
        <Text className="mt-1 text-[28px] font-semibold tracking-tight text-ink">
          {name}
        </Text>
        <View className="mt-3 flex-row items-center gap-2">
          <View className="h-2 w-2 rounded-full bg-sage" />
          <Text className="text-[15px] font-medium text-sage">{statusLabel}</Text>
        </View>
      </View>
      <View className="h-11 w-11 items-center justify-center rounded-full bg-sage-soft">
        <SymbolIcon
          name={{ ios: "sparkles", android: "sparkles", web: "sparkles" }}
          size={20}
          color={sage}
        />
      </View>
    </View>
  );
}

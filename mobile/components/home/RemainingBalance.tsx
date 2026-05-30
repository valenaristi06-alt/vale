import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

import { SharedTransition } from "@/components/motion/SharedTransition";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { shadowStyle } from "@/constants/design-system";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

type RemainingBalanceProps = {
  remaining: number;
  paceLabel: string;
  dailyScore: number;
};

export function RemainingBalance({
  remaining,
  paceLabel,
  dailyScore,
}: RemainingBalanceProps) {
  const { colors, scheme } = useDesignTheme();
  const isDark = scheme === "dark";

  return (
    <View style={styles.wrap}>
      <SharedTransition id="hero-balance">
        <View
          style={[
            styles.card,
            shadowStyle("lg", colors.shadow),
          ]}
        >
          <LinearGradient
            colors={
              isDark
                ? [colors.surface, colors.insight, colors.canvas]
                : ["#FFFFFF", colors.insight, "#EAF1EC"]
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          >
            <Text className="text-overline text-ink-faint">
              Disponible este mes
            </Text>
            <AnimatedCounter
              value={remaining}
              className="mt-3 text-display font-semibold tracking-tight text-ink"
            />
            <Text className="mt-2 text-body text-ink-muted">{paceLabel}</Text>

            <View className="mt-6 flex-row items-center justify-between rounded-pill bg-white/80 px-4 py-3 dark:bg-surface-elevated">
              <View>
                <Text className="text-caption uppercase text-ink-faint">
                  Claridad diaria
                </Text>
                <Text className="mt-0.5 text-subhead font-medium text-ink">
                  Tu ritmo financiero
                </Text>
              </View>
              <View className="h-12 w-12 items-center justify-center rounded-full bg-accent-soft">
                <Text className="text-[17px] font-semibold text-accent">
                  {dailyScore}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>
      </SharedTransition>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 32,
  },
  card: {
    borderRadius: 28,
    overflow: "hidden",
  },
  gradient: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 28,
  },
});

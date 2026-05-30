import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { tabBarBottomInset } from "@/constants/navigation";
import { SymbolIcon } from "@/components/ui/SymbolIcon";
import { palette } from "@/constants/theme";
import { dashboardData } from "@/data/mockDashboard";
import { useColorScheme } from "@/components/useColorScheme";
import { formatMoney, formatPercent } from "@/lib/format";
import { mediumTap } from "@/lib/haptics";

export function HomeDashboard() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme() ?? "light";
  const colors = palette[scheme];
  const data = dashboardData;

  const gradient = (
    <LinearGradient
      colors={
        scheme === "dark"
          ? ["#1A2420", "#0C0C0D", colors.canvas]
          : ["#EAF1EC", "#F5F4F1", colors.canvas]
      }
      locations={[0, 0.35, 1]}
      style={{ flex: 1 }}
    />
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas }]}>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <View pointerEvents="none" style={styles.headerGradient}>
        {gradient}
      </View>

      <ScrollView
        style={styles.scroll}
        bounces
        nestedScrollEnabled
        directionalLockEnabled
        alwaysBounceVertical
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: tabBarBottomInset(insets.bottom) + 120,
        }}
      >
        <View style={styles.greeting}>
          <View style={styles.greetingCopy}>
            <Text style={[styles.greetingLabel, { color: colors.inkFaint }]}>
              Buenas noches
            </Text>
            <Text style={[styles.greetingName, { color: colors.ink }]}>
              {data.userName}
            </Text>
          </View>
        </View>

        <View style={styles.statusActionRow}>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, { backgroundColor: colors.sage }]} />
            <Text style={[styles.statusText, { color: colors.sage }]}>
              {data.statusLabel}
            </Text>
          </View>
          <Pressable
            onPress={() => {
              void mediumTap();
              router.push("/modal");
            }}
            style={({ pressed }) => [
              styles.headerAddButton,
              {
                backgroundColor: colors.sageSoft,
                borderColor: "transparent",
                opacity: pressed ? 0.72 : 1,
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}
          >
            <View style={[styles.headerAddIcon, { backgroundColor: colors.sage }]}>
              <SymbolIcon
                name={{ ios: "plus", android: "add", web: "add" }}
                size={13}
                color="#FFFFFF"
              />
            </View>
            <Text style={[styles.headerAddText, { color: colors.sage }]}>
              Agregar gasto
            </Text>
          </Pressable>
        </View>

        <View style={[styles.heroCard, shadow(colors.ink)]}>
          <LinearGradient
            colors={
              scheme === "dark"
                ? [colors.surface, colors.insightTint, colors.surface]
                : ["#FFFFFF", colors.insightTint, "#EAF1EC"]
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroGradient}
          >
            <Text style={[styles.overline, { color: colors.inkFaint }]}>
              Disponible este mes
            </Text>
            <Text style={[styles.heroAmount, { color: colors.ink }]}>
              {formatMoney(data.remaining)}
            </Text>
            <Text style={[styles.heroSubtitle, { color: colors.inkMuted }]}>
              {data.paceLabel}
            </Text>

            <View style={[styles.scorePill, { backgroundColor: colors.surface }]}>
              <View>
                <Text style={[styles.scoreLabel, { color: colors.inkFaint }]}>
                  Claridad diaria
                </Text>
                <Text style={[styles.scoreText, { color: colors.ink }]}>
                  Tu ritmo financiero
                </Text>
              </View>
              <View style={[styles.scoreCircle, { backgroundColor: colors.sageSoft }]}>
                <Text style={[styles.scoreValue, { color: colors.sage }]}>
                  {data.dailyScore}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface }, shadow(colors.ink)]}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={[styles.overline, { color: colors.inkFaint }]}>
                Progreso del mes
              </Text>
              <Text style={[styles.cardMetric, { color: colors.ink }]}>
                {formatPercent(data.spendingProgress)}
              </Text>
            </View>
            <Text style={[styles.cardMeta, { color: colors.inkMuted }]}>
              {formatMoney(data.spent, true)} de {formatMoney(data.monthlyBudget, true)}
            </Text>
          </View>
          <View style={[styles.progressTrack, { backgroundColor: colors.progressTrack }]}>
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: colors.sage,
                  width: `${Math.round(data.spendingProgress * 100)}%`,
                },
              ]}
            />
          </View>
          <View style={styles.pillRow}>
            <Text style={[styles.softPill, { backgroundColor: colors.sageSoft, color: colors.sage }]}>
              Semana estable
            </Text>
            <Text style={[styles.softPill, { backgroundColor: colors.sageSoft, color: colors.sage }]}>
              Sin alertas
            </Text>
          </View>
        </View>

        <View style={[styles.insightCard, { backgroundColor: colors.insightTint }, shadow(colors.ink)]}>
          <View style={[styles.iconBubble, { backgroundColor: colors.sageSoft }]}>
            <SymbolIcon
              name={{ ios: "wand.and.stars", android: "auto_awesome", web: "auto_awesome" }}
              size={20}
              color={colors.sage}
            />
          </View>
          <View style={styles.insightCopy}>
            <Text style={[styles.overline, { color: colors.sage }]}>Insight</Text>
            <Text style={[styles.insightText, { color: colors.ink }]}>
              {data.insight}
            </Text>
          </View>
        </View>

        <SectionTitle title="Gastos recientes" color={colors.ink} />
        <View style={[styles.card, { backgroundColor: colors.surface }, shadow(colors.ink)]}>
          {data.recentExpenses.map((expense, index) => (
            <View key={expense.id}>
              <View style={styles.expenseRow}>
                <View style={styles.expenseLeft}>
                  <View style={[styles.expenseIcon, { backgroundColor: colors.canvas }]}>
                    <SymbolIcon name={expense.symbol} size={18} color={colors.sage} />
                  </View>
                  <View>
                    <Text style={[styles.expenseMerchant, { color: colors.ink }]}>
                      {expense.merchant}
                    </Text>
                    <Text style={[styles.expenseMeta, { color: colors.inkMuted }]}>
                      {expense.category} · {expense.time}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.expenseAmount, { color: colors.ink }]}>
                  -{formatMoney(expense.amount)}
                </Text>
              </View>
              {index < data.recentExpenses.length - 1 ? (
                <View style={[styles.divider, { backgroundColor: colors.progressTrack }]} />
              ) : null}
            </View>
          ))}
        </View>

        <SectionTitle title="Metas" color={colors.ink} />
        <ScrollView
          horizontal
          nestedScrollEnabled
          directionalLockEnabled
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.goalList}
        >
          {data.goals.map((goal) => {
            const ratio = Math.min(goal.progress / goal.target, 1);
            return (
              <View
                key={goal.id}
                style={[
                  styles.goalCard,
                  { backgroundColor: colors.surface },
                  shadow(colors.ink),
                ]}
              >
                <View style={styles.cardHeader}>
                  <View style={[styles.iconBubble, { backgroundColor: colors.sageSoft }]}>
                    <SymbolIcon name={goal.symbol} size={18} color={colors.sage} />
                  </View>
                  <Text style={[styles.goalPercent, { color: colors.sage }]}>
                    {Math.round(ratio * 100)}%
                  </Text>
                </View>
                <Text style={[styles.goalTitle, { color: colors.ink }]}>
                  {goal.title}
                </Text>
                <Text style={[styles.goalMeta, { color: colors.inkMuted }]}>
                  {formatMoney(goal.progress)} · meta {formatMoney(goal.target, true)}
                </Text>
                <View style={[styles.progressTrack, { backgroundColor: colors.progressTrack }]}>
                  <View
                    style={[
                      styles.progressFill,
                      { backgroundColor: colors.sage, width: `${ratio * 100}%` },
                    ]}
                  />
                </View>
              </View>
            );
          })}
        </ScrollView>

        <View style={[styles.streakCard, { backgroundColor: colors.surface }, shadow(colors.ink)]}>
          <View style={[styles.iconBubble, { backgroundColor: colors.sageSoft }]}>
            <SymbolIcon
              name={{ ios: "flame.fill", android: "local_fire_department", web: "local_fire_department" }}
              size={20}
              color={colors.sage}
            />
          </View>
          <View style={styles.insightCopy}>
            <Text style={[styles.cardMetric, { color: colors.ink }]}>
              {data.streak.days} días
            </Text>
            <Text style={[styles.heroSubtitle, { color: colors.inkMuted }]}>
              {data.streak.label}
            </Text>
            <Text style={[styles.goalMeta, { color: colors.sage }]}>
              {data.streak.milestone}
            </Text>
          </View>
        </View>
      </ScrollView>

    </View>
  );
}

function SectionTitle({ title, color }: { title: string; color: string }) {
  return <Text style={[styles.sectionTitle, { color }]}>{title}</Text>;
}

function shadow(color: string) {
  return {
    shadowColor: color,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 3,
  };
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    flex: 1,
    zIndex: 1,
  },
  headerGradient: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 320,
  },
  greeting: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  greetingCopy: {
    flex: 1,
  },
  greetingLabel: {
    fontSize: 15,
    letterSpacing: 0.2,
  },
  greetingName: {
    marginTop: 4,
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "600",
    letterSpacing: -0.5,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  statusActionRow: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 15,
    lineHeight: 18,
    fontWeight: "500",
  },
  iconBubble: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  headerAddButton: {
    width: 112,
    minHeight: 52,
    borderRadius: 22,
    paddingHorizontal: 0,
    paddingTop: 4,
    paddingBottom: 0,
    gap: 8,
    alignItems: "center",
    justifyContent: "flex-start",
    borderWidth: StyleSheet.hairlineWidth,
    shadowColor: "#1C1C1E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 14,
    elevation: 3,
  },
  headerAddIcon: {
    alignSelf: "center",
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  headerAddText: {
    width: "100%",
    fontSize: 15,
    lineHeight: 18,
    fontWeight: "500",
    letterSpacing: -0.1,
    textAlign: "center",
  },
  heroCard: {
    marginTop: 32,
    borderRadius: 28,
    overflow: "hidden",
  },
  heroGradient: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 28,
  },
  overline: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "600",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  heroAmount: {
    marginTop: 12,
    fontSize: 52,
    lineHeight: 56,
    fontWeight: "600",
    letterSpacing: -1.5,
  },
  heroSubtitle: {
    marginTop: 8,
    fontSize: 17,
    lineHeight: 24,
  },
  scorePill: {
    marginTop: 24,
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  scoreLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  scoreText: {
    marginTop: 2,
    fontSize: 15,
    fontWeight: "500",
  },
  scoreCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  scoreValue: {
    fontSize: 17,
    fontWeight: "600",
  },
  card: {
    marginTop: 20,
    borderRadius: 24,
    padding: 20,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardMetric: {
    marginTop: 4,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "600",
    letterSpacing: -0.2,
  },
  cardMeta: {
    fontSize: 15,
  },
  progressTrack: {
    marginTop: 20,
    height: 8,
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
  },
  pillRow: {
    marginTop: 16,
    flexDirection: "row",
    gap: 8,
  },
  softPill: {
    overflow: "hidden",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontSize: 12,
    fontWeight: "500",
  },
  insightCard: {
    marginTop: 20,
    borderRadius: 24,
    padding: 20,
    flexDirection: "row",
    gap: 12,
  },
  insightCopy: {
    flex: 1,
  },
  insightText: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 24,
  },
  sectionTitle: {
    marginTop: 32,
    marginBottom: 12,
    paddingHorizontal: 4,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "600",
    letterSpacing: -0.2,
  },
  expenseRow: {
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  expenseLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  expenseIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  expenseMerchant: {
    fontSize: 16,
    fontWeight: "500",
  },
  expenseMeta: {
    marginTop: 2,
    fontSize: 13,
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: "600",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  goalList: {
    gap: 12,
    paddingRight: 24,
  },
  goalCard: {
    width: 248,
    borderRadius: 24,
    padding: 20,
  },
  goalPercent: {
    fontSize: 13,
    fontWeight: "500",
  },
  goalTitle: {
    marginTop: 16,
    fontSize: 17,
    fontWeight: "600",
  },
  goalMeta: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
  },
  streakCard: {
    marginTop: 24,
    borderRadius: 24,
    padding: 20,
    flexDirection: "row",
    gap: 12,
  },
});

import { LinearGradient } from "expo-linear-gradient";
import { type ReactNode, useCallback, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { tabBarBottomInset } from "@/constants/navigation";
import { layout } from "@/constants/design-system/spacing";
import { useColorScheme } from "@/components/useColorScheme";
import { palette } from "@/constants/theme";
import { triggerHaptic } from "@/lib/haptics";
import { hapticMotionMap } from "@/constants/design-system/motion-philosophy";

type ScreenShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  enablePullRefresh?: boolean;
  onRefresh?: () => Promise<void>;
};

export function ScreenShell({
  title,
  subtitle,
  children,
  enablePullRefresh = false,
  onRefresh,
}: ScreenShellProps) {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme() ?? "light";
  const colors = palette[scheme];
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    void triggerHaptic(hapticMotionMap.pullRefreshRelease);
    setRefreshing(true);
    await onRefresh?.();
    setRefreshing(false);
  }, [onRefresh]);

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas }]}>
      <LinearGradient
        pointerEvents="none"
        colors={
          scheme === "dark"
            ? ["#1A2420", colors.canvas]
            : ["#EAF1EC", colors.canvas]
        }
        style={styles.gradient}
      />

      <ScrollView
        style={styles.scroll}
        bounces
        directionalLockEnabled
        alwaysBounceVertical
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingTop: insets.top + layout.screenPaddingTop,
          paddingHorizontal: layout.screenPaddingX,
          paddingBottom: tabBarBottomInset(insets.bottom) + 96,
        }}
        refreshControl={
          enablePullRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.sage}
            />
          ) : undefined
        }
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.ink }]}>{title}</Text>
          {subtitle ? (
            <Text style={[styles.subtitle, { color: colors.inkMuted }]}>
              {subtitle}
            </Text>
          ) : null}
        </View>

        <View style={styles.body}>{children}</View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    flex: 1,
    zIndex: 1,
  },
  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 220,
  },
  header: {
    marginBottom: 28,
    paddingTop: 8,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "600",
    letterSpacing: -0.8,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 17,
    lineHeight: 24,
  },
  body: {
    gap: 16,
  },
});

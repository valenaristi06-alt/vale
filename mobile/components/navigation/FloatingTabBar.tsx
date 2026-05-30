import { Ionicons } from "@expo/vector-icons";
import type { ParamListBase, TabNavigationState } from "@react-navigation/native";
import type { EdgeInsets } from "react-native-safe-area-context";

export type TabNavigation = {
  emit: (event: {
    type: string;
    target?: string;
    canPreventDefault?: boolean;
  }) => { defaultPrevented: boolean };
  navigate: (name: string) => void;
};

type FloatingTabBarProps = {
  state: TabNavigationState<ParamListBase>;
  navigation: TabNavigation;
  insets: EdgeInsets;
};
import { BlurView } from "expo-blur";
import { useEffect } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  MAIN_TABS,
  TAB_BAR_BOTTOM_GAP,
  TAB_BAR_HEIGHT,
  TAB_BAR_HORIZONTAL_MARGIN,
  type TabRoute,
} from "@/constants/navigation";
import { blur, spring } from "@/constants/design-system";
import { palette } from "@/constants/theme";
import { useColorScheme } from "@/components/useColorScheme";
import { tabSelection } from "@/lib/haptics";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function FloatingTabBar({ state, navigation }: FloatingTabBarProps) {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme() ?? "light";
  const colors = palette[scheme];
  const indicatorX = useSharedValue(0);
  const itemWidth = useSharedValue(0);

  const activeRoute = state.routes[state.index]?.name as TabRoute;
  const activeIndex = MAIN_TABS.findIndex((t) => t.name === activeRoute);

  useEffect(() => {
    if (activeIndex < 0 || itemWidth.value <= 0) return;
    indicatorX.value = withSpring(
      activeIndex * itemWidth.value + 6,
      spring.gentle,
    );
  }, [activeIndex, indicatorX, itemWidth]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
    width: Math.max(itemWidth.value - 12, 0),
    opacity: itemWidth.value > 0 ? 1 : 0,
  }));

  const onBarLayout = (width: number) => {
    itemWidth.value = width / MAIN_TABS.length;
    if (activeIndex >= 0) {
      indicatorX.value = withSpring(
        activeIndex * itemWidth.value + 6,
        spring.gentle,
      );
    }
  };

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        {
          paddingBottom: insets.bottom + TAB_BAR_BOTTOM_GAP,
          paddingHorizontal: TAB_BAR_HORIZONTAL_MARGIN,
        },
      ]}
    >
      <View
        style={[
          styles.barOuter,
          {
            shadowColor: colors.ink,
            borderColor:
              scheme === "dark"
                ? "rgba(255,255,255,0.08)"
                : "rgba(255,255,255,0.65)",
          },
        ]}
        onLayout={(e) => onBarLayout(e.nativeEvent.layout.width)}
      >
        {Platform.OS === "ios" ? (
          <BlurView
            intensity={blur.chrome}
            tint={colors.blurTint}
            style={StyleSheet.absoluteFill}
          />
        ) : (
          <View
            style={[StyleSheet.absoluteFill, { backgroundColor: colors.tabBar }]}
          />
        )}

        <Animated.View
          style={[
            styles.indicator,
            { backgroundColor: colors.sageSoft },
            indicatorStyle,
          ]}
        />

        <View style={styles.row}>
          {MAIN_TABS.map((tab) => {
            const routeIndex = state.routes.findIndex(
              (r: { name: string }) => r.name === tab.name,
            );
            if (routeIndex < 0) return null;
            const route = state.routes[routeIndex];
            const focused = activeRoute === tab.name;

            return (
              <TabItem
                key={tab.name}
                label={tab.label}
                focused={focused}
                icon={focused ? tab.iconFocused : tab.icon}
                activeColor={colors.sage}
                inactiveColor={colors.inkFaint}
                onPress={() => {
                  const event = navigation.emit({
                    type: "tabPress",
                    target: route.key,
                    canPreventDefault: true,
                  });
                  if (!focused && !event.defaultPrevented) {
                    void tabSelection();
                    navigation.navigate(tab.name);
                  }
                }}
                onLongPress={() => {
                  navigation.emit({ type: "tabLongPress", target: route.key });
                }}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

type TabItemProps = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  focused: boolean;
  activeColor: string;
  inactiveColor: string;
  onPress: () => void;
  onLongPress: () => void;
};

function TabItem({
  label,
  icon,
  focused,
  activeColor,
  inactiveColor,
  onPress,
  onLongPress,
}: TabItemProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={() => {
        scale.value = withSpring(0.92, spring.tactile);
      }}
      onPressOut={() => {
        scale.value = withSpring(1, spring.gentle);
      }}
      style={[styles.tab, animatedStyle]}
      accessibilityRole="button"
      accessibilityState={{ selected: focused }}
    >
      <Ionicons
        name={icon}
        size={22}
        color={focused ? activeColor : inactiveColor}
      />
      <Text
        style={[
          styles.label,
          { color: focused ? activeColor : inactiveColor },
          focused && styles.labelFocused,
        ]}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  barOuter: {
    height: TAB_BAR_HEIGHT,
    borderRadius: TAB_BAR_HEIGHT / 2,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 12,
  },
  row: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    paddingVertical: 8,
  },
  label: {
    fontSize: 10,
    fontWeight: "500",
    letterSpacing: 0.15,
  },
  labelFocused: {
    fontWeight: "600",
  },
  indicator: {
    position: "absolute",
    top: 6,
    bottom: 6,
    borderRadius: 999,
  },
});

import { type ReactElement, type ReactNode } from "react";
import {
  RefreshControl,
  StyleSheet,
  View,
  type RefreshControlProps,
} from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { scroll as scrollTokens } from "@/constants/design-system/motion";
import { layout } from "@/constants/design-system/spacing";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";

type ImmersiveScrollViewProps = {
  children: ReactNode;
  header?: ReactNode;
  backgroundLayer?: ReactNode;
  refreshControl?: ReactElement<RefreshControlProps>;
  bottomInset?: number;
};

export function ImmersiveScrollView({
  children,
  header,
  backgroundLayer,
  refreshControl,
  bottomInset = 0,
}: ImmersiveScrollViewProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useDesignTheme();
  const scrollY = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas }]}>
      {backgroundLayer ? (
        <ParallaxLayer scrollY={scrollY} style={styles.bgLayer}>
          {backgroundLayer}
        </ParallaxLayer>
      ) : null}

      <Animated.ScrollView
        style={styles.scroll}
        onScroll={onScroll}
        scrollEventThrottle={scrollTokens.eventThrottle}
        decelerationRate={scrollTokens.decelerationRate}
        bounces={scrollTokens.bounces}
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
        contentContainerStyle={{
          paddingTop: insets.top + layout.screenPaddingTop,
          paddingHorizontal: layout.screenPaddingX,
          paddingBottom: bottomInset,
        }}
      >
        {header}
        {children}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  bgLayer: { height: 360 },
});

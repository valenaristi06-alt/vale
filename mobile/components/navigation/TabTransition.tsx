import { type ReactNode } from "react";
import { StyleSheet, View } from "react-native";

type TabTransitionProps = {
  children: ReactNode;
};

/** Transición contextual entre tabs — fade + micro-escala cinematográfica */
export function TabTransition({ children }: TabTransitionProps) {
  return <View style={styles.fill}>{children}</View>;
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});

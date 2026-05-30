import { type ReactNode } from "react";
import { View } from "react-native";

type SharedTransitionProps = {
  id: string;
  children: ReactNode;
};

/**
 * Ancla para shared element transitions (Reanimated).
 * Usa el mismo `id` en origen y destino al navegar.
 */
export function SharedTransition({ id, children }: SharedTransitionProps) {
  return <View nativeID={id}>{children}</View>;
}

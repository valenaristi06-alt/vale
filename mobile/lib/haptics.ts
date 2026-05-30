import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

import type { HapticIntent } from "@/constants/design-system";

export type { HapticIntent };

const isIOS = Platform.OS === "ios";

/** @see constants/design-system/haptics.ts — hapticPhilosophy */
export async function triggerHaptic(intent: HapticIntent) {
  if (!isIOS) return;

  switch (intent) {
    case "navigate":
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      break;
    case "select":
      await Haptics.selectionAsync();
      break;
    case "primary":
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      break;
    case "success":
      await Haptics.notificationAsync(
        Haptics.NotificationFeedbackType.Success,
      );
      break;
    case "warning":
      await Haptics.notificationAsync(
        Haptics.NotificationFeedbackType.Warning,
      );
      break;
  }
}

export async function lightTap() {
  await triggerHaptic("navigate");
}

export async function mediumTap() {
  await triggerHaptic("primary");
}

export async function tabSelection() {
  await triggerHaptic("select");
}

export async function softSuccess() {
  await triggerHaptic("success");
}

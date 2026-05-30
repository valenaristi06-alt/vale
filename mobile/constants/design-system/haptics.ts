/**
 * Haptic philosophy — confirm intention, never punish.
 * Light for navigation; medium for primary actions; success for completion only.
 */

export const hapticPhilosophy = {
  light:
    "Selection, card taps, dismissals — a whisper of confirmation.",
  medium: "Primary CTAs, FAB, saving meaningful input.",
  selection: "Tab changes, segmented controls, picker ticks.",
  success: "Goal reached, expense saved, streak milestone — rare and rewarding.",
  warning: "Destructive confirm only — never on routine errors.",
} as const;

export type HapticIntent =
  | "navigate"
  | "select"
  | "primary"
  | "success"
  | "warning";

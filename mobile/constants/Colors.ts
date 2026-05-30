import { lightColors, darkColors } from "./design-system/colors";

/** Legacy Expo template shape — maps to design system semantics */
export default {
  light: {
    text: lightColors.ink,
    background: lightColors.canvas,
    tint: lightColors.accent,
    tabIconDefault: lightColors.inkFaint,
    tabIconSelected: lightColors.accent,
  },
  dark: {
    text: darkColors.ink,
    background: darkColors.canvas,
    tint: darkColors.accent,
    tabIconDefault: darkColors.inkFaint,
    tabIconSelected: darkColors.accent,
  },
};

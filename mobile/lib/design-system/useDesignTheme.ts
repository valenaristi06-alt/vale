import { useMemo } from "react";

import {
  blur,
  colorsByScheme,
  layout,
  radius,
  shadow,
  spacing,
  spring,
  type ColorScheme,
  type SemanticColors,
} from "@/constants/design-system";
import { useColorScheme } from "@/components/useColorScheme";

export function useDesignTheme() {
  const scheme: ColorScheme = useColorScheme() ?? "light";
  const colors: SemanticColors = colorsByScheme[scheme];

  return useMemo(
    () => ({
      scheme,
      colors,
      isDark: scheme === "dark",
      spacing,
      layout,
      radius,
      blur,
      shadow,
      spring,
    }),
    [scheme, colors],
  );
}

export type DesignTheme = ReturnType<typeof useDesignTheme>;

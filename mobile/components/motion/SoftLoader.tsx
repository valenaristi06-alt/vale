import { MotiView } from "moti";
import { View } from "react-native";

import { radius } from "@/constants/design-system/radius";
import { useDesignTheme } from "@/lib/design-system/useDesignTheme";
import { useMotion } from "@/components/motion/MotionProvider";

type SoftLoaderProps = {
  lines?: number;
  className?: string;
};

/** Estados de carga — pulso suave, sin spinners agresivos */
export function SoftLoader({ lines = 3 }: SoftLoaderProps) {
  const { colors } = useDesignTheme();
  const { reducedMotion } = useMotion();

  return (
    <View style={{ gap: 12 }}>
      {Array.from({ length: lines }).map((_, i) => (
        <MotiView
          key={i}
          from={{ opacity: 0.45 }}
          animate={{ opacity: reducedMotion ? 0.6 : 0.85 }}
          transition={{
            type: "timing",
            duration: 900,
            loop: reducedMotion ? false : true,
            repeatReverse: true,
            delay: i * 120,
          }}
          style={{
            height: i === 0 ? 28 : 16,
            width: i === 0 ? "72%" : `${90 - i * 12}%`,
            borderRadius: radius.sm,
            backgroundColor: colors.fillStrong,
          }}
        />
      ))}
    </View>
  );
}

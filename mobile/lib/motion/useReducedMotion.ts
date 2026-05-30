import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

/** Respeta “Reducir movimiento” del sistema */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const sub = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduced,
    );
    return () => sub.remove();
  }, []);

  return reduced;
}

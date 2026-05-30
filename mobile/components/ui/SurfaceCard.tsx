import { type ReactNode } from "react";

import { Card } from "@/components/design-system/Card";

type SurfaceCardProps = {
  children: ReactNode;
  className?: string;
  onPress?: () => void;
};

/** @deprecated Prefer `Card` from `@/components/design-system` */
export function SurfaceCard({ children, className = "", onPress }: SurfaceCardProps) {
  return (
    <Card onPress={onPress} className={className}>
      {children}
    </Card>
  );
}

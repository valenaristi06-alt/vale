import { Children, type ReactElement, type ReactNode } from "react";

import { FadeEnter } from "@/components/motion/FadeEnter";

type StaggerGroupProps = {
  children: ReactNode;
  initialDelay?: number;
};

/** Envuelve hijos con entrada escalonada calmada */
export function StaggerGroup({ children, initialDelay = 0 }: StaggerGroupProps) {
  const items = Children.toArray(children).filter(Boolean);

  return (
    <>
      {items.map((child, index) => (
        <FadeEnter key={index} index={index} delay={initialDelay + index * 48}>
          {child as ReactElement}
        </FadeEnter>
      ))}
    </>
  );
}

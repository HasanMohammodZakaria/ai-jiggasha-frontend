import type { ElementType, ReactNode } from "react";

import { cn } from "../../lib/utils";

const SIZE_CLASSES = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
} as const;

type PageContainerProps = {
  children: ReactNode;
  as?: "div" | "section" | "header" | "footer" | "main" | "nav";
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
};

export function PageContainer({
  children,
  as = "div",
  size = "default",
  className,
}: PageContainerProps) {
  const Component: ElementType = as;

  return (
    <Component
      className={cn(
        "mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8",
        SIZE_CLASSES[size],
        className,
      )}
    >
      {children}
    </Component>
  );
}

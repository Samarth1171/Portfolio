import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Card({
  children,
  className,
  interactive = false,
  selected = false,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  interactive?: boolean;
  selected?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[9px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-3",
        interactive &&
          "ui-transition cursor-pointer hover:bg-[var(--color-paper)] active:bg-[var(--color-canvas)]",
        selected && "border-[var(--canvas-selection)] bg-[var(--color-paper)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

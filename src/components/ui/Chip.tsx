import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Chip({
  selected = false,
  className,
  children,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      className={cn(
        "ui-transition inline-flex h-8 items-center rounded-[var(--radius-pill)] border px-3 text-[13px] font-medium",
        selected
          ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-[var(--color-surface)] active:bg-[var(--color-brand-pressed)]"
          : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:bg-[var(--color-selection-soft)] active:bg-[var(--color-canvas)]",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]",
        disabled &&
          "pointer-events-none border-[var(--color-border)] bg-[var(--color-disabled)] text-[var(--color-success)]",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

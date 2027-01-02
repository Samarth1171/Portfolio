import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function ToolbarButton({
  label,
  active = false,
  wide = false,
  tone = "default",
  children,
  className,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  active?: boolean;
  wide?: boolean;
  tone?: "default" | "comment";
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      className={cn(
        "ui-transition relative inline-flex h-9 min-h-9 shrink-0 items-center justify-center rounded-[var(--radius-toolbar)] min-[360px]:h-10 min-[360px]:min-h-10 md:h-12",
        wide ? "min-w-9 gap-2 px-1.5 min-[360px]:min-w-10 md:min-w-[124px] md:px-3" : "w-9 min-[360px]:w-10 md:w-12",
        active
          ? tone === "comment"
            ? "bg-[var(--canvas-comment)] text-white active:bg-[#6844b8] [&_img]:brightness-0 [&_img]:invert"
            : "bg-[var(--color-selection)] text-white active:bg-[var(--color-selection-pressed)] [&_img]:brightness-0 [&_img]:invert"
          : "bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-selection-soft)] active:bg-[var(--color-canvas)]",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]",
        disabled && "pointer-events-none opacity-40",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

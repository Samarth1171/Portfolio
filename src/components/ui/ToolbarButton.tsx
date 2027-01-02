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
        "ui-transition relative inline-flex h-8 min-h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-toolbar)] min-[390px]:h-9 min-[390px]:min-h-9 min-[390px]:w-9 md:h-12 md:w-12",
        wide ? "min-w-8 gap-1 px-1 min-[390px]:min-w-9 md:min-w-[124px] md:px-3" : "",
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

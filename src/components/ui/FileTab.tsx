import Link from "next/link";
import { cn } from "@/lib/cn";

export function FileTab({
  href,
  label,
  selected,
}: {
  href: string;
  label: string;
  selected: boolean;
}) {
  return (
    <Link
      href={href}
      data-cursor="Go"
      aria-current={selected ? "page" : undefined}
      className={cn(
        "ui-transition flex h-12 min-w-0 flex-1 items-center justify-center px-1 text-[12px] font-medium leading-5 md:h-[68px] md:border-r md:border-[var(--color-border)] md:px-3 md:text-[16px] md:last:border-r",
        selected
          ? "bg-[var(--color-surface)] font-semibold text-[var(--color-ink)] active:bg-[var(--color-paper)]"
          : "bg-[var(--color-surface)] text-[var(--color-muted-text)] hover:bg-[var(--color-selection-soft)] hover:text-[var(--color-ink)] active:bg-[var(--color-canvas)] md:bg-[var(--color-paper)]",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]",
      )}
    >
      <span className="truncate">{label}</span>
    </Link>
  );
}

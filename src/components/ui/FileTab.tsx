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
        "ui-transition flex h-12 min-w-0 flex-1 items-center justify-center border-r border-[var(--color-border)] px-1 text-[12px] font-medium leading-5 last:border-r-0 md:h-[68px] md:px-3 md:text-[16px] md:last:border-r",
        selected
          ? "bg-[var(--color-surface)] font-semibold text-[var(--color-ink)] active:bg-[var(--color-paper)]"
          : "bg-[var(--color-paper)] text-[var(--color-muted-text)] hover:bg-[var(--color-selection-soft)] hover:text-[var(--color-ink)] active:bg-[var(--color-canvas)]",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]",
      )}
    >
      <span className="truncate">{label}</span>
    </Link>
  );
}

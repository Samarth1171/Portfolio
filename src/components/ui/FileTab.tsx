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
      aria-current={selected ? "page" : undefined}
      className={cn(
        "ui-transition flex h-12 min-w-0 flex-1 items-center justify-center overflow-hidden border-r border-[var(--color-border)] px-1 text-[12px] font-medium leading-5 sm:h-[68px] sm:px-3 sm:text-[15px] md:text-[18px]",
        selected
          ? "bg-[var(--color-surface)] text-[var(--color-brand)]"
          : "bg-[var(--color-paper)] text-[var(--color-muted-text)] hover:bg-[var(--color-selection-soft)]",
        "active:bg-[var(--color-canvas)]",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-focus)]",
      )}
    >
      {label}
    </Link>
  );
}

"use client";

import { cn } from "@/lib/cn";

type Tab = { id: string; label: string };

export function Tabs({
  tabs,
  value,
  onChange,
  label,
}: {
  tabs: Tab[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="flex gap-1">
      {tabs.map((tab) => {
        const selected = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            className={cn(
              "ui-transition rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[14px] font-medium leading-5",
              selected
                ? "bg-[var(--color-selection)] font-semibold text-white active:bg-[var(--color-selection-pressed)]"
                : "text-[var(--color-muted-text)] hover:bg-[var(--color-selection-soft)] hover:text-[var(--color-ink)] active:bg-[var(--color-paper)]",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]",
            )}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

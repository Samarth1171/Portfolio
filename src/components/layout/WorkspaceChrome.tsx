import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function WorkspaceChrome({
  left,
  right,
  children,
  canvas = false,
  floating = false,
}: {
  left: ReactNode;
  right: ReactNode;
  children: ReactNode;
  canvas?: boolean;
  floating?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid min-h-[calc(100dvh-var(--navbar-height))] md:items-start",
        floating
          ? "md:grid-cols-[262px_minmax(0,1fr)_312px] md:gap-0 md:bg-[var(--color-canvas)] md:px-3 md:pt-3"
          : "md:grid-cols-[246px_minmax(0,1fr)_296px]",
      )}
    >
      <aside
        className={cn(
          "workspace-panel hidden bg-[var(--color-surface)] md:block",
          floating
            ? "workspace-panel-float rounded-[16px] border border-[var(--color-border)] shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            : "border-r border-[var(--color-border)]",
        )}
      >
        {left}
      </aside>
      <div
        className={cn(
          "min-w-0 pb-[var(--toolbar-clearance)]",
          canvas ? "canvas-dots bg-[var(--color-canvas)]" : "bg-[var(--color-surface)]",
          floating && "md:mx-3 md:rounded-[16px]",
        )}
      >
        {children}
      </div>
      <aside
        className={cn(
          "workspace-panel hidden bg-[var(--color-surface)] md:block",
          floating
            ? "workspace-panel-float rounded-[16px] border border-[var(--color-border)] shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            : "border-l border-[var(--color-border)]",
        )}
      >
        {right}
      </aside>
    </div>
  );
}

export function PanelHeading({ children }: { children: ReactNode }) {
  return (
    <>
      <p className="px-[18px] pb-4 pt-[18px] text-[16px] font-semibold leading-[22px]">
        {children}
      </p>
      <div className="h-px bg-[var(--color-border)]" />
    </>
  );
}

export function PanelLabel({ children }: { children: ReactNode }) {
  return (
    <p className="px-[18px] pt-5 text-[12px] leading-[18px] text-[var(--color-muted-text)]">
      {children}
    </p>
  );
}

export function PanelRow({
  children,
  selected = false,
  onClick,
  href,
}: {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  href?: string;
}) {
  const className = cn(
    "ui-transition mx-[14px] flex h-9 items-center rounded-[6px] px-3 text-left text-[14px] font-medium leading-5",
    selected
      ? "bg-[var(--color-selection-soft)] text-[var(--color-selection)]"
      : "text-[var(--color-ink)] hover:bg-[var(--color-paper)]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]",
  );

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={cn(className, "w-[calc(100%-28px)]")} onClick={onClick}>
      {children}
    </button>
  );
}

export function InspectorField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-6">
      <p className="text-[12px] leading-[18px] text-[var(--color-muted-text)]">{label}</p>
      <div className="mt-1 text-[15px] leading-[23px]">{children}</div>
    </div>
  );
}

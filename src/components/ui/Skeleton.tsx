import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("skeleton-shimmer rounded-[8px]", className)} />;
}

function ChromeShell({
  left,
  right,
  children,
  canvas = false,
}: {
  left: ReactNode;
  right: ReactNode;
  children: ReactNode;
  canvas?: boolean;
}) {
  return (
    <div
      className="grid min-h-[calc(100dvh-var(--navbar-height))] md:grid-cols-[246px_minmax(0,1fr)_296px] md:items-start"
      aria-busy="true"
      aria-live="polite"
    >
      <aside className="workspace-panel hidden border-r border-[var(--color-border)] bg-[var(--color-surface)] md:block">
        {left}
      </aside>
      <div className={cn("min-w-0 pb-[var(--toolbar-clearance)]", canvas ? "canvas-dots bg-[var(--color-canvas)]" : "bg-[var(--color-surface)]")}>
        {children}
      </div>
      <aside className="workspace-panel hidden border-l border-[var(--color-border)] bg-[var(--color-surface)] md:block">
        {right}
      </aside>
    </div>
  );
}

function PanelBones({ rows = 3, cards = 0 }: { rows?: number; cards?: number }) {
  return (
    <div className="p-4">
      <Skeleton className="h-5 w-24" />
      <div className="mt-6 grid gap-2">
        {Array.from({ length: rows }).map((_, index) => (
          <Skeleton key={index} className="h-9 w-full" />
        ))}
      </div>
      {cards > 0 ? (
        <div className="mt-8 grid gap-3">
          {Array.from({ length: cards }).map((_, index) => (
            <Skeleton key={index} className="h-[68px] w-full rounded-[9px]" />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function InspectorBones() {
  return (
    <div className="p-5">
      <Skeleton className="h-5 w-28" />
      <Skeleton className="mt-6 h-8 w-36" />
      <Skeleton className="mt-6 h-4 w-20" />
      <Skeleton className="mt-2 h-4 w-40" />
      <Skeleton className="mt-6 h-4 w-20" />
      <Skeleton className="mt-2 h-4 w-44" />
      <Skeleton className="mt-8 h-11 w-full rounded-[10px]" />
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <div
      className="grid min-h-[calc(100dvh-var(--navbar-height))] md:grid-cols-[246px_minmax(0,1fr)_296px] md:items-start"
      aria-busy="true"
      aria-live="polite"
    >
      <aside className="workspace-panel hidden border-r border-[var(--color-border)] md:block">
        <PanelBones rows={0} cards={3} />
      </aside>
      <div className="canvas-dots relative min-h-[640px] bg-[var(--color-canvas)]">
        <Skeleton className="absolute left-7 top-6 h-4 w-28" />
        <div className="absolute left-1/2 top-[198px] w-[min(100%-32px,520px)] -translate-x-1/2">
          <Skeleton className="mx-auto h-5 w-28" />
          <Skeleton className="mx-auto mt-6 h-24 w-full max-w-[420px]" />
          <Skeleton className="mx-auto mt-4 h-24 w-full max-w-[380px]" />
          <Skeleton className="mx-auto mt-8 h-5 w-56" />
          <div className="mt-8 flex justify-center gap-3">
            <Skeleton className="h-11 w-32 rounded-[10px]" />
            <Skeleton className="h-11 w-24 rounded-[10px]" />
          </div>
        </div>
      </div>
      <aside className="workspace-panel hidden border-l border-[var(--color-border)] md:block">
        <InspectorBones />
      </aside>
    </div>
  );
}

export function WorksSkeleton() {
  return (
    <ChromeShell canvas left={<PanelBones rows={3} cards={2} />} right={<InspectorBones />}>
      <div className="px-5 py-8 md:px-8 md:py-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Skeleton className="h-11 w-36" />
            <Skeleton className="mt-2 h-4 w-72 max-w-full" />
          </div>
          <Skeleton className="hidden h-[42px] w-[308px] rounded-[10px] md:block" />
        </div>
        <div className="mt-5 flex gap-2">
          <Skeleton className="h-[38px] w-16 rounded-[10px]" />
          <Skeleton className="h-[38px] w-32 rounded-[10px]" />
          <Skeleton className="h-[38px] w-24 rounded-[10px]" />
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="rounded-[13px] border border-[var(--color-border)] bg-white p-[11px]">
              <Skeleton className="h-[180px] w-full md:h-[260px]" />
              <Skeleton className="mt-4 h-8 w-40" />
              <Skeleton className="mt-2 h-4 w-48" />
              <Skeleton className="mt-3 hidden h-4 w-full md:block" />
            </div>
          ))}
        </div>
      </div>
    </ChromeShell>
  );
}

export function CaseStudySkeleton() {
  return (
    <ChromeShell left={<PanelBones rows={4} />} right={<InspectorBones />}>
      <div className="px-5 py-8 md:px-9 md:py-7">
        <Skeleton className="hidden h-4 w-32 md:block" />
        <Skeleton className="mt-2 h-12 w-56 max-w-full" />
        <Skeleton className="mt-3 h-5 w-full max-w-xl" />
        <Skeleton className="mt-8 h-[240px] w-full md:h-[395px]" />
        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,1fr)_408px]">
          <div>
            <Skeleton className="h-8 w-32" />
            <Skeleton className="mt-4 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-5/6" />
          </div>
          <Skeleton className="h-[140px] w-full rounded-[10px]" />
        </div>
      </div>
    </ChromeShell>
  );
}

export function PlaygroundSkeleton() {
  return (
    <ChromeShell canvas left={<PanelBones rows={6} />} right={<InspectorBones />}>
      <div className="px-5 py-8 md:px-8 md:py-7">
        <Skeleton className="h-11 w-48" />
        <Skeleton className="mt-2 h-4 w-80 max-w-full" />
        <div className="mt-5 flex gap-2">
          <Skeleton className="h-[38px] w-28 rounded-[10px]" />
          <Skeleton className="h-[38px] w-20 rounded-[10px]" />
        </div>
        <Skeleton className="mt-8 h-7 w-36" />
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-[12px] border border-[var(--color-border)] bg-white p-3">
              <Skeleton className="h-[140px] w-full md:h-[160px]" />
              <Skeleton className="mt-3 h-7 w-32" />
              <Skeleton className="mt-2 h-4 w-44" />
            </div>
          ))}
        </div>
      </div>
    </ChromeShell>
  );
}

export function ExperimentSkeleton() {
  return (
    <ChromeShell canvas left={<PanelBones rows={4} />} right={<InspectorBones />}>
      <div className="px-5 py-8 md:px-9">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="mt-2 h-12 w-56 max-w-full" />
        <Skeleton className="mt-3 h-4 w-72 max-w-full" />
        <Skeleton className="mt-8 h-[280px] w-full rounded-[12px]" />
        <Skeleton className="mt-8 h-7 w-32" />
        <Skeleton className="mt-2 h-4 w-64" />
      </div>
    </ChromeShell>
  );
}

export function AboutSkeleton() {
  return (
    <ChromeShell left={<PanelBones rows={4} />} right={<InspectorBones />}>
      <div className="px-5 py-8 md:px-8">
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_350px]">
          <div>
            <Skeleton className="h-12 w-72 max-w-full" />
            <Skeleton className="mt-5 h-6 w-full max-w-xl" />
            <Skeleton className="mt-3 h-5 w-full max-w-lg" />
            <Skeleton className="mt-3 h-5 w-4/5 max-w-lg" />
          </div>
          <Skeleton className="mx-auto h-[260px] w-full max-w-[350px]" />
        </div>
        <div className="mt-10 h-px bg-[var(--color-border)]" />
        <Skeleton className="mt-8 h-8 w-36" />
        <div className="mt-6 grid gap-6">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="flex gap-5">
              <Skeleton className="size-16 shrink-0" />
              <div className="flex-1">
                <Skeleton className="h-6 w-64 max-w-full" />
                <Skeleton className="mt-2 h-4 w-40" />
                <Skeleton className="mt-2 h-4 w-28" />
                <Skeleton className="mt-4 h-4 w-full max-w-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ChromeShell>
  );
}

export function ArticleSkeleton() {
  return (
    <ChromeShell left={<PanelBones rows={4} />} right={<InspectorBones />}>
      <article className="px-5 py-8 md:px-16">
        <Skeleton className="hidden h-4 w-36 md:block" />
        <Skeleton className="mt-2 h-12 w-72 max-w-full" />
        <Skeleton className="mt-3 h-4 w-56" />
        <Skeleton className="mt-8 h-[220px] w-full md:h-[350px]" />
        <Skeleton className="mt-8 h-8 w-64 max-w-full" />
        <Skeleton className="mt-4 h-4 w-full max-w-2xl" />
        <Skeleton className="mt-2 h-4 w-5/6 max-w-2xl" />
        <Skeleton className="mt-2 h-4 w-2/3 max-w-xl" />
      </article>
    </ChromeShell>
  );
}

export function ContactSkeleton() {
  return (
    <ChromeShell left={<PanelBones rows={4} />} right={<InspectorBones />}>
      <div className="px-5 py-8 md:px-14 md:py-12">
        <Skeleton className="h-12 w-80 max-w-full" />
        <Skeleton className="mt-3 h-5 w-full max-w-xl" />
        <div className="mx-auto mt-8 grid max-w-[854px] gap-4">
          <Skeleton className="h-12 w-full rounded-[10px]" />
          <Skeleton className="h-12 w-full rounded-[10px]" />
          <Skeleton className="h-12 w-full rounded-[10px]" />
          <Skeleton className="h-32 w-full rounded-[10px]" />
          <Skeleton className="h-11 w-36 rounded-[10px]" />
        </div>
      </div>
    </ChromeShell>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="grid min-h-dvh md:grid-cols-[220px_minmax(0,1fr)]" aria-busy="true" aria-live="polite">
      <aside className="border-r border-[var(--color-border)] bg-[var(--color-paper)] p-4">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="mt-2 h-3 w-28" />
        <div className="mt-6 grid gap-2">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className="h-9 w-full" />
          ))}
        </div>
      </aside>
      <main className="bg-[var(--color-canvas)] p-6 md:p-8">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="mt-3 h-4 w-64" />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Skeleton className="h-24 w-full rounded-[16px]" />
          <Skeleton className="h-24 w-full rounded-[16px]" />
          <Skeleton className="h-24 w-full rounded-[16px]" />
          <Skeleton className="h-24 w-full rounded-[16px]" />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="grid gap-2">
            <Skeleton className="h-14 w-full rounded-[12px]" />
            <Skeleton className="h-14 w-full rounded-[12px]" />
            <Skeleton className="h-14 w-full rounded-[12px]" />
          </div>
          <div className="rounded-[16px] bg-white p-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-3 h-11 w-full" />
            <Skeleton className="mt-3 h-11 w-full" />
            <Skeleton className="mt-3 h-24 w-full" />
            <Skeleton className="mt-3 h-11 w-28" />
          </div>
        </div>
      </main>
    </div>
  );
}

export function WorkspaceSkeleton({
  titleWidth = "w-48",
  cards = 2,
}: {
  titleWidth?: string;
  cards?: number;
}) {
  return (
    <ChromeShell canvas left={<PanelBones rows={3} cards={3} />} right={<InspectorBones />}>
      <div className="px-5 py-8 md:px-8">
        <Skeleton className={`h-10 ${titleWidth}`} />
        <Skeleton className="mt-3 h-4 w-72 max-w-full" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {Array.from({ length: cards }).map((_, index) => (
            <div key={index} className="rounded-[13px] border border-[var(--color-border)] p-3">
              <Skeleton className="h-[180px] w-full md:h-[220px]" />
              <Skeleton className="mt-4 h-7 w-40" />
              <Skeleton className="mt-2 h-4 w-48" />
            </div>
          ))}
        </div>
      </div>
    </ChromeShell>
  );
}

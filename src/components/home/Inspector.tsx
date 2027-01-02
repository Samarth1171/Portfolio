"use client";

import { Tabs } from "@/components/ui/Tabs";
import type { CanvasPhoto } from "@/lib/content";
import { siteCopy } from "@/lib/copy";

export function Inspector({
  tab,
  onTab,
  photo,
}: {
  tab: string;
  onTab: (id: string) => void;
  photo: CanvasPhoto | null;
}) {
  return (
    <aside className="flex h-full flex-col bg-[var(--color-surface)]">
      <div className="border-b border-[var(--color-border)] px-5 py-3">
        <Tabs
          label="Inspector"
          tabs={[
            { id: "details", label: siteCopy.details },
            { id: "activity", label: siteCopy.activity },
          ]}
          value={tab}
          onChange={onTab}
        />
      </div>

      {tab === "activity" ? (
        <div className="px-5 py-4">
          <p className="text-[11px] leading-4 text-[var(--color-muted-text)]">
            {siteCopy.updates}
          </p>
          <p className="mt-3 text-[12px] leading-[18px] text-[var(--color-muted-text)]">
            {siteCopy.updatesEmpty}
          </p>
        </div>
      ) : photo ? (
        <div className="flex flex-col gap-4 px-5 py-4">
          <div>
            <p className="text-[11px] leading-4 text-[var(--color-muted-text)]">
              Selected object
            </p>
            <p className="mt-1 text-[20px] font-semibold leading-7">{photo.title}</p>
            <p className="text-[12px] leading-[18px] text-[var(--color-muted-text)]">
              Photo {String(photo.index).padStart(2, "0")}
            </p>
          </div>
          <div>
            <p className="text-[11px] leading-4 text-[var(--color-muted-text)]">
              Caption
            </p>
            <p className="mt-1 text-[14px] leading-5">{photo.caption}</p>
          </div>
        </div>
      ) : (
        <>
          <section className="border-b border-[var(--color-border)] px-5 py-4">
            <p className="text-[11px] leading-4 text-[var(--color-muted-text)]">
              {siteCopy.statusLabel}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-mint)] py-1.5 pl-2.5 pr-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/from-context/d7c35a211c3726ab.svg"
                alt=""
                width={8}
                height={8}
              />
              <span className="text-[12px] font-medium leading-[18px]">
                {siteCopy.statusValue}
              </span>
            </div>
          </section>
          <section className="border-b border-[var(--color-border)] px-5 py-4">
            <p className="text-[11px] leading-4 text-[var(--color-muted-text)]">
              {siteCopy.currentlyLabel}
            </p>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-[8px] bg-[var(--color-brand)] text-[14px] font-bold text-white">
                B
              </span>
              <div>
                <p className="text-[14px] font-medium leading-5">{siteCopy.collegeName}</p>
                <p className="text-[12px] leading-[18px] text-[var(--color-muted-text)]">
                  {siteCopy.collegeRole}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-[8px] bg-[var(--color-accent)] text-[14px] font-bold text-[var(--color-ink)]">
                M
              </span>
              <div>
                <p className="text-[14px] font-medium leading-5">{siteCopy.missOutName}</p>
                <p className="text-[12px] leading-[18px] text-[var(--color-muted-text)]">
                  {siteCopy.missOutRole}
                </p>
              </div>
            </div>
          </section>
          <section className="px-5 py-4">
            <p className="text-[11px] leading-4 text-[var(--color-muted-text)]">
              {siteCopy.updates}
            </p>
            <p className="mt-3 text-[12px] leading-[18px] text-[var(--color-muted-text)]">
              {siteCopy.updatesEmpty}
            </p>
            <p className="mt-3 text-[12px] leading-[18px] text-[var(--color-muted-text)]">
              {siteCopy.updatesSources}
            </p>
          </section>
        </>
      )}
    </aside>
  );
}

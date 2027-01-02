"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  InspectorField,
  PanelHeading,
  PanelLabel,
  PanelRow,
  WorkspaceChrome,
} from "@/components/layout/WorkspaceChrome";
import type { Experiment, Post } from "@/lib/content";

const art: Record<string, { src: string; bg: string; caption: string; discipline: string }> = {
  "connect-four": {
    src: "/assets/home/playground-connect-four.svg",
    bg: "#91b6ff",
    caption: "Physical interaction experiment",
    discipline: "Physical · digital",
  },
  solflower: {
    src: "/assets/home/playground-solflower.svg",
    bg: "#92dca7",
    caption: "Light-following product prototype",
    discipline: "Prototype",
  },
  chukla: {
    src: "/assets/home/playground-chukla.svg",
    bg: "#bba7f6",
    caption: "Material / interaction mini case study",
    discipline: "Mini case study",
  },
};

export function PlaygroundView({
  experiments,
  posts,
}: {
  experiments: Experiment[];
  posts: Post[];
}) {
  const [view, setView] = useState<"board" | "experiments" | "writing">("board");
  const [selected, setSelected] = useState(experiments[0]?.slug ?? null);
  const current = experiments.find((experiment) => experiment.slug === selected) ?? null;
  const currentArt = current ? art[current.slug] : null;

  const visible = useMemo(() => experiments, [experiments]);

  return (
    <WorkspaceChrome
      canvas
      floating
      left={
        <div>
          <PanelHeading>Playground</PanelHeading>
          <PanelLabel>Browse</PanelLabel>
          <div className="mt-2 flex flex-col gap-1">
            <PanelRow selected={view === "board"} onClick={() => setView("board")}>
              Board
            </PanelRow>
            <PanelRow selected={view === "experiments"} onClick={() => setView("experiments")}>
              Experiments
            </PanelRow>
            <PanelRow selected={view === "writing"} onClick={() => setView("writing")}>
              Writing
            </PanelRow>
          </div>
          <div className="mt-4 h-px bg-[var(--color-border)]" />
          <PanelLabel>Categories</PanelLabel>
          <div className="mt-2 flex flex-col gap-1">
            <PanelRow>Small products</PanelRow>
            <PanelRow>Prototypes</PanelRow>
            <PanelRow>Mini case studies</PanelRow>
          </div>
        </div>
      }
      right={
        <div>
          <PanelHeading>Details</PanelHeading>
          {view === "writing" ? (
            <p className="px-5 pt-6 text-[14px] text-[var(--color-muted-text)]">
              Select an experiment to view its details.
            </p>
          ) : current ? (
            <div className="px-5">
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-[28px] font-bold">
                {current.title}
              </h2>
              <InspectorField label="Discipline">
                {currentArt?.discipline ?? current.category}
              </InspectorField>
              <InspectorField label="Project">
                {currentArt?.caption ?? current.summary}
              </InspectorField>
              <InspectorField label="Format">Prototype / mini case study</InspectorField>
              <p className="mt-8 text-[13px] text-[var(--color-muted-text)]">
                Select an experiment to view its details.
              </p>
            </div>
          ) : (
            <p className="px-5 pt-6 text-[14px] text-[var(--color-muted-text)]">
              Select an experiment to view its details.
            </p>
          )}
        </div>
      }
    >
      <main data-comment-section="playground-page" className="px-5 py-8 md:px-8 md:py-7">
        <h1 className="font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[44px] md:leading-[53px]">
          Playground
        </h1>
        <p className="mt-2 text-[15px] leading-[23px] text-[var(--color-muted-text)]">
          <span className="md:hidden">Small products, prototypes and ideas.</span>
          <span className="hidden md:inline">
            Small products, quick case studies, and ideas I’m testing.
          </span>
        </p>
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            className={`h-[38px] rounded-[10px] px-4 text-[14px] font-medium ${
              view !== "writing"
                ? "bg-[#e2e4e7] text-[var(--color-ink)]"
                : "border border-[var(--color-border)] bg-white"
            }`}
            onClick={() => setView("experiments")}
          >
            Experiments
          </button>
          <button
            type="button"
            className={`h-[38px] rounded-[10px] px-4 text-[14px] font-medium ${
              view === "writing"
                ? "bg-[#e2e4e7] text-[var(--color-ink)]"
                : "border border-[var(--color-border)] bg-white"
            }`}
            onClick={() => setView("writing")}
          >
            Writing
          </button>
        </div>

        {view === "writing" ? (
          <section className="mt-8">
            <h2 className="text-[24px] font-semibold">Writing</h2>
            <p className="mt-2 text-[15px] text-[var(--color-muted-text)]">
              Notes on things I’ve made and what I’m learning.
            </p>
            {posts.length === 0 ? (
              <p className="mt-4 text-[var(--color-muted-text)]">
                I haven’t published any posts yet. Check back soon.
              </p>
            ) : (
              <div className="mt-4 grid gap-3">
                {posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="rounded-[12px] border border-[var(--color-border)] bg-white p-4"
                  >
                    <h3 className="text-[18px] font-semibold">{post.title}</h3>
                    <p className="mt-1 text-[14px] text-[var(--color-muted-text)]">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            )}
          </section>
        ) : (
          <section className="mt-8">
            <h2 className="text-[22px] font-semibold">Experiments</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {visible.map((experiment) => {
                const item = art[experiment.slug];
                return (
                  <button
                    key={experiment.slug}
                    type="button"
                    onClick={() => setSelected(experiment.slug)}
                    className="rounded-[12px] border border-[var(--color-border)] bg-white p-3 text-left"
                  >
                    <div
                      className="flex h-[140px] items-center justify-center rounded-[8px] md:h-[160px]"
                      style={{ background: item?.bg ?? "#f2f3f4" }}
                    >
                      {item ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.src}
                          alt=""
                          className="max-h-[110px] w-auto object-contain"
                        />
                      ) : null}
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-[22px] font-bold">
                      {experiment.title}
                    </h3>
                    <p className="mt-1 text-[14px] text-[var(--color-muted-text)]">
                      {item?.caption ?? experiment.summary}
                    </p>
                    <Link
                      href={`/playground/${experiment.slug}`}
                      className="mt-3 inline-block text-[13px] font-medium"
                      onClick={(event) => event.stopPropagation()}
                    >
                      Open experiment
                    </Link>
                  </button>
                );
              })}
              <div className="flex min-h-[220px] items-center justify-center rounded-[12px] border border-dashed border-[var(--color-border)] bg-white/70 p-6 text-center">
                <div>
                  <p className="text-[18px] font-medium">More experiments</p>
                  <p className="mt-1 text-[14px] text-[var(--color-muted-text)]">
                    Coming as I build them
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </WorkspaceChrome>
  );
}

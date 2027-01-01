import Link from "next/link";
import {
  InspectorField,
  PanelHeading,
  PanelRow,
  WorkspaceChrome,
} from "@/components/layout/WorkspaceChrome";
import { MediaImage } from "@/components/ui/MediaImage";
import type { Experiment } from "@/lib/content";

const art: Record<string, { src: string; bg: string; caption: string }> = {
  "connect-four": {
    src: "/assets/home/playground-connect-four.svg",
    bg: "#91b6ff",
    caption: "Physical interaction experiment",
  },
  solflower: {
    src: "/assets/home/playground-solflower.svg",
    bg: "#92dca7",
    caption: "Light-following product prototype",
  },
  chukla: {
    src: "/assets/home/playground-chukla.svg",
    bg: "#bba7f6",
    caption: "Material / interaction mini case study",
  },
};

export function ExperimentView({
  experiment,
  experiments,
}: {
  experiment: Experiment;
  experiments: Experiment[];
}) {
  const item = art[experiment.slug];
  return (
    <WorkspaceChrome
      canvas
      left={
        <div>
          <PanelHeading>Playground</PanelHeading>
          <div className="py-3">
            <PanelRow href="/playground">← Back to playground</PanelRow>
          </div>
          <div className="flex flex-col gap-1">
            {experiments.map((entry) => (
              <PanelRow
                key={entry.slug}
                href={`/playground/${entry.slug}`}
                selected={entry.slug === experiment.slug}
              >
                {entry.title}
              </PanelRow>
            ))}
          </div>
        </div>
      }
      right={
        <div>
          <PanelHeading>Details</PanelHeading>
          <div className="px-5">
            <InspectorField label="Experiment">{experiment.title}</InspectorField>
            <InspectorField label="Category">{experiment.category}</InspectorField>
            <InspectorField label="Summary">{item?.caption ?? experiment.summary}</InspectorField>
          </div>
        </div>
      }
    >
      <article data-comment-section="experiment" className="px-5 py-8 md:px-9">
        <p className="text-[12px] text-[var(--color-muted-text)]">
          Playground / {experiment.title}
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[48px]">
          {experiment.title}
        </h1>
        <p className="mt-3 text-[16px] leading-7">{item?.caption ?? experiment.summary}</p>
        <div
          className="mt-8 flex h-[280px] items-center justify-center rounded-[12px]"
          style={{ background: item?.bg ?? "#f2f3f4" }}
        >
          {item ? (
            <MediaImage
              src={item.src}
              className="h-[180px] w-[240px]"
              imgClassName="max-h-[180px] object-contain"
            />
          ) : null}
        </div>
        <section className="mt-8">
          <h2 className="text-[22px] font-semibold">What I tried</h2>
          <p className="mt-2 text-[var(--color-muted-text)]">Experiment notes will be added here.</p>
        </section>
        <section className="mt-6">
          <h2 className="text-[22px] font-semibold">How it went</h2>
          <p className="mt-2 text-[var(--color-muted-text)]">Outcomes will be added here.</p>
        </section>
        <Link href="/playground" className="mt-8 inline-block text-[14px] font-medium">
          ← All experiments
        </Link>
      </article>
    </WorkspaceChrome>
  );
}

"use client";

import Link from "next/link";
import { PixelCover, PlaceholderCaption } from "@/components/ui/PixelCover";
import { BehanceEmbed } from "@/components/works/BehanceEmbed";
import {
  InspectorField,
  PanelHeading,
  PanelRow,
  WorkspaceChrome,
} from "@/components/layout/WorkspaceChrome";
import type { Project } from "@/lib/content";
import { BrandLogo } from "@/components/ui/BrandLogo";

const sections = [
  ["overview", "Overview"],
  ["challenge", "The challenge"],
  ["approach", "Approach"],
  ["decisions", "Design decisions"],
  ["gallery", "Gallery"],
  ["outcome", "Outcome"],
] as const;

export function CaseStudyView({
  project,
  relatedHref,
  preview = false,
}: {
  project: Project;
  relatedHref?: string;
  preview?: boolean;
}) {
  if (project.behanceId || project.behanceEmbedUrl) {
    return <BehanceProjectView project={project} />;
  }

  const gallery = project.gallery ?? [];
  const facts = project.facts ?? [];
  const decisions = project.decisions ?? [];
  const cover = project.coverSrc ?? gallery[0]?.src;

  return (
    <WorkspaceChrome
      left={
        <div>
          <PanelHeading>Case study</PanelHeading>
          <div className="py-3">
            <PanelRow href="/works">← Back to works</PanelRow>
          </div>
          <div className="h-px bg-[var(--color-border)]" />
          <p className="px-[18px] pt-5 text-[16px] font-semibold">{project.title}</p>
          <div className="mt-3 flex flex-col gap-1">
            {sections.map(([id, label], index) => (
              <PanelRow key={id} href={`#${id}`} selected={index === 0}>
                {label}
              </PanelRow>
            ))}
          </div>
        </div>
      }
      right={
        <div>
          <PanelHeading>Details</PanelHeading>
          <div className="px-5">
            <InspectorField label="Project">{project.title}</InspectorField>
            {project.role ? <InspectorField label="Role">{project.role}</InspectorField> : null}
            {project.timeline ? (
              <InspectorField label="Timeline">{project.timeline}</InspectorField>
            ) : null}
            {project.medium || project.category ? (
              <InspectorField label="Discipline">{project.medium ?? project.category}</InspectorField>
            ) : null}
            {project.liveUrl ? (
              <InspectorField label="Live">
                <a href={project.liveUrl} target="_blank" rel="noreferrer" data-cursor="Open">
                  Visit website ↗
                </a>
              </InspectorField>
            ) : null}
          </div>
        </div>
      }
    >
      <article data-comment-section="case-study" className="px-5 py-8 md:px-9 md:py-7">
        <Link
          href="/works"
          className="mb-5 inline-flex h-10 items-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] md:hidden"
        >
          ← Works
        </Link>
        <p className="hidden text-[12px] leading-[18px] text-[var(--color-muted-text)] md:block">
          Works / {project.title}
        </p>
        {preview || project.status !== "published" ? (
          <p className="mb-3 inline-flex rounded-[8px] bg-[#ffd75b] px-3 py-1 text-[12px] font-medium">
            Draft preview. This page is not public.
          </p>
        ) : null}
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[54px] md:leading-[65px]">
          {project.title}
        </h1>
        {project.metricValue ? (
          <p className="mt-5 font-[family-name:var(--font-display)] text-[48px] font-bold leading-none md:text-[64px]">
            {project.metricValue}
            <span className="ml-2 text-[18px] font-medium text-[var(--color-muted-text)] md:text-[22px]">
              {project.metricLabel}
            </span>
          </p>
        ) : null}
        {project.summary ? (
          <p className="mt-3 max-w-[1040px] text-[18px] leading-7 text-[var(--color-muted-text)] md:text-[20px] md:leading-6">
            {project.summary}
          </p>
        ) : null}
        <p className="mt-4 text-[15px] text-[var(--color-ink)]">
          {[project.role, project.timeline].filter(Boolean).join(" · ")}
          {project.liveUrl ? (
            <>
              {" · "}
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="underline" data-cursor="Open">
                Visit website ↗
              </a>
            </>
          ) : null}
        </p>

        {cover ? (
          <figure className="mt-8 overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-[var(--color-paper)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover}
              srcSet={
                project.coverSrc?.includes("/missout/cover.webp")
                  ? "/assets/projects/missout/cover-960.webp 960w, /assets/projects/missout/cover.webp 1920w"
                  : undefined
              }
              sizes="(max-width: 768px) 100vw, 960px"
              alt={`${project.title} cover`}
              className="mx-auto max-h-[640px] w-full object-contain object-center"
            />
          </figure>
        ) : (
          <div className="relative mt-8">
            <PixelCover variant="a" className="h-[200px] bg-[#d5d8dc] md:h-[320px]">
              <span className="absolute inset-0 bg-[#cfd3d7]" />
              <PlaceholderCaption>{project.title} project cover</PlaceholderCaption>
            </PixelCover>
          </div>
        )}

        {facts.length > 0 ? (
          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-paper)] px-4 py-4">
                <dt className="text-[12px] text-[var(--color-muted-text)]">{fact.label}</dt>
                <dd className="mt-1 font-[family-name:var(--font-display)] text-[28px] font-bold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <section id="overview" className="mt-12">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Overview</h2>
          <p className="mt-4 max-w-[720px] text-[17px] leading-7 md:text-[19px] md:leading-[26px]">
            {project.overview ?? project.summary}
          </p>
        </section>

        <section id="challenge" className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">The challenge</h2>
          <p className="mt-4 max-w-[720px] text-[17px] leading-7 text-[var(--color-muted-text)]">
            {project.problem ?? "The problem and research notes will be added here."}
          </p>
        </section>

        <section id="approach" className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Approach</h2>
          <p className="mt-4 max-w-[720px] text-[17px] leading-7">
            {project.approach ?? "Process notes and iterations will be added here."}
          </p>
        </section>

        <section id="decisions" className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Design decisions</h2>
          {decisions.length === 0 ? (
            <p className="mt-4 text-[16px] leading-7 text-[var(--color-muted-text)]">
              Design decisions will be added here.
            </p>
          ) : (
            <div className="mt-6 grid gap-8">
              {decisions.map((decision) => (
                <article key={decision.title} className="grid items-start gap-5 md:grid-cols-2">
                  <div>
                    <h3 className="text-[22px] font-semibold">{decision.title}</h3>
                    <p className="mt-3 text-[16px] leading-7 text-[var(--color-muted-text)]">{decision.body}</p>
                  </div>
                  {decision.imageSrc ? (
                    <figure className="overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-paper)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={decision.imageSrc}
                        alt={decision.imageAlt ?? decision.title}
                        className="max-h-[360px] w-full object-cover object-top"
                      />
                    </figure>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </section>

        <section id="gallery" className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Gallery</h2>
          {gallery.length === 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <PixelCover variant="b" className="h-[220px] bg-[#d5d8dc] md:h-[268px]">
                <span className="absolute inset-0 bg-[#cfd3d7]" />
                <PlaceholderCaption>Project photo</PlaceholderCaption>
              </PixelCover>
              <PixelCover variant="a" className="h-[220px] bg-[#d5d8dc] md:h-[268px]">
                <span className="absolute inset-0 bg-[#cfd3d7]" />
                <PlaceholderCaption>Project photo</PlaceholderCaption>
              </PixelCover>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {gallery.map((photo, index) => (
                <figure
                  key={`${photo.src}-${index}`}
                  className={`overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-paper)] ${
                    index === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.src} alt={photo.alt} className="max-h-[460px] w-full object-cover object-top" />
                  {photo.caption ? (
                    <figcaption className="px-4 py-3 text-[13px] text-[var(--color-muted-text)]">
                      {photo.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          )}
          {project.slug === "missout" ? (
            <p className="mt-4 text-[13px] text-[var(--color-muted-text)]">
              Photos from the MissOut project, which Samarth co-founded.
            </p>
          ) : null}
        </section>

        {relatedHref ? (
          <p className="mt-8">
            <Link href={relatedHref} data-cursor="View" className="text-[15px] font-medium underline">
              See MissOut graphic design
            </Link>
          </p>
        ) : null}

        <section id="outcome" className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Outcome</h2>
          <p className="mt-3 max-w-[1050px] text-[18px] leading-7 text-[var(--color-muted-text)]">
            {project.outcome ?? "Final learnings, product impact and project evidence to be added."}
          </p>
        </section>

        <Link
          href="/works"
          className="mt-10 inline-flex h-11 items-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium"
        >
          ← All works
        </Link>
      </article>
    </WorkspaceChrome>
  );
}

function BehanceProjectView({ project }: { project: Project }) {
  return (
    <WorkspaceChrome
      left={
        <div>
          <PanelHeading>Project contents</PanelHeading>
          <div className="py-3">
            <PanelRow href="/works">← Back to Works</PanelRow>
          </div>
          <div className="h-px bg-[var(--color-border)]" />
          <div className="mt-3 flex flex-col gap-1">
            <PanelRow href="#overview" selected>
              Overview
            </PanelRow>
            <PanelRow href="#embedded-project">Embedded project</PanelRow>
          </div>
        </div>
      }
      right={
        <div>
          <PanelHeading>Project details</PanelHeading>
          <div className="px-5">
            <InspectorField label="Project">{project.title}</InspectorField>
            {project.medium || project.category ? (
              <InspectorField label="Medium">{project.medium ?? project.category}</InspectorField>
            ) : null}
            <InspectorField label="Source">
              <span className="inline-flex items-center gap-2">
                <BrandLogo name="behance" />
                Behance
              </span>
            </InspectorField>
            {project.tools && project.tools.length > 0 ? (
              <InspectorField label="Tools">
                <span className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span key={tool} className="inline-flex items-center gap-1.5">
                      <BrandLogo name={tool} />
                      {tool}
                    </span>
                  ))}
                </span>
              </InspectorField>
            ) : null}
            {project.behanceUrl ? (
              <a
                href={project.behanceUrl}
                className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium"
                target="_blank"
                rel="noreferrer"
              >
                View on Behance ↗
              </a>
            ) : null}
          </div>
        </div>
      }
    >
      <article data-comment-section="case-study" className="px-5 py-8 md:px-9 md:py-7">
        <Link
          href="/works"
          className="mb-5 inline-flex h-10 items-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] md:hidden"
        >
          ← Back to Works
        </Link>
        <p className="hidden text-[12px] leading-[18px] text-[var(--color-muted-text)] md:block">
          Works / Project
        </p>
        <h1
          id="overview"
          className="mt-2 font-[family-name:var(--font-display)] text-[32px] font-bold md:text-[42px] md:leading-[50px]"
        >
          {project.title}
        </h1>
        {project.summary ? (
          <p className="mt-3 max-w-[1070px] text-[16px] leading-6 text-[var(--color-muted-text)] md:text-[17px] md:leading-5">
            {project.summary}
          </p>
        ) : null}
        <section id="embedded-project" className="mt-8">
          <BehanceEmbed
            title={project.title}
            url={project.behanceUrl}
            embedUrl={project.behanceEmbedUrl}
            coverSrc={project.coverSrc}
          />
        </section>
      </article>
    </WorkspaceChrome>
  );
}

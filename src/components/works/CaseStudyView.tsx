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
  ["research", "Context & research"],
  ["process", "Design process"],
  ["outcome", "Outcome"],
] as const;

export function CaseStudyView({ project }: { project: Project }) {
  if (project.behanceEmbedUrl || project.behanceUrl) {
    return <BehanceProjectView project={project} />;
  }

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
            {project.slug === "missout" || project.slug === "paradym" || project.role ? (
              <InspectorField label="Role">
                {project.slug === "missout"
                  ? "Co-founder · Product design"
                  : project.slug === "paradym"
                    ? "Digital product · Research"
                    : project.role}
              </InspectorField>
            ) : null}
            {project.medium || project.category ? (
              <InspectorField label="Discipline">
                {project.slug === "missout"
                  ? "Digital product design"
                  : project.slug === "paradym"
                    ? "Research & product design"
                    : (project.medium ?? project.category)}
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
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[54px] md:leading-[65px]">
          {project.title}
        </h1>
        {project.summary ? (
          <p className="mt-3 max-w-[1040px] text-[18px] leading-7 text-[var(--color-muted-text)] md:text-[20px] md:leading-6">
            {project.slug === "missout"
              ? "Making it easier for students to discover and participate in campus events."
              : project.slug === "paradym"
                ? "Exploring a better way to work with research findings and connected insights."
                : project.summary}
          </p>
        ) : null}
        <div className="relative mt-8">
          <div className="pointer-events-none absolute -inset-1 hidden border-[1.2px] border-[var(--canvas-selection)] md:block">
            <span className="absolute -left-[4px] -top-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
            <span className="absolute -right-[4px] -top-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
            <span className="absolute -bottom-[4px] -left-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
            <span className="absolute -bottom-[4px] -right-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
          </div>
          <PixelCover variant="a" className="h-[200px] bg-[#d5d8dc] md:h-[320px]">
            <span className="absolute inset-0 bg-[#cfd3d7]" />
            <PlaceholderCaption>{project.title} project cover</PlaceholderCaption>
          </PixelCover>
        </div>

        <section id="overview" className="mt-12 grid gap-8 md:grid-cols-[minmax(0,1fr)_408px]">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Overview</h2>
            <p className="mt-4 max-w-[570px] text-[17px] leading-7 md:text-[19px] md:leading-[23px]">
              {project.slug === "missout"
                ? "An event discovery and management platform for students and event organisers."
                : project.slug === "paradym"
                  ? "A research tool exploring how to make survey findings and insights easier to work with."
                  : (project.overview ?? project.summary)}
            </p>
          </div>
          <aside className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-paper)] p-4">
            <p className="text-[16px] font-semibold">Project snapshot</p>
            <p className="mt-3 text-[15px] leading-[23px]">
              {project.role ?? "Co-founder"} · {project.medium ?? "Product design"}
            </p>
            <p className="mt-4 text-[12px] text-[var(--color-muted-text)]">
              Add project timeline and credits
            </p>
          </aside>
        </section>

        <div className="mt-10 h-px bg-[var(--color-border)]" />
        <section id="research" className="mt-8">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">
            Context & research
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <PixelCover variant="b" className="h-[220px] bg-[#d5d8dc] md:h-[268px]">
              <span className="absolute inset-0 bg-[#cfd3d7]" />
              <PlaceholderCaption>Research and process image</PlaceholderCaption>
            </PixelCover>
            <PixelCover variant="a" className="h-[220px] bg-[#d5d8dc] md:h-[268px]">
              <span className="absolute inset-0 bg-[#cfd3d7]" />
              <PlaceholderCaption>Product screens and iterations</PlaceholderCaption>
            </PixelCover>
          </div>
        </section>

        <section id="process" className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">
            Design process
          </h2>
          <p className="mt-3 text-[16px] leading-7 text-[var(--color-muted-text)]">
            Process notes and iterations will be added here.
          </p>
        </section>

        <section id="outcome" className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Outcome</h2>
          <p className="mt-3 max-w-[1050px] text-[18px] leading-[22px] text-[var(--color-muted-text)]">
            Final learnings, product impact and project evidence to be added.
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

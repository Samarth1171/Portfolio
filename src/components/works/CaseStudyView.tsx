"use client";

import Image from "next/image";
import Link from "next/link";
import { BehanceEmbed } from "@/components/works/BehanceEmbed";
import {
  InspectorField,
  PanelHeading,
  PanelRow,
  WorkspaceChrome,
} from "@/components/layout/WorkspaceChrome";
import type { Project } from "@/lib/content";
import { BrandLogo } from "@/components/ui/BrandLogo";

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
  const hero =
    project.slug === "missout"
      ? "/assets/projects/missout/missout-samarth-standee.webp"
      : (project.coverSrc ?? gallery[0]?.src);
  const portraitHero = project.slug === "missout";

  return (
    <article data-comment-section="case-study" className="bg-white">
      {portraitHero ? (
        <div className="mx-auto grid max-w-[1180px] items-end gap-8 px-5 py-10 md:grid-cols-[minmax(0,1fr)_minmax(260px,420px)] md:px-10 md:py-14">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted-text)]">Works / {project.title}</p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-[48px] font-bold leading-[0.92] md:text-[84px]">
              {project.title}
            </h1>
            {project.role ? <p className="mt-4 text-[16px] text-[var(--color-muted-text)]">{project.role}</p> : null}
            {project.metricValue ? (
              <p className="mt-6 font-[family-name:var(--font-display)] text-[42px] font-bold leading-none">
                {project.metricValue}
                <span className="mt-1 block text-[14px] font-medium text-[var(--color-muted-text)]">{project.metricLabel}</span>
              </p>
            ) : null}
          </div>
          <figure className="mx-auto w-full max-w-[420px]">
            <Image
              src={hero ?? "/assets/projects/missout/missout-samarth-standee.webp"}
              alt="Samarth with a MissOut standee"
              width={800}
              height={875}
              sizes="(max-width: 768px) 90vw, 420px"
              className="h-auto w-full object-contain"
              priority
            />
          </figure>
        </div>
      ) : (
        <div className="bg-[var(--color-canvas)] px-5 py-8 md:px-12">
          {hero ? (
            <Image
              src={hero}
              alt={`${project.title} cover`}
              width={1600}
              height={1000}
              sizes="100vw"
              className="mx-auto h-auto max-h-[72vh] w-full object-contain"
            />
          ) : (
            <div className="h-[42vh] bg-[var(--color-canvas)]" />
          )}
          <h1 className="mt-6 font-[family-name:var(--font-display)] text-[48px] font-bold md:text-[72px]">{project.title}</h1>
        </div>
      )}

      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-10 md:grid-cols-[240px_minmax(0,1fr)] md:gap-16 md:px-10 md:py-16">
        <aside className="md:sticky md:top-[calc(var(--navbar-height)+24px)] md:self-start">
          <Link href="/works" className="text-[14px] font-medium hover:underline">
            ← Works
          </Link>
          {preview || project.status !== "published" ? (
            <p className="mt-4 inline-flex rounded-[8px] bg-[#ffd75b] px-3 py-1 text-[12px] font-medium">
              Draft preview. This page is not public.
            </p>
          ) : null}
          {project.metricValue && project.slug !== "missout" ? (
            <p className="mt-6 font-[family-name:var(--font-display)] text-[42px] font-bold leading-none">
              {project.metricValue}
              <span className="mt-1 block text-[14px] font-medium text-[var(--color-muted-text)]">
                {project.metricLabel}
              </span>
            </p>
          ) : null}
          <dl className="mt-6 grid gap-4 text-[14px] leading-6">
            {project.role ? (
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-muted-text)]">Role</dt>
                <dd>{project.role}</dd>
              </div>
            ) : null}
            {project.timeline ? (
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-muted-text)]">Timeline</dt>
                <dd>{project.timeline}</dd>
              </div>
            ) : null}
            {project.team ? (
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-muted-text)]">Team</dt>
                <dd>{project.team}</dd>
              </div>
            ) : null}
            {project.liveUrl ? (
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-muted-text)]">Live</dt>
                <dd>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="underline">
                    Visit website
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </aside>

        <div>
          {project.summary ? (
            <p className="max-w-[65ch] text-[18px] leading-[1.6] text-[var(--color-muted-text)]">{project.summary}</p>
          ) : null}

          <section id="overview" className="mt-12">
            <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted-text)]">Overview</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[32px] font-bold md:text-[40px]">What it is</h2>
            <p className="mt-4 max-w-[65ch] text-[18px] leading-[1.6]">{project.overview ?? project.summary}</p>
            {project.approach ? (
              <p className="mt-4 max-w-[65ch] text-[18px] leading-[1.6]">{project.approach}</p>
            ) : null}
          </section>

          {project.approach ? (
            <blockquote className="mt-12 border-l-2 border-[var(--color-ink)] pl-5">
              <p className="max-w-[28ch] font-[family-name:var(--font-display)] text-[28px] font-bold leading-[1.15] md:text-[36px]">
                {project.approach.split(". ")[0]}.
              </p>
            </blockquote>
          ) : null}

          <section id="challenge" className="mt-12">
            <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted-text)]">The challenge</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[32px] font-bold md:text-[40px]">What needed solving</h2>
            <p className="mt-4 max-w-[65ch] text-[18px] leading-[1.6] text-[var(--color-muted-text)]">
              {project.problem ?? "The problem and research notes will be added here."}
            </p>
          </section>

          <section id="decisions" className="mt-14">
            <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted-text)]">Design decisions</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[32px] font-bold md:text-[40px]">Choices that shaped it</h2>
            <div className="mt-8 grid gap-12">
              {(decisions.length ? decisions : [{ title: "Decisions to add", body: "Design decisions will be added here." }]).map((decision, index) => (
                <article
                  key={decision.title}
                  className={`grid items-center gap-6 md:grid-cols-2 ${index % 2 === 1 ? "md:[&>figure]:order-first" : ""}`}
                >
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted-text)]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-[28px] font-bold leading-tight md:text-[34px]">
                      {decision.title}
                    </h3>
                    <p className="mt-3 max-w-[65ch] text-[18px] leading-[1.6] text-[var(--color-muted-text)]">{decision.body}</p>
                  </div>
                  {"imageSrc" in decision && decision.imageSrc ? (
                    <figure className="overflow-hidden rounded-[4px]">
                      <Image
                        src={decision.imageSrc}
                        alt={decision.imageAlt ?? decision.title}
                        width={1400}
                        height={900}
                        sizes="(max-width: 768px) 100vw, 520px"
                        className="h-auto w-full object-contain"
                      />
                    </figure>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section id="gallery" className="border-y border-[var(--color-border)] bg-[var(--color-paper)] py-12">
        <div className="mx-auto max-w-[1180px] px-5 md:px-10">
          <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted-text)]">Gallery</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-[32px] font-bold md:text-[40px]">From the project</h2>
        </div>
        {gallery.length ? (
          <div className="mt-8 flex gap-4 overflow-x-auto px-5 pb-2 md:px-10">
            {gallery.map((photo) => (
              <figure key={photo.src} className="w-[min(78vw,420px)] shrink-0">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={1200}
                  height={1400}
                  sizes="(max-width: 768px) 78vw, 420px"
                  className="h-auto w-full object-contain"
                />
                {photo.caption ? (
                  <figcaption className="mt-2 text-[13px] text-[var(--color-muted-text)]">{photo.caption}</figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        ) : (
          <p className="mx-auto mt-6 max-w-[1180px] px-5 text-[16px] text-[var(--color-muted-text)] md:px-10">
            Project photos will be added here.
          </p>
        )}
      </section>

      <section id="outcome" className="mx-auto max-w-[1180px] px-5 py-14 md:px-10">
        <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted-text)]">Outcome</p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-[32px] font-bold md:text-[40px]">What happened</h2>
        {facts.length ? (
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dd className="font-[family-name:var(--font-display)] text-[40px] font-bold leading-none">{fact.value}</dd>
                <dt className="mt-2 text-[14px] text-[var(--color-muted-text)]">{fact.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}
        <p className="mt-6 max-w-[65ch] text-[18px] leading-[1.6]">
          {project.outcome ?? "Final learnings, product impact and project evidence to be added."}
        </p>
        {relatedHref ? (
          <p className="mt-8">
            <Link href={relatedHref} className="text-[15px] font-medium underline">
              See MissOut graphic design
            </Link>
          </p>
        ) : null}
      </section>
    </article>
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

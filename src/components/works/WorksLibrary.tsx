"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { isLiveProject, type Project } from "@/lib/content";
import { PixelCover, PlaceholderCaption } from "@/components/ui/PixelCover";
import {
  InspectorField,
  PanelHeading,
  PanelLabel,
  PanelRow,
  WorkspaceChrome,
} from "@/components/layout/WorkspaceChrome";

const filters = ["All", "Digital product", "Research"] as const;
const irregular = ["irregular1", "irregular2", "irregular3"] as const;

const featuredCopy: Record<string, { meta: string; summary: string; role: string; category: string; inspector: string }> = {
  missout: {
    meta: "Co-founder, Product strategy & design",
    summary: "Discover and manage student events.",
    role: "Co-founder, Product strategy & design",
    category: "Digital product",
    inspector: "An event platform for organisers and attendees. 4,500+ users.",
  },
  paradym: {
    meta: "Digital product · Research",
    summary: "A better way to work with research insights.",
    role: "Contributor · Digital product",
    category: "Digital product · Research",
    inspector: "A better way to work with research insights.",
  },
};

export function WorksLibrary({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState(projects.find((project) => project.featured)?.slug ?? projects[0]?.slug ?? null);

  const visible = useMemo(() => {
    return projects.filter((project) => {
      const haystack = `${project.title} ${project.summary} ${project.category}`.toLowerCase();
      const matchesQuery = haystack.includes(query.trim().toLowerCase());
      const matchesFilter =
        filter === "All" ||
        project.category.toLowerCase().includes(filter.toLowerCase()) ||
        (project.medium ?? "").toLowerCase().includes(filter.toLowerCase()) ||
        (filter === "Digital product" && project.featured);
      return matchesQuery && matchesFilter;
    });
  }, [filter, projects, query]);

  const featured = visible.filter((project) => isLiveProject(project));
  const more = visible.filter((project) => !isLiveProject(project));
  const current = projects.find((project) => project.slug === selected) ?? null;
  const currentCopy = current ? featuredCopy[current.slug] : null;

  return (
    <WorkspaceChrome
      canvas
      left={
        <div className="flex h-full flex-col">
          <PanelHeading>Projects</PanelHeading>
          <PanelLabel>Filter</PanelLabel>
          <div className="mt-2 flex flex-col gap-1 pb-4">
            {filters.map((item) => (
              <PanelRow
                key={item}
                selected={filter === item}
                onClick={() => setFilter(item)}
              >
                {item === "All" ? "All projects" : item}
              </PanelRow>
            ))}
          </div>
          <div className="h-px bg-[var(--color-border)]" />
          <PanelLabel>Project index</PanelLabel>
          <div className="mt-2 flex flex-col gap-1">
            {projects
              .filter((project) => isLiveProject(project))
              .map((project) => (
                <PanelRow
                  key={project.slug}
                  selected={selected === project.slug}
                  onClick={() => setSelected(project.slug)}
                >
                  {project.title}
                </PanelRow>
              ))}
          </div>
        </div>
      }
      right={
        <div>
          <PanelHeading>Project details</PanelHeading>
          {current ? (
            <div className="px-5 pb-6">
              <h2 className="mt-6 font-[family-name:var(--font-display)] text-[28px] font-bold leading-8">
                {current.title}
              </h2>
              {currentCopy?.role || current.role ? (
                <InspectorField label="Role">{currentCopy?.role ?? current.role}</InspectorField>
              ) : null}
              {currentCopy?.category || current.category ? (
                <InspectorField label="Category">
                  {currentCopy?.category ?? current.category}
                </InspectorField>
              ) : null}
              {currentCopy?.inspector || current.summary ? (
                <InspectorField label="Summary">
                  {currentCopy?.inspector ?? current.summary}
                </InspectorField>
              ) : null}
              <Link
                href={`/works/${current.slug}`}
                className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[var(--color-brand)] px-3 text-[14px] font-medium text-white"
              >
                Open case study ↗
              </Link>
            </div>
          ) : (
            <p className="px-5 pt-6 text-[14px] text-[var(--color-muted-text)]">
              Select a project to see its details.
            </p>
          )}
        </div>
      }
    >
      <main data-comment-section="works" className="px-5 py-8 md:px-8 md:py-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[44px] md:leading-[53px]">
              Works
            </h1>
            <p className="mt-2 text-[15px] leading-[23px] text-[var(--color-muted-text)]">
              <span className="md:hidden">Digital products and design projects.</span>
              <span className="hidden md:inline">
                Digital products and other selected design work.
              </span>
            </p>
          </div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            aria-label="Search projects"
            className="hidden h-[42px] w-[308px] rounded-[10px] border border-[var(--color-border)] bg-white px-3 text-[14px] font-medium text-[var(--color-muted-text)] md:block"
          />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={`ui-transition h-[38px] rounded-[10px] px-4 text-[14px] font-medium ${
                filter === item
                  ? "bg-[var(--color-selection)] text-white"
                  : "border border-[var(--color-border)] bg-white text-[var(--color-ink)]"
              }`}
              onClick={() => setFilter(item)}
            >
              {item === "All" ? (
                <>
                  <span className="md:hidden">All</span>
                  <span className="hidden md:inline">All</span>
                </>
              ) : item === "Digital product" ? (
                <>
                  <span className="md:hidden">Product</span>
                  <span className="hidden md:inline">Digital product</span>
                </>
              ) : (
                item
              )}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 text-[var(--color-muted-text)]">
            No projects match that. Try another search or clear the filters.
          </p>
        ) : null}

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              selected={project.slug === selected}
              variant={index % 2 === 0 ? "a" : "b"}
              onSelect={() => setSelected(project.slug)}
            />
          ))}
        </div>

        {more.length > 0 ? (
          <section className="mt-12">
            <h2 className="font-[family-name:var(--font-display)] text-[29px] font-bold">
              More design work
            </h2>
            <p className="mt-1 text-[16px] text-[#70747d]">
              Graphic design, photography and Behance projects.
            </p>
            <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((project, index) => (
                <Link key={project.slug} href={`/works/${project.slug}`} className="block">
                  <PixelCover
                    variant={irregular[index % irregular.length]}
                    className="h-[170px] bg-[#c5c8cc]"
                  >
                    {project.coverSrc ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.coverSrc}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        <span className="absolute inset-0 bg-[#b7bbc0]" />
                        <PlaceholderCaption>{project.title}</PlaceholderCaption>
                      </>
                    )}
                  </PixelCover>
                  <h3 className="mt-3 text-[15px] font-semibold">{project.title}</h3>
                  {project.category ? (
                    <p className="text-[12px] text-[var(--color-muted-text)]">{project.category}</p>
                  ) : null}
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </WorkspaceChrome>
  );
}

function ProjectCard({
  project,
  selected,
  variant,
  onSelect,
}: {
  project: Project;
  selected: boolean;
  variant: "a" | "b";
  onSelect: () => void;
}) {
  const copy = featuredCopy[project.slug];
  return (
    <article className="relative">
      {selected ? (
        <div className="pointer-events-none absolute -inset-1 hidden border-[1.2px] border-[var(--canvas-selection)] md:block">
          <span className="absolute -left-[4px] -top-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
          <span className="absolute -right-[4px] -top-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
          <span className="absolute -bottom-[4px] -left-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
          <span className="absolute -bottom-[4px] -right-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
        </div>
      ) : null}
      <Link
        href={`/works/${project.slug}`}
        data-cursor="View"
        onMouseEnter={onSelect}
        onFocus={onSelect}
        className="ui-transition block rounded-[13px] border border-[var(--color-border)] bg-white p-[11px] hover:-translate-y-0.5 hover:border-[var(--color-border-strong)] hover:shadow-[0_10px_24px_rgba(0,0,0,0.08)]"
      >
        <PixelCover variant={variant} className="h-[180px] bg-[#d5d8dc] md:h-[260px]">
          {project.coverSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.coverSrc} alt="" className="absolute inset-0 h-full w-full object-contain object-center" />
          ) : (
            <>
              <span className="absolute inset-0 bg-[#cfd3d7]" />
              <PlaceholderCaption>{project.title} cover</PlaceholderCaption>
            </>
          )}
        </PixelCover>
        <div className="mt-3 flex items-start justify-between gap-3 px-1.5 pb-2">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold md:text-[31px] md:leading-[37px]">
              {project.title}
            </h2>
            <p className="mt-1 text-[12px] leading-[18px] text-[var(--color-muted-text)]">
              {project.role ?? copy?.meta ?? project.category}
            </p>
            {project.metricValue ? (
              <p className="mt-2 inline-flex rounded-[8px] bg-[#dfff69] px-2 py-1 text-[12px] font-medium">
                {project.metricValue} {project.metricLabel}
              </p>
            ) : null}
            <p className="mt-2 hidden text-[15px] leading-[23px] md:block">
              {copy?.summary ?? project.summary}
            </p>
          </div>
          <span aria-hidden className="pt-1 text-[22px] font-semibold">
            ↗
          </span>
        </div>
      </Link>
    </article>
  );
}

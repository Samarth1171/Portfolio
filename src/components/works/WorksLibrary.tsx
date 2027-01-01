"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/content";
import { ArrowUpRight } from "@/components/ui/Icon";
import { PixelCover } from "@/components/ui/PixelCover";

const filters = ["All", "Digital product", "Research"] as const;

export function WorksLibrary({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState(projects[0]?.slug ?? null);

  const visible = useMemo(() => {
    return projects.filter((project) => {
      const haystack = `${project.title} ${project.summary} ${project.category}`.toLowerCase();
      const matchesQuery = haystack.includes(query.trim().toLowerCase());
      const matchesFilter =
        filter === "All" ||
        project.category.toLowerCase().includes(filter.toLowerCase()) ||
        (project.medium ?? "").toLowerCase().includes(filter.toLowerCase());
      return matchesQuery && matchesFilter;
    });
  }, [filter, projects, query]);

  const featured = visible.filter((project) => project.featured);
  const more = visible.filter((project) => !project.featured);
  const current = projects.find((project) => project.slug === selected) ?? null;

  return (
    <div className="grid min-h-[calc(100dvh-var(--navbar-height))] md:grid-cols-[220px_minmax(0,1fr)_280px]">
      <aside className="hidden border-r border-[var(--color-border)] p-5 md:block">
        <p className="text-[16px] font-semibold">Projects</p>
        <p className="mt-5 text-[12px] text-[var(--color-muted-text)]">Filter</p>
        <div className="mt-2 flex flex-col gap-1">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={`ui-transition rounded-[8px] px-2 py-2 text-left text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] ${filter === item ? "bg-[var(--color-selection)] font-semibold text-white" : "hover:bg-[var(--color-selection-soft)]"}`}
              onClick={() => setFilter(item)}
            >
              {item === "All" ? "All projects" : item}
            </button>
          ))}
        </div>
        <p className="mt-6 text-[12px] text-[var(--color-muted-text)]">Project index</p>
        <div className="mt-2 flex flex-col">
          {projects.map((project) => (
            <button
              key={project.slug}
              type="button"
              className={`ui-transition rounded-[8px] px-2 py-2 text-left text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] ${selected === project.slug ? "bg-[var(--color-selection)] font-semibold text-white" : "hover:bg-[var(--color-selection-soft)]"}`}
              onClick={() => setSelected(project.slug)}
            >
              {project.title}
            </button>
          ))}
        </div>
      </aside>

      <main className="px-5 py-8 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[48px]">
              Works
            </h1>
            <p className="mt-2 text-[15px] text-[var(--color-muted-text)]">
              <span className="md:hidden">Digital products and other finished work.</span>
              <span className="hidden md:inline">
                Digital products, and other things I’ve finished along the way.
              </span>
            </p>
          </div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            aria-label="Search projects"
            className="h-11 w-full rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] md:w-[220px]"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2 md:hidden">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={`ui-transition h-11 rounded-full border px-3 text-[13px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] ${filter === item ? "border-[var(--color-brand)] bg-[var(--color-brand)] font-semibold text-white" : "border-[var(--color-border-strong)] hover:bg-[var(--color-selection-soft)]"}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 text-[var(--color-muted-text)]">
            No projects match that. Try another search or clear the filters.
          </p>
        ) : null}

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              selected={project.slug === selected}
              onSelect={() => setSelected(project.slug)}
            />
          ))}
        </div>

        {more.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-[28px] font-semibold">More design work</h2>
            <p className="mt-1 text-[14px] text-[var(--color-muted-text)]">
              Graphics, packaging, 3D and other work.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((project) => (
                <Link
                  key={project.slug}
                  href={`/works/${project.slug}`}
                  className="rounded-[16px] border border-[var(--color-border)] p-4 hover:border-[var(--color-focus)]"
                >
                  <PixelCover
                    variant="b"
                    className="h-32 bg-[var(--color-paper)] text-[13px] text-[var(--color-muted-text)]"
                  >
                    [TODO: {project.title} cover]
                  </PixelCover>
                  <h3 className="mt-3 text-[18px] font-semibold">{project.title}</h3>
                  <p className="text-[13px] text-[var(--color-muted-text)]">{project.category}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>

      <aside className="hidden border-l border-[var(--color-border)] p-5 md:block">
        <p className="text-[16px] font-semibold">Project details</p>
        {current ? (
          <div className="mt-4">
            <h2 className="text-[24px] font-semibold">{current.title}</h2>
            <p className="mt-3 text-[13px] text-[var(--color-muted-text)]">Role</p>
            <p>{current.role}</p>
            <p className="mt-3 text-[13px] text-[var(--color-muted-text)]">Category</p>
            <p>{current.category}</p>
            <p className="mt-3 text-[13px] text-[var(--color-muted-text)]">Summary</p>
            <p className="text-[14px] leading-6">{current.summary}</p>
            <Link
              href={`/works/${current.slug}`}
              className="mt-5 inline-flex h-11 items-center rounded-[10px] bg-[var(--color-brand)] px-3 text-[14px] font-medium text-white"
            >
              Open case study
            </Link>
          </div>
        ) : (
          <p className="mt-4 text-[14px] text-[var(--color-muted-text)]">
            Select a project to see its details.
          </p>
        )}
      </aside>
    </div>
  );
}

function ProjectCard({
  project,
  selected,
  onSelect,
}: {
  project: Project;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      className={`rounded-[16px] border p-3 ${selected ? "border-[var(--canvas-selection)]" : "border-[var(--color-border)]"}`}
    >
      <button type="button" className="w-full text-left" onClick={onSelect}>
        <PixelCover
          variant="a"
          className="h-44 bg-[var(--color-paper)] text-[13px] text-[var(--color-muted-text)]"
        >
          [TODO: {project.title} cover]
        </PixelCover>
      </button>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[24px] font-semibold">{project.title}</h2>
          <p className="text-[13px] text-[var(--color-muted-text)]">
            {project.role} · {project.category}
          </p>
          <p className="mt-2 text-[14px] leading-6">{project.summary}</p>
        </div>
        <Link href={`/works/${project.slug}`} aria-label={`View ${project.title}`}>
          <ArrowUpRight />
        </Link>
      </div>
    </article>
  );
}

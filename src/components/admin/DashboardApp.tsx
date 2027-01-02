"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { DashboardSkeleton } from "@/components/ui/Skeleton";

type GalleryPhoto = { src: string; alt: string; caption?: string };

type Project = {
  slug: string;
  title: string;
  summary: string;
  tagline?: string;
  category: string;
  role?: string;
  team?: string;
  timeline?: string;
  tools?: string[] | string;
  featured: boolean;
  live?: boolean;
  liveUrl?: string;
  order: number;
  status: string;
  coverSrc?: string;
  overview?: string;
  problem?: string;
  approach?: string;
  outcome?: string;
  metricValue?: string;
  metricLabel?: string;
  gallery?: GalleryPhoto[];
  behanceUrl?: string;
  behanceId?: string;
};

type Data = {
  source: string;
  projects: Project[];
  experiments: Array<{ slug: string; title: string; summary: string; category: string; status: string }>;
  posts: Array<{ slug: string; title: string; excerpt: string; status: string }>;
  comments: Array<{ id: string; text: string; status: string }>;
  enquiries: Array<{ id: string; name: string; email: string; topic: string; message: string; status: string }>;
  experiences: Array<{ id: string; organization: string; role: string; tenure: string; description: string; order: number }>;
  socials: Array<{ platform: string; label: string; url: string; latestPostUrl: string; enabled: boolean }>;
  settings: { email: string; aboutPhoto?: string };
  scrollCards: Array<{ id: string; word: string; caption: string; imageSrc: string; imageAlt: string; order: number }>;
};

const sections = [
  ["Overview", "What each part of the site is for."],
  ["Projects", "Case studies and the order on Works."],
  ["Live projects", "Projects marked live, shown on Home."],
  ["Scroll cards", "The pinned photo stack on Home."],
  ["Playground", "Experiments on the Playground page."],
  ["Writing", "Blog posts."],
  ["About", "Experience and the About photo."],
  ["Socials", "Profile links."],
  ["Comments", "Notes visitors leave on the site."],
  ["Enquiries", "Messages from the contact form."],
] as const;

type Section = (typeof sections)[number][0];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeProject(row: Record<string, unknown>): Project {
  const tools = row.tools;
  return {
    slug: String(row.slug || ""),
    title: String(row.title || ""),
    summary: String(row.summary || row.tagline || ""),
    tagline: String(row.tagline || row.summary || ""),
    category: String(row.category || ""),
    role: String(row.role || ""),
    team: String(row.team || ""),
    timeline: String(row.timeline || ""),
    tools: Array.isArray(tools) ? tools.map(String) : String(tools || ""),
    featured: Boolean(row.featured),
    live: Boolean(row.live),
    liveUrl: String(row.liveUrl || row.live_url || ""),
    order: Number(row.order || row.sort_order || 0),
    status: String(row.status || "draft"),
    coverSrc: String(row.coverSrc || row.cover_path || ""),
    overview: String(row.overview || ""),
    problem: String(row.problem || ""),
    approach: String(row.approach || ""),
    outcome: String(row.outcome || ""),
    metricValue: String(row.metricValue || row.metric_value || ""),
    metricLabel: String(row.metricLabel || row.metric_label || ""),
    gallery: Array.isArray(row.gallery) ? (row.gallery as GalleryPhoto[]) : [],
    behanceUrl: String(row.behanceUrl || row.behance_url || ""),
    behanceId: String(row.behanceId || row.behance_id || ""),
  };
}

export function DashboardApp({ slug }: { slug: string }) {
  const [section, setSection] = useState<Section>("Overview");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [editing, setEditing] = useState<Project | null>(null);
  const [dirty, setDirty] = useState(false);
  const [dataSource, setDataSource] = useState<string>("Checking");

  const load = async () => {
    const response = await fetch("/api/admin/data");
    if (!response.ok) {
      setError("Could not load the dashboard.");
      return;
    }
    const payload = (await response.json()) as Data & { projects: Array<Record<string, unknown>> };
    setData({
      ...payload,
      projects: payload.projects.map((project) => normalizeProject(project)).sort((a, b) => a.order - b.order),
    });
  };

  useEffect(() => {
    void fetch("/api/health")
      .then(async (response) => {
        const payload = (await response.json()) as { source?: string };
        setDataSource(payload.source === "Supabase" ? "Supabase" : "Sample");
      })
      .catch(() => setDataSource("Sample"));
  }, []);

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/admin/data")
      .then(async (response) => {
        if (!response.ok) throw new Error("load failed");
        return (await response.json()) as Data & { projects: Array<Record<string, unknown>> };
      })
      .then((payload) => {
        if (cancelled) return;
        setData({
          ...payload,
          projects: payload.projects.map((project) => normalizeProject(project)).sort((a, b) => a.order - b.order),
        });
      })
      .catch(() => {
        if (!cancelled) setError("Could not load the dashboard.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onLeave = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  };

  const save = async (kind: string, item: Record<string, unknown>) => {
    const response = await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, item }),
    });
    const payload = (await response.json()) as { error?: string };
    if (!response.ok) {
      showToast(payload.error || "Could not save");
      return false;
    }
    showToast(item.status === "published" ? "Published" : "Saved");
    setDirty(false);
    await load();
    return true;
  };

  const counts = useMemo(() => {
    if (!data) return null;
    return {
      Projects: data.projects.length,
      "Live projects": data.projects.filter((project) => project.live).length,
      "Scroll cards": data.scrollCards.length,
      Playground: data.experiments.length,
      Writing: data.posts.length,
      About: data.experiences.length,
      Socials: data.socials.length,
      Comments: data.comments.filter((comment) => comment.status === "new").length,
      Enquiries: data.enquiries.filter((enquiry) => enquiry.status === "unread").length,
    };
  }, [data]);

  if (error) return <p className="p-8">{error}</p>;
  if (!data || !counts) return <DashboardSkeleton />;

  const go = (next: Section) => {
    if (dirty && !window.confirm("You have unsaved changes. Leave this screen?")) return;
    setDirty(false);
    setEditing(null);
    setSection(next);
  };

  return (
    <div className="min-h-dvh bg-[var(--color-canvas)] md:grid md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="border-b border-[var(--color-border)] bg-white p-4 md:border-b-0 md:border-r">
        <p className="font-[family-name:var(--font-display)] text-[20px] font-bold">Samarth’s site</p>
        <p className="mt-1 text-[12px] text-[var(--color-muted-text)]">
          Data source: {dataSource}
        </p>
        <nav className="mt-4 flex gap-2 overflow-x-auto md:mt-6 md:grid md:gap-1">
          {sections.map(([name]) => (
            <button
              key={name}
              type="button"
              className={`shrink-0 rounded-[10px] px-3 py-2 text-left text-[14px] ${section === name ? "bg-[var(--color-ink)] text-white" : "bg-[var(--color-paper)] md:bg-transparent"}`}
              onClick={() => go(name)}
            >
              {name}
            </button>
          ))}
        </nav>
        <Button
          variant="secondary"
          className="mt-4 w-full"
          onClick={async () => {
            await fetch("/api/admin/logout", { method: "POST" });
            window.location.assign(`/${slug}`);
          }}
        >
          Sign out
        </Button>
      </aside>

      <main className="p-4 md:p-8">
        {toast ? (
          <p className="fixed right-4 top-4 z-50 rounded-[10px] bg-[var(--color-ink)] px-4 py-2 text-[14px] text-white">{toast}</p>
        ) : null}

        {section === "Overview" ? (
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-[32px] font-bold">Overview</h1>
            <p className="mt-2 max-w-[640px] text-[15px] text-[var(--color-muted-text)]">
              Pick a section, add something new, then preview it on the site before you publish.
            </p>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {sections.slice(1).map(([name, blurb]) => (
                <article key={name} className="rounded-[16px] border border-[var(--color-border)] bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-[18px] font-semibold">{name}</h2>
                      <p className="mt-1 text-[13px] text-[var(--color-muted-text)]">{blurb}</p>
                    </div>
                    <span className="rounded-full bg-[var(--color-paper)] px-2 py-1 text-[12px]">{counts[name as keyof typeof counts]}</span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" variant="secondary" onClick={() => go(name)}>
                      Open
                    </Button>
                    {name === "Projects" || name === "Live projects" ? (
                      <Button
                        size="sm"
                        onClick={() => {
                          setSection("Projects");
                          setEditing(blankProject(data.projects.length + 1));
                        }}
                      >
                        Add new
                      </Button>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {section === "Projects" || section === "Live projects" ? (
          editing ? (
            <ProjectEditor
              project={editing}
              onChange={(next) => {
                setEditing(next);
                setDirty(true);
              }}
              onCancel={() => {
                if (dirty && !window.confirm("You have unsaved changes. Leave this screen?")) return;
                setDirty(false);
                setEditing(null);
              }}
              onSave={async (status) => {
                const ok = await save("project", {
                  ...editing,
                  status,
                  tools: Array.isArray(editing.tools) ? editing.tools.join(", ") : editing.tools,
                  gallery: editing.gallery ?? [],
                  featured: editing.featured,
                  live: editing.live,
                });
                if (ok) setEditing(null);
              }}
            />
          ) : (
            <ProjectList
              title={section}
              note={section === "Projects" ? "This is the order shown on the Works page." : "Live projects appear on Home and in the Works live list."}
              projects={section === "Live projects" ? data.projects.filter((project) => project.live) : data.projects}
              onAdd={() => setEditing(blankProject(data.projects.length + 1))}
              onEdit={setEditing}
              onReorder={async (ids) => {
                await save("reorder", { collection: "projects", ids });
              }}
            />
          )
        ) : null}

        {section === "Scroll cards" ? (
          <SortableList
            title="Scroll cards"
            note="This is the order shown in the Home photo stack."
            empty="No scroll cards yet. Add the first word and photo."
            items={data.scrollCards.map((card) => ({ id: card.id, title: card.word, detail: card.caption }))}
            onReorder={(ids) => save("reorder", { collection: "scrollCards", ids })}
          />
        ) : null}

        {section === "Playground" ? (
          <SortableList
            title="Playground"
            note="This is the order shown on the Playground page."
            empty="No experiments yet. Add one when a playground piece is ready."
            items={data.experiments.map((experiment) => ({ id: experiment.slug, title: experiment.title, detail: experiment.status }))}
            onReorder={(ids) => save("reorder", { collection: "experiments", ids })}
          />
        ) : null}

        {section === "Writing" ? (
          <SimpleList
            title="Writing"
            empty="No posts yet. A draft stays hidden until you publish it."
            items={data.posts.map((post) => ({ id: post.slug, title: post.title, detail: post.status, href: `/blog/${post.slug}` }))}
          />
        ) : null}

        {section === "About" ? (
          <div>
            <SortableList
              title="Experience"
              note="This is the order shown on the About page."
              empty="No experience yet. Add the first role."
              items={data.experiences.map((item) => ({ id: item.id, title: `${item.role} · ${item.organization}`, detail: item.tenure }))}
              onReorder={(ids) => save("reorder", { collection: "experiences", ids })}
            />
            <form
              className="mt-6 grid gap-2 rounded-[16px] border border-[var(--color-border)] bg-white p-4"
              onSubmit={(event) => {
                event.preventDefault();
                const form = new FormData(event.currentTarget);
                void save("settings", {
                  email: data.settings.email,
                  aboutPhoto: String(form.get("aboutPhoto") || ""),
                });
              }}
            >
              <h2 className="text-[18px] font-semibold">About photo</h2>
              <p className="text-[13px] text-[var(--color-muted-text)]">Shown in the pixel-cut photo on the About page.</p>
              <input name="aboutPhoto" defaultValue={data.settings.aboutPhoto || ""} placeholder="/assets/… or uploaded path" className="h-11 rounded-[9px] border px-3" />
              <PhotoDrop
                onUploaded={(path) => {
                  void save("settings", { email: data.settings.email, aboutPhoto: path });
                }}
              />
              <Button type="submit">Save photo path</Button>
            </form>
          </div>
        ) : null}

        {section === "Socials" ? (
          <div className="grid gap-3">
            <h1 className="font-[family-name:var(--font-display)] text-[32px] font-bold">Socials</h1>
            {data.socials.map((social) => (
              <form
                key={social.platform}
                className="grid gap-2 rounded-[16px] border border-[var(--color-border)] bg-white p-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  const form = new FormData(event.currentTarget);
                  void save("social", {
                    platform: social.platform,
                    url: String(form.get("url") || ""),
                    latestPostUrl: String(form.get("latestPostUrl") || ""),
                    enabled: form.get("enabled") === "on",
                  });
                }}
              >
                <p className="font-medium">{social.label}</p>
                <input name="url" defaultValue={social.url} placeholder="Profile URL" className="h-11 rounded-[9px] border px-3" />
                <input name="latestPostUrl" defaultValue={social.latestPostUrl} placeholder="Latest post URL" className="h-11 rounded-[9px] border px-3" />
                <label className="flex items-center gap-2 text-[14px]">
                  <input name="enabled" type="checkbox" defaultChecked={social.enabled} />
                  Show on the site
                </label>
                <Button type="submit">Save</Button>
              </form>
            ))}
          </div>
        ) : null}

        {section === "Comments" ? (
          <Inbox title="Comments" empty="No comments yet. Visitor notes will land here." items={data.comments.map((comment) => ({ id: comment.id, title: comment.text, status: comment.status }))} onAction={(id, status) => save("comment", { id, status })} />
        ) : null}

        {section === "Enquiries" ? (
          <Inbox title="Enquiries" empty="No enquiries yet. Contact form messages will land here." items={data.enquiries.map((enquiry) => ({ id: enquiry.id, title: `${enquiry.name} · ${enquiry.topic}`, status: enquiry.status, detail: enquiry.message }))} onAction={(id, status) => save("enquiry", { id, status })} />
        ) : null}
      </main>
    </div>
  );
}

function blankProject(order: number): Project {
  return {
    slug: "",
    title: "",
    summary: "",
    category: "",
    featured: false,
    live: false,
    order,
    status: "draft",
    gallery: [],
  };
}

function ProjectList({
  title,
  note,
  projects,
  onAdd,
  onEdit,
  onReorder,
}: {
  title: string;
  note: string;
  projects: Project[];
  onAdd: () => void;
  onEdit: (project: Project) => void;
  onReorder: (ids: string[]) => void;
}) {
  const [items, setItems] = useState(projects);
  const signature = projects.map((project) => `${project.slug}:${project.order}`).join("|");
  const [seen, setSeen] = useState(signature);
  if (seen !== signature) {
    setSeen(signature);
    setItems(projects);
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-[32px] font-bold">{title}</h1>
          <p className="mt-1 text-[14px] text-[var(--color-muted-text)]">{note}</p>
        </div>
        <Button onClick={onAdd}>Add new</Button>
      </div>
      {items.length === 0 ? (
        <p className="mt-8 rounded-[16px] border border-dashed border-[var(--color-border)] bg-white p-6 text-[15px]">
          Nothing here yet. Add a project, keep it as a draft, then preview it before publishing.
        </p>
      ) : (
        <ul className="mt-6 grid gap-3">
          {items.map((project, index) => (
            <li
              key={project.slug}
              draggable
              onDragStart={(event) => event.dataTransfer.setData("text/plain", project.slug)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                const from = event.dataTransfer.getData("text/plain");
                const next = [...items];
                const fromIndex = next.findIndex((item) => item.slug === from);
                const [moved] = next.splice(fromIndex, 1);
                next.splice(index, 0, moved);
                setItems(next);
                onReorder(next.map((item) => item.slug));
              }}
              className="flex items-center gap-3 rounded-[16px] border border-[var(--color-border)] bg-white p-3"
            >
              <span className="w-8 text-center font-[family-name:var(--font-mono)] text-[13px]">{String(index + 1).padStart(2, "0")}</span>
              <div className="size-14 shrink-0 overflow-hidden rounded-[8px] bg-[var(--color-paper)]">
                {project.coverSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={project.coverSrc} alt="" className="h-full w-full object-contain" />
                ) : null}
              </div>
              <button type="button" className="min-w-0 flex-1 text-left" onClick={() => onEdit(project)}>
                <p className="truncate font-medium">{project.title || "Untitled"}</p>
                <p className="text-[12px] text-[var(--color-muted-text)]">{project.slug}</p>
              </button>
              <StatusBadge project={project} />
              <a className="text-[13px] underline" href={`/works/${project.slug}?preview=1`}>
                Preview on site
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatusBadge({ project }: { project: Project }) {
  const label = project.live ? "Live" : project.status === "published" ? "Published" : "Draft";
  return <span className="rounded-full bg-[var(--color-paper)] px-2 py-1 text-[12px]">{label}</span>;
}

function ProjectEditor({
  project,
  onChange,
  onCancel,
  onSave,
}: {
  project: Project;
  onChange: (project: Project) => void;
  onCancel: () => void;
  onSave: (status: "draft" | "published") => void;
}) {
  const set = (patch: Partial<Project>) => onChange({ ...project, ...patch });
  const tools = Array.isArray(project.tools) ? project.tools.join(", ") : project.tools || "";

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-[family-name:var(--font-display)] text-[32px] font-bold">{project.title || "New project"}</h1>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={onCancel}>
            Back
          </Button>
          {project.slug ? (
            <a className="inline-flex h-11 items-center rounded-[10px] border px-3 text-[14px]" href={`/works/${project.slug}?preview=1`}>
              Preview on site
            </a>
          ) : null}
          <Button variant="secondary" onClick={() => onSave("draft")}>
            Save draft
          </Button>
          <Button onClick={() => onSave("published")}>Publish</Button>
        </div>
      </div>

      <Field label="Title" help="The project name on Works, Home, and the case study." value={project.title} onChange={(title) => set({ title, slug: project.slug || slugify(title) })} />
      <Field label="Slug" help="The web address: /works/this-slug. Filled in from the title." value={project.slug} onChange={(slug) => set({ slug: slugify(slug) })} />
      <Field label="Tagline" help="The short line under the title." value={project.tagline || project.summary} onChange={(tagline) => set({ tagline, summary: tagline })} />
      <Field label="Role" help="Shown on the card and in the case study details." value={project.role || ""} onChange={(role) => set({ role })} />
      <Field label="Timeline" help="Shown beside the role on the case study." value={project.timeline || ""} onChange={(timeline) => set({ timeline })} />
      <Field label="Team" help="Shown with the project details." value={project.team || ""} onChange={(team) => set({ team })} />
      <Field label="Tools" help="Comma-separated. Shown on the case study when present." value={tools} onChange={(value) => set({ tools: value })} />
      <Field label="Live URL" help="The Visit website link on the case study." value={project.liveUrl || ""} onChange={(liveUrl) => set({ liveUrl })} />
      <Field label="Key metric" help="The big number on the case study and the badge on project cards." value={project.metricValue || ""} onChange={(metricValue) => set({ metricValue })} />
      <Field label="Metric label" help="The word beside the number, for example users." value={project.metricLabel || ""} onChange={(metricLabel) => set({ metricLabel })} />
      <label className="flex items-center gap-2 text-[14px]">
        <input type="checkbox" checked={Boolean(project.live)} onChange={(event) => set({ live: event.target.checked })} />
        Live project. Shows in Live projects on Home.
      </label>
      <label className="flex items-center gap-2 text-[14px]">
        <input type="checkbox" checked={project.featured} onChange={(event) => set({ featured: event.target.checked })} />
        Featured
      </label>
      <Area label="Overview" help="The opening section of the case study." value={project.overview || ""} onChange={(overview) => set({ overview })} />
      <Area label="Problem" help="The challenge section." value={project.problem || ""} onChange={(problem) => set({ problem })} />
      <Area label="Process" help="The approach and process section." value={project.approach || ""} onChange={(approach) => set({ approach })} />
      <Area label="Outcome" help="The closing section of the case study." value={project.outcome || ""} onChange={(outcome) => set({ outcome })} />

      <section className="rounded-[16px] border border-[var(--color-border)] bg-white p-4">
        <h2 className="text-[18px] font-semibold">Photos</h2>
        <p className="mt-1 text-[13px] text-[var(--color-muted-text)]">Drop images here. They are resized to 2400px WebP before upload. The cover is the case study hero and the card image.</p>
        <PhotoDrop
          onUploaded={(path) =>
            set({
              gallery: [...(project.gallery ?? []), { src: path, alt: project.title || "Project photo" }],
              coverSrc: project.coverSrc || path,
            })
          }
        />
        <ul className="mt-4 grid gap-3">
          {(project.gallery ?? []).map((photo, index) => (
            <li
              key={`${photo.src}-${index}`}
              draggable
              onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                const from = Number(event.dataTransfer.getData("text/plain"));
                const gallery = [...(project.gallery ?? [])];
                const [moved] = gallery.splice(from, 1);
                gallery.splice(index, 0, moved);
                set({ gallery });
              }}
              className="grid gap-2 rounded-[12px] border border-[var(--color-border)] p-3 md:grid-cols-[96px_minmax(0,1fr)_auto]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt="" className="h-20 w-24 rounded-[8px] object-contain bg-[var(--color-paper)]" />
              <div className="grid gap-2">
                <input value={photo.alt} onChange={(event) => {
                  const gallery = [...(project.gallery ?? [])];
                  gallery[index] = { ...photo, alt: event.target.value };
                  set({ gallery });
                }} className="h-10 rounded-[8px] border px-2" placeholder="Alt text" />
                <button type="button" className="text-left text-[13px] underline" onClick={() => set({ coverSrc: photo.src })}>
                  {project.coverSrc === photo.src ? "Cover image" : "Use as cover"}
                </button>
              </div>
              <button
                type="button"
                className="text-[13px] text-[var(--color-muted-text)]"
                onClick={() => set({ gallery: (project.gallery ?? []).filter((_, photoIndex) => photoIndex !== index) })}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Field({ label, help, value, onChange }: { label: string; help: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-1 rounded-[16px] border border-[var(--color-border)] bg-white p-4 text-[14px]">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} className="h-11 rounded-[9px] border px-3" />
      <span className="text-[12px] text-[var(--color-muted-text)]">{help}</span>
    </label>
  );
}

function Area({ label, help, value, onChange }: { label: string; help: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-1 rounded-[16px] border border-[var(--color-border)] bg-white p-4 text-[14px]">
      {label}
      <textarea value={value} onChange={(event) => onChange(event.target.value)} className="min-h-28 rounded-[9px] border px-3 py-2" />
      <span className="text-[12px] text-[var(--color-muted-text)]">{help}</span>
    </label>
  );
}

function PhotoDrop({ onUploaded }: { onUploaded: (path: string) => void }) {
  const [message, setMessage] = useState("");
  const upload = async (file: File) => {
    setMessage("Preparing photo…");
    try {
      const blob = await compressImage(file);
      const sign = await fetch("/api/admin/media/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename: file.name.replace(/\.[^.]+$/, ".webp"), contentType: "image/webp" }),
      });
      const payload = (await sign.json()) as { error?: string; uploadUrl?: string; publicPath?: string };
      if (!sign.ok || !payload.uploadUrl || !payload.publicPath) {
        setMessage(payload.error || "Could not start the upload.");
        return;
      }
      const put = await fetch(payload.uploadUrl, { method: "PUT", headers: { "Content-Type": "image/webp" }, body: blob });
      if (!put.ok) {
        setMessage("Upload failed.");
        return;
      }
      onUploaded(payload.publicPath);
      setMessage("Photo uploaded.");
    } catch {
      setMessage("Could not upload that photo.");
    }
  };

  return (
    <label
      className="mt-3 flex min-h-28 cursor-pointer items-center justify-center rounded-[12px] border border-dashed border-[var(--color-border)] bg-[var(--color-paper)] px-4 text-center text-[14px]"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        const file = event.dataTransfer.files[0];
        if (file) void upload(file);
      }}
    >
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void upload(file);
        }}
      />
      {message || "Drop a photo here, or choose a file."}
    </label>
  );
}

async function compressImage(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.82));
  if (!blob) throw new Error("webp");
  return blob;
}

function SortableList({
  title,
  note,
  empty,
  items,
  onReorder,
}: {
  title: string;
  note: string;
  empty: string;
  items: Array<{ id: string; title: string; detail: string }>;
  onReorder: (ids: string[]) => void;
}) {
  const [rows, setRows] = useState(items);
  const signature = items.map((item) => item.id).join("|");
  const [seen, setSeen] = useState(signature);
  if (seen !== signature) {
    setSeen(signature);
    setRows(items);
  }
  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-[32px] font-bold">{title}</h1>
      <p className="mt-1 text-[14px] text-[var(--color-muted-text)]">{note}</p>
      {rows.length === 0 ? <p className="mt-6 rounded-[16px] border border-dashed bg-white p-6">{empty}</p> : null}
      <ul className="mt-4 grid gap-2">
        {rows.map((item, index) => (
          <li
            key={item.id}
            draggable
            onDragStart={(event) => event.dataTransfer.setData("text/plain", item.id)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              const from = event.dataTransfer.getData("text/plain");
              const next = [...rows];
              const fromIndex = next.findIndex((row) => row.id === from);
              const [moved] = next.splice(fromIndex, 1);
              next.splice(index, 0, moved);
              setRows(next);
              onReorder(next.map((row) => row.id));
            }}
            className="flex items-center gap-3 rounded-[12px] border border-[var(--color-border)] bg-white px-3 py-3"
          >
            <span className="w-8 font-[family-name:var(--font-mono)] text-[13px]">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-[12px] text-[var(--color-muted-text)]">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SimpleList({
  title,
  empty,
  items,
}: {
  title: string;
  empty: string;
  items: Array<{ id: string; title: string; detail: string; href: string }>;
}) {
  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-[32px] font-bold">{title}</h1>
      {items.length === 0 ? <p className="mt-6 rounded-[16px] border border-dashed bg-white p-6">{empty}</p> : null}
      <ul className="mt-4 grid gap-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between rounded-[12px] border bg-white px-3 py-3">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-[12px] text-[var(--color-muted-text)]">{item.detail}</p>
            </div>
            <a className="text-[13px] underline" href={item.href}>
              Preview on site
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Inbox({
  title,
  empty,
  items,
  onAction,
}: {
  title: string;
  empty: string;
  items: Array<{ id: string; title: string; status: string; detail?: string }>;
  onAction: (id: string, status: string) => void;
}) {
  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-[32px] font-bold">{title}</h1>
      {items.length === 0 ? <p className="mt-6 rounded-[16px] border border-dashed bg-white p-6">{empty}</p> : null}
      <ul className="mt-4 grid gap-2">
        {items.map((item) => (
          <li key={item.id} className="rounded-[12px] border bg-white p-4">
            <p className="font-medium">{item.title}</p>
            {item.detail ? <p className="mt-1 text-[14px]">{item.detail}</p> : null}
            <p className="mt-1 text-[12px] text-[var(--color-muted-text)]">{item.status}</p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => onAction(item.id, "resolved")}>
                Mark done
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

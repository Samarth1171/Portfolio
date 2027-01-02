"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
  tools?: string[];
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
  format?: string;
};

type Experiment = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  format?: string;
  coverSrc?: string;
  body?: string;
  order: number;
  status: string;
};

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  coverSrc?: string;
  order: number;
  status: string;
};

type Comment = {
  id: string;
  page: string;
  sectionId: string;
  text: string;
  name: string;
  email?: string;
  x: number;
  y: number;
  width: number | null;
  height: number | null;
  status: string;
  createdAt: string;
};

type Enquiry = {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: string;
  createdAt: string;
};

type Data = {
  source: string;
  projects: Project[];
  experiments: Experiment[];
  posts: Post[];
  comments: Comment[];
  enquiries: Enquiry[];
  experiences: Array<{ id: string; organization: string; role: string; tenure: string; description: string; order: number }>;
  socials: Array<{ platform: string; label: string; url: string; latestPostUrl: string; enabled: boolean }>;
  settings: { email: string; aboutPhoto?: string };
  scrollCards: Array<{ id: string; word: string; caption: string; imageSrc: string; imageAlt: string; order: number }>;
};

const nav = [
  "Overview",
  "Projects",
  "Playground",
  "Writing",
  "Comments",
  "Enquiries",
  "Social activity",
] as const;

const extraNav = ["Live projects", "Scroll cards", "About"] as const;

type Section = (typeof nav)[number] | (typeof extraNav)[number];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function formatTime(value: string) {
  if (!value) return "Time unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

function statusLabel(status: string) {
  if (status === "published") return "Published";
  if (status === "archived") return "Archived";
  return "Draft";
}

export function DashboardApp({ slug }: { slug: string }) {
  const router = useRouter();
  const [section, setSection] = useState<Section>("Overview");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [experiment, setExperiment] = useState<Experiment | null>(null);
  const [post, setPost] = useState<Post | null>(null);

  const load = async () => {
    const response = await fetch("/api/admin/data");
    const payload = (await response.json()) as Data & { error?: string };
    if (!response.ok && !payload.projects) {
      setError(payload.error || "Could not load the dashboard.");
      return;
    }
    if (!response.ok && payload.error) setError(payload.error);
    setData(payload);
  };

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/admin/data")
      .then(async (response) => {
        const payload = (await response.json()) as Data & { error?: string };
        if (cancelled) return;
        if (!response.ok && !payload.projects) {
          setError(payload.error || "Could not load the dashboard.");
          return;
        }
        if (!response.ok && payload.error) setError(payload.error);
        setData(payload);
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
    if (item.status !== "read") showToast(item.status === "published" ? "Published" : "Saved");
    setDirty(false);
    await load();
    return true;
  };

  const go = (next: Section) => {
    if (dirty && !window.confirm("You have unsaved changes. Leave this screen?")) return;
    setDirty(false);
    setProject(null);
    setExperiment(null);
    setPost(null);
    setSection(next);
  };

  if (error && !data) return <p className="p-8">{error}</p>;
  if (!data) return <p className="p-8 text-[14px] text-[var(--color-muted-text)]">Loading dashboard…</p>;

  const editing = Boolean(project || experiment || post);

  return (
    <div className="min-h-dvh bg-white">
      <header className="flex h-[68px] items-center border-b border-[var(--color-border)] px-[18px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/dashboard/face-mark.svg" alt="" width={31} height={39} className="rotate-[15deg]" />
        <p className="ml-3 text-[17px] font-semibold">Samarth / Dashboard</p>
        <p className="ml-auto hidden text-[12px] text-[var(--color-muted-text)] md:block">Private workspace</p>
        <Link
          href="/"
          className="ml-4 inline-flex h-10 items-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium"
        >
          View site ↗
        </Link>
        <span className="ml-3 hidden h-9 items-center rounded-[9px] border border-[var(--color-border)] bg-[var(--color-paper)] px-2 text-[12px] sm:inline-flex">
          Samarth
        </span>
      </header>

      <div className="md:grid md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="flex min-h-[calc(100dvh-68px)] flex-col border-b border-[var(--color-border)] bg-white md:border-b-0 md:border-r">
          <p className="px-[18px] pt-5 text-[16px] font-semibold">Content management</p>
          <nav className="mt-6 grid gap-2 px-[14px]">
            {nav.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => go(name)}
                className={`h-9 rounded-[6px] px-3 text-left text-[14px] font-medium ${
                  section === name ? "bg-[var(--color-selection-soft)] text-[var(--color-selection)]" : ""
                }`}
              >
                {name}
              </button>
            ))}
          </nav>
          <div className="mt-6 border-t border-[var(--color-border)] px-[18px] pt-4">
            <p className="text-[12px] text-[var(--color-muted-text)]">Owner access only</p>
            <div className="mt-3 grid gap-1">
              {extraNav.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => go(name)}
                  className={`h-8 rounded-[6px] px-3 text-left text-[13px] ${
                    section === name ? "bg-[var(--color-selection-soft)]" : "text-[var(--color-muted-text)]"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="mx-[17px] mb-6 mt-auto h-10 rounded-[10px] border border-[var(--color-border)] text-[14px] font-medium"
            onClick={async () => {
              await fetch("/api/admin/logout", { method: "POST" });
              router.push(`/${slug}`);
              router.refresh();
            }}
          >
            Sign out
          </button>
        </aside>

        <main className="min-h-[calc(100dvh-68px)] bg-[var(--color-canvas)] px-5 py-7 md:px-10">
          {toast ? (
            <p className="fixed right-4 top-4 z-50 rounded-[10px] bg-[var(--color-ink)] px-4 py-2 text-[14px] text-white">
              {toast}
            </p>
          ) : null}
          {error ? <p className="mb-4 text-[13px]">{error}. Apply the latest dashboard migration, then reload.</p> : null}

          {section === "Overview" && !editing ? <Overview data={data} onOpen={go} onNew={() => { setSection("Projects"); setProject(blankProject(data.projects.length + 1)); }} /> : null}

          {section === "Projects" || section === "Live projects" ? (
            project ? (
              <ProjectEditor
                project={project}
                onChange={(next) => {
                  setProject(next);
                  setDirty(true);
                }}
                onBack={() => {
                  if (dirty && !window.confirm("You have unsaved changes. Leave this screen?")) return;
                  setDirty(false);
                  setProject(null);
                }}
                onSave={async (status) => {
                  const ok = await save("project", { ...project, status, slug: project.slug || slugify(project.title) });
                  if (ok) setProject(null);
                }}
                onDelete={async () => {
                  if (!project.slug || !window.confirm("Delete this project?")) return;
                  const ok = await save("delete", { collection: "projects", id: project.slug });
                  if (ok) setProject(null);
                }}
              />
            ) : (
              <ContentTable
                title={section}
                description={
                  section === "Live projects"
                    ? "Projects marked live appear on Home."
                    : "Add work, manage drafts and connect Behance content."
                }
                actionLabel="New project +"
                searchPlaceholder="Search projects"
                rows={(section === "Live projects" ? data.projects.filter((item) => item.live) : data.projects).map((item) => ({
                  id: item.slug,
                  title: item.title,
                  detail: item.summary || "No description yet",
                  category: item.category || "Uncategorised",
                  format: item.format || (item.behanceUrl ? "Behance embed" : "Case study"),
                  status: item.status,
                  coverSrc: item.coverSrc,
                }))}
                onAdd={() => setProject(blankProject(data.projects.length + 1))}
                onEdit={(id) => setProject(data.projects.find((item) => item.slug === id) || null)}
                onReorder={(ids) => save("reorder", { collection: "projects", ids })}
                onDelete={(id) => {
                  if (window.confirm("Delete this project?")) void save("delete", { collection: "projects", id });
                }}
              />
            )
          ) : null}

          {section === "Playground" ? (
            experiment ? (
              <ExperimentEditor
                experiment={experiment}
                onChange={(next) => {
                  setExperiment(next);
                  setDirty(true);
                }}
                onBack={() => {
                  if (dirty && !window.confirm("You have unsaved changes. Leave this screen?")) return;
                  setDirty(false);
                  setExperiment(null);
                }}
                onSave={async (status) => {
                  const ok = await save("experiment", { ...experiment, status, slug: experiment.slug || slugify(experiment.title) });
                  if (ok) setExperiment(null);
                }}
                onDelete={async () => {
                  if (!experiment.slug || !window.confirm("Delete this experiment?")) return;
                  const ok = await save("delete", { collection: "experiments", id: experiment.slug });
                  if (ok) setExperiment(null);
                }}
              />
            ) : (
              <ContentTable
                title="Playground"
                description="Manage small products, prototypes and mini case studies."
                actionLabel="New project +"
                searchPlaceholder="Search playground"
                rows={data.experiments.map((item) => ({
                  id: item.slug,
                  title: item.title,
                  detail: item.summary || "No description yet",
                  category: item.category,
                  format: item.format || "Mini case study",
                  status: item.status,
                  coverSrc: item.coverSrc,
                }))}
                onAdd={() =>
                  setExperiment({
                    slug: "",
                    title: "",
                    summary: "",
                    category: "",
                    format: "Mini case study",
                    body: "",
                    order: data.experiments.length + 1,
                    status: "draft",
                  })
                }
                onEdit={(id) => setExperiment(data.experiments.find((item) => item.slug === id) || null)}
                onReorder={(ids) => save("reorder", { collection: "experiments", ids })}
                onDelete={(id) => {
                  if (window.confirm("Delete this experiment?")) void save("delete", { collection: "experiments", id });
                }}
              />
            )
          ) : null}

          {section === "Writing" ? (
            post ? (
              <PostEditor
                post={post}
                onChange={(next) => {
                  setPost(next);
                  setDirty(true);
                }}
                onBack={() => {
                  if (dirty && !window.confirm("You have unsaved changes. Leave this screen?")) return;
                  setDirty(false);
                  setPost(null);
                }}
                onSave={async (status) => {
                  const ok = await save("post", { ...post, status, slug: post.slug || slugify(post.title) });
                  if (ok) setPost(null);
                }}
                onDelete={async () => {
                  if (!post.slug || !window.confirm("Delete this post?")) return;
                  const ok = await save("delete", { collection: "posts", id: post.slug });
                  if (ok) setPost(null);
                }}
              />
            ) : (
              <ContentTable
                title="Writing"
                description="Write, edit and publish blog posts."
                actionLabel="New post +"
                searchPlaceholder="Search writing"
                rows={data.posts.map((item) => ({
                  id: item.slug,
                  title: item.title,
                  detail: item.excerpt || "No excerpt yet",
                  category: item.category || "Writing",
                  format: "Article",
                  status: item.status,
                  coverSrc: item.coverSrc,
                }))}
                onAdd={() =>
                  setPost({
                    slug: "",
                    title: "",
                    excerpt: "",
                    body: "",
                    category: "Writing",
                    order: data.posts.length + 1,
                    status: "draft",
                  })
                }
                onEdit={(id) => setPost(data.posts.find((item) => item.slug === id) || null)}
                onReorder={(ids) => save("reorder", { collection: "posts", ids })}
                onDelete={(id) => {
                  if (window.confirm("Delete this post?")) void save("delete", { collection: "posts", id });
                }}
              />
            )
          ) : null}

          {section === "Comments" ? (
            <CommentsInbox comments={data.comments} onSave={save} />
          ) : null}
          {section === "Enquiries" ? (
            <EnquiriesInbox enquiries={data.enquiries} onSave={save} />
          ) : null}
          {section === "Social activity" ? <SocialActivity socials={data.socials} onSave={save} /> : null}
          {section === "Scroll cards" ? (
            <ExtraList
              title="Scroll cards"
              note="Drag a row to change the Home photo stack order."
              items={data.scrollCards.map((card) => ({ id: card.id, title: card.word, detail: card.caption }))}
              onReorder={(ids) => save("reorder", { collection: "scrollCards", ids })}
            />
          ) : null}
          {section === "About" ? (
            <AboutEditor data={data} onSave={save} />
          ) : null}
        </main>
      </div>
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

function Overview({
  data,
  onOpen,
  onNew,
}: {
  data: Data;
  onOpen: (section: Section) => void;
  onNew: () => void;
}) {
  const recent = data.projects.slice(0, 3);
  const newComments = data.comments.filter((comment) => comment.status === "new" || comment.status === "read").length;
  const newEnquiries = data.enquiries.filter((enquiry) => enquiry.status === "unread").length;
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-[39px] font-bold leading-[47px]">Overview</h1>
          <p className="mt-3 text-[15px] text-[var(--color-muted-text)]">Manage your portfolio content and visitor messages.</p>
        </div>
        <button type="button" onClick={onNew} className="h-11 rounded-[10px] bg-[var(--color-brand)] px-4 text-[14px] font-medium text-white">
          New project +
        </button>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {[
          ["Projects", "Add or edit case studies", "Projects"],
          ["Playground", "Manage creative work", "Playground"],
          ["Writing", "Create and publish posts", "Writing"],
          ["Messages", "Review comments and enquiries", "Comments"],
        ].map(([title, detail, target]) => (
          <button
            key={title}
            type="button"
            onClick={() => onOpen(target as Section)}
            className="flex h-[126px] items-start justify-between rounded-[13px] border border-[var(--color-border)] bg-white px-[18px] py-5 text-left"
          >
            <span>
              <span className="block font-[family-name:var(--font-display)] text-[25px] font-bold">{title}</span>
              <span className="mt-4 block text-[15px] text-[var(--color-muted-text)]">{detail}</span>
            </span>
            <span className="text-[19px] font-semibold">↗</span>
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <section className="rounded-[13px] border border-[var(--color-border)] bg-white p-5">
          <h2 className="text-[16px] font-semibold">Recent content</h2>
          <div className="mt-4 border-t border-[var(--color-border)]">
            {recent.map((item) => (
              <div key={item.slug} className="flex items-center justify-between border-b border-[var(--color-border)] py-3">
                <div>
                  <p className="text-[14px] font-medium">{item.title}</p>
                  <p className="text-[12px] text-[var(--color-muted-text)]">{item.category || "Project"}</p>
                </div>
                <StatusPill status={item.status} />
              </div>
            ))}
          </div>
          <button type="button" className="mt-4 text-[14px] font-medium" onClick={() => onOpen("Projects")}>
            Manage projects ↗
          </button>
        </section>
        <section className="rounded-[13px] border border-[var(--color-border)] bg-white p-5">
          <h2 className="text-[16px] font-semibold">Inbox</h2>
          <p className="mt-3 text-[15px] text-[var(--color-muted-text)]">New comments and enquiries appear here.</p>
          <button type="button" onClick={() => onOpen("Comments")} className="mt-4 flex h-[88px] w-full items-center justify-between rounded-[9px] border border-[var(--color-border)] bg-[var(--color-paper)] px-3 text-left">
            <span>
              <span className="block text-[16px] font-semibold">Comments</span>
              <span className="mt-2 block text-[12px] text-[var(--color-muted-text)]">
                {data.comments.length === 0 ? "No live messages yet" : `${newComments} open · ${data.comments.length} total`}
              </span>
            </span>
            <span>↗</span>
          </button>
          <button type="button" onClick={() => onOpen("Enquiries")} className="mt-3 flex h-[88px] w-full items-center justify-between rounded-[9px] border border-[var(--color-border)] bg-[var(--color-paper)] px-3 text-left">
            <span>
              <span className="block text-[16px] font-semibold">Contact enquiries</span>
              <span className="mt-2 block text-[12px] text-[var(--color-muted-text)]">
                {data.enquiries.length === 0 ? "No live enquiries yet" : `${newEnquiries} unread · ${data.enquiries.length} total`}
              </span>
            </span>
            <span>↗</span>
          </button>
        </section>
      </div>
    </div>
  );
}

function ContentTable({
  title,
  description,
  actionLabel,
  searchPlaceholder,
  rows,
  onAdd,
  onEdit,
  onReorder,
  onDelete,
}: {
  title: string;
  description: string;
  actionLabel: string;
  searchPlaceholder: string;
  rows: Array<{ id: string; title: string; detail: string; category: string; format: string; status: string; coverSrc?: string }>;
  onAdd: () => void;
  onEdit: (id: string) => void;
  onReorder: (ids: string[]) => void;
  onDelete: (id: string) => void;
}) {
  const [filter, setFilter] = useState<"all" | "draft" | "published">("all");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(rows);
  const signature = rows.map((row) => `${row.id}:${row.status}:${row.title}`).join("|");
  const [seen, setSeen] = useState(signature);
  if (seen !== signature) {
    setSeen(signature);
    setItems(rows);
  }
  const visible = items.filter((row) => {
    if (filter === "draft" && row.status !== "draft") return false;
    if (filter === "published" && row.status !== "published") return false;
    return row.title.toLowerCase().includes(query.toLowerCase());
  });

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-[39px] font-bold leading-[47px]">{title}</h1>
          <p className="mt-3 text-[15px] text-[var(--color-muted-text)]">{description}</p>
        </div>
        <button type="button" onClick={onAdd} className="h-11 rounded-[10px] bg-[var(--color-brand)] px-4 text-[14px] font-medium text-white">
          {actionLabel}
        </button>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {(["all", "draft", "published"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`h-[38px] rounded-[10px] px-4 text-[14px] font-medium ${
              filter === value ? "bg-[var(--color-selection)] text-white" : "border border-[var(--color-border)] bg-white"
            }`}
          >
            {value === "all" ? "All" : value === "draft" ? "Drafts" : "Published"}
          </button>
        ))}
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={searchPlaceholder}
          className="ml-auto h-[38px] w-full max-w-[336px] rounded-[9px] border border-[var(--color-border)] bg-white px-3 text-[12px]"
        />
      </div>
      <div className="mt-6 overflow-hidden rounded-[13px] border border-[var(--color-border)] bg-white">
        <div className="hidden grid-cols-[minmax(0,1.6fr)_0.7fr_0.7fr_0.5fr_0.7fr] px-4 py-3 text-[12px] text-[var(--color-muted-text)] md:grid">
          <span>Title</span>
          <span>Category</span>
          <span>Format</span>
          <span>Status</span>
          <span>Action</span>
        </div>
        {visible.length === 0 ? (
          <p className="border-t border-[var(--color-border)] px-4 py-8 text-[14px]">Nothing here yet. Add the first item and keep it as a draft until you publish.</p>
        ) : null}
        {visible.map((row, index) => (
          <div
            key={row.id}
            draggable
            onDragStart={(event) => event.dataTransfer.setData("text/plain", row.id)}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              const from = event.dataTransfer.getData("text/plain");
              const next = [...items];
              const fromIndex = next.findIndex((item) => item.id === from);
              const [moved] = next.splice(fromIndex, 1);
              next.splice(index, 0, moved);
              setItems(next);
              onReorder(next.map((item) => item.id));
            }}
            className="grid items-center gap-3 border-t border-[var(--color-border)] px-4 py-3 md:grid-cols-[minmax(0,1.6fr)_0.7fr_0.7fr_0.5fr_0.7fr]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-[58px] w-[68px] items-center justify-center overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-muted-text)]">
                {row.coverSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={row.coverSrc} alt="" className="h-full w-full object-cover" />
                ) : (
                  "▧"
                )}
              </div>
              <div>
                <p className="text-[16px] font-semibold">{row.title || "Untitled"}</p>
                <p className="line-clamp-1 text-[12px] text-[var(--color-muted-text)]">{row.detail}</p>
              </div>
            </div>
            <p className="text-[14px] font-medium">{row.category}</p>
            <p className="text-[14px] text-[var(--color-muted-text)]">{row.format}</p>
            <StatusPill status={row.status} />
            <div className="flex gap-2">
              <button type="button" onClick={() => onEdit(row.id)} className="h-9 rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium">
                Edit ↗
              </button>
              <button type="button" onClick={() => onDelete(row.id)} className="text-[13px] text-[var(--color-muted-text)]">
                Delete
              </button>
            </div>
          </div>
        ))}
        <p className="border-t border-[var(--color-border)] px-4 py-4 text-[13px] text-[var(--color-muted-text)]">
          {visible.length} item{visible.length === 1 ? "" : "s"}. Drag a row to change the order on the site.
        </p>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  return (
    <span className="inline-flex h-[27px] items-center rounded-[14px] border border-[var(--color-border)] bg-[var(--color-paper)] px-3 text-[12px]">
      {statusLabel(status)}
    </span>
  );
}

function ProjectEditor({
  project,
  onChange,
  onBack,
  onSave,
  onDelete,
}: {
  project: Project;
  onChange: (project: Project) => void;
  onBack: () => void;
  onSave: (status: "draft" | "published") => void;
  onDelete: () => void;
}) {
  const set = (patch: Partial<Project>) => onChange({ ...project, ...patch });
  return (
    <EditorFrame
      backLabel="← Projects"
      title={project.slug ? project.title || "Edit project" : "New project"}
      description="Draft and preview content before publishing."
      status={project.status}
      coverSrc={project.coverSrc}
      previewHref={project.slug ? `/works/${project.slug}?preview=1` : undefined}
      onBack={onBack}
      onCover={(coverSrc) => set({ coverSrc, gallery: [...(project.gallery ?? []), { src: coverSrc, alt: project.title || "Project photo" }] })}
      onSave={onSave}
      onDelete={project.slug ? onDelete : undefined}
    >
      <Field label="Project title" value={project.title} placeholder="Name of your project" onChange={(title) => set({ title, slug: project.slug || slugify(title) })} />
      <Field label="Slug" help="The web address: /works/this-slug." value={project.slug} placeholder="project-slug" onChange={(slug) => set({ slug: slugify(slug) })} />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Category" value={project.category} placeholder="Select a category" onChange={(category) => set({ category })} />
        <Field label="Project role" value={project.role || ""} placeholder="Your role" onChange={(role) => set({ role })} />
      </div>
      <Area label="Short description" value={project.summary} placeholder="What is this project about?" onChange={(summary) => set({ summary, tagline: summary })} />
      <Field label="Behance embed URL" value={project.behanceUrl || ""} placeholder="Paste a Behance project URL (optional)" onChange={(behanceUrl) => set({ behanceUrl })} />
      <Area label="Case study content" value={project.overview || ""} placeholder="Add text, images, embeds and sections…" onChange={(overview) => set({ overview })} />
      <Field label="Key metric" help="Shown on the case study and project cards." value={project.metricValue || ""} onChange={(metricValue) => set({ metricValue })} />
      <Field label="Metric label" help="The word beside the number, for example users." value={project.metricLabel || ""} onChange={(metricLabel) => set({ metricLabel })} />
      <label className="flex items-center gap-2 text-[14px]">
        <input type="checkbox" checked={Boolean(project.live)} onChange={(event) => set({ live: event.target.checked })} />
        Live project. Shows on Home.
      </label>
    </EditorFrame>
  );
}

function ExperimentEditor({
  experiment,
  onChange,
  onBack,
  onSave,
  onDelete,
}: {
  experiment: Experiment;
  onChange: (experiment: Experiment) => void;
  onBack: () => void;
  onSave: (status: "draft" | "published") => void;
  onDelete: () => void;
}) {
  const set = (patch: Partial<Experiment>) => onChange({ ...experiment, ...patch });
  return (
    <EditorFrame
      backLabel="← Playground"
      title={experiment.slug ? experiment.title || "Edit experiment" : "New experiment"}
      description="Draft and preview content before publishing."
      status={experiment.status}
      coverSrc={experiment.coverSrc}
      onBack={onBack}
      onCover={(coverSrc) => set({ coverSrc })}
      onSave={onSave}
      onDelete={experiment.slug ? onDelete : undefined}
    >
      <Field label="Title" value={experiment.title} placeholder="Name of the experiment" onChange={(title) => set({ title, slug: experiment.slug || slugify(title) })} />
      <Field label="Slug" value={experiment.slug} onChange={(slug) => set({ slug: slugify(slug) })} />
      <Field label="Category" value={experiment.category} placeholder="Physical × digital" onChange={(category) => set({ category })} />
      <Area label="Short description" value={experiment.summary} onChange={(summary) => set({ summary })} />
      <RichText label="Experiment content" value={experiment.body || ""} onChange={(body) => set({ body })} />
    </EditorFrame>
  );
}

function PostEditor({
  post,
  onChange,
  onBack,
  onSave,
  onDelete,
}: {
  post: Post;
  onChange: (post: Post) => void;
  onBack: () => void;
  onSave: (status: "draft" | "published") => void;
  onDelete: () => void;
}) {
  const set = (patch: Partial<Post>) => onChange({ ...post, ...patch });
  return (
    <EditorFrame
      backLabel="← Writing"
      title={post.slug ? post.title || "Edit blog post" : "New blog post"}
      description="Draft and preview content before publishing."
      status={post.status}
      coverSrc={post.coverSrc}
      previewHref={post.slug ? `/blog/${post.slug}?preview=1` : undefined}
      onBack={onBack}
      onCover={(coverSrc) => set({ coverSrc })}
      onSave={onSave}
      onDelete={post.slug ? onDelete : undefined}
    >
      <Field label="Post title" value={post.title} placeholder="Enter a title" onChange={(title) => set({ title, slug: post.slug || slugify(title) })} />
      <Field label="Slug" help="The web address: /blog/this-slug." value={post.slug} onChange={(slug) => set({ slug: slugify(slug) })} />
      <Area label="Excerpt" value={post.excerpt} placeholder="A short summary of this post" onChange={(excerpt) => set({ excerpt })} />
      <RichText label="Article content" value={post.body} placeholder="Start writing your post…" onChange={(body) => set({ body })} />
    </EditorFrame>
  );
}

function EditorFrame({
  backLabel,
  title,
  description,
  status,
  coverSrc,
  previewHref,
  onBack,
  onCover,
  onSave,
  onDelete,
  children,
}: {
  backLabel: string;
  title: string;
  description: string;
  status: string;
  coverSrc?: string;
  previewHref?: string;
  onBack: () => void;
  onCover: (path: string) => void;
  onSave: (status: "draft" | "published") => void;
  onDelete?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <button type="button" onClick={onBack} className="h-[38px] rounded-[10px] border border-[var(--color-border)] bg-white px-3 text-[14px] font-medium">
        {backLabel}
      </button>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-[36px] font-bold">{title}</h1>
      <p className="mt-2 text-[15px] text-[var(--color-muted-text)]">{description}</p>
      <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_364px]">
        <section className="grid gap-4 rounded-[13px] border border-[var(--color-border)] bg-white p-5">{children}</section>
        <aside className="rounded-[13px] border border-[var(--color-border)] bg-white p-4">
          <h2 className="text-[16px] font-semibold">Preview</h2>
          <div className="relative mt-4 h-[213px] w-full max-w-[328px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/dashboard/cover-mask.svg" alt="" width={328} height={213} className="absolute inset-0" />
            {coverSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={coverSrc} alt="" className="absolute inset-6 h-[165px] w-[280px] object-cover" />
            ) : (
              <p className="absolute inset-0 flex items-center justify-center text-[12px] text-[var(--color-muted-text)]">Add cover image</p>
            )}
          </div>
          <PhotoButton onUploaded={onCover} />
          <div className="my-5 border-t border-[var(--color-border)]" />
          <h2 className="text-[16px] font-semibold">Visibility</h2>
          <div className="mt-3">
            <StatusPill status={status} />
          </div>
          <p className="mt-3 text-[12px] text-[var(--color-muted-text)]">Only published content appears on the public site.</p>
          {previewHref ? (
            <a href={previewHref} className="mt-3 inline-block text-[13px] underline">
              Preview on site
            </a>
          ) : null}
          <button type="button" onClick={() => onSave("draft")} className="mt-6 h-11 w-full rounded-[10px] border border-[var(--color-border)] text-[14px] font-medium">
            Save draft
          </button>
          <button type="button" onClick={() => onSave("published")} className="mt-3 h-11 w-full rounded-[10px] bg-[var(--color-brand)] text-[14px] font-medium text-white">
            Publish
          </button>
          {onDelete ? (
            <button type="button" onClick={onDelete} className="mt-3 h-11 w-full text-[14px] text-[var(--color-muted-text)]">
              Delete
            </button>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  help,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  help?: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1.5 text-[14px] font-medium">
      {label}
      <input value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="h-11 rounded-[9px] border border-[var(--color-border)] px-3 text-[15px] font-normal" />
      {help ? <span className="text-[12px] font-normal text-[var(--color-muted-text)]">{help}</span> : null}
    </label>
  );
}

function Area({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1.5 text-[14px] font-medium">
      {label}
      <textarea value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="min-h-[78px] rounded-[9px] border border-[var(--color-border)] px-3 py-2 text-[15px] font-normal" />
    </label>
  );
}

function RichText({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  const editor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (editor.current && editor.current.innerHTML !== value) editor.current.innerHTML = value || "";
  }, [value]);
  return (
    <div className="grid gap-1.5 text-[14px] font-medium">
      {label}
      <div className="flex flex-wrap gap-2">
        {[
          ["Bold", "bold"],
          ["Italic", "italic"],
          ["Heading", "formatBlock"],
          ["List", "insertUnorderedList"],
        ].map(([name, command]) => (
          <button
            key={name}
            type="button"
            className="h-8 rounded-[8px] border border-[var(--color-border)] px-2 text-[12px] font-medium"
            onMouseDown={(event) => {
              event.preventDefault();
              document.execCommand(command, false, command === "formatBlock" ? "h2" : undefined);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        ref={editor}
        contentEditable
        role="textbox"
        aria-label={label}
        data-placeholder={placeholder}
        className="min-h-[220px] rounded-[9px] border border-[var(--color-border)] px-3 py-2 text-[15px] font-normal outline-none"
        onInput={(event) => onChange(event.currentTarget.innerHTML)}
      />
    </div>
  );
}

function PhotoButton({ onUploaded }: { onUploaded: (path: string) => void }) {
  const [message, setMessage] = useState("Upload image");
  const upload = async (file: File) => {
    setMessage("Uploading…");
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
      setMessage("Upload image");
    } catch {
      setMessage("Could not upload that photo.");
    }
  };
  return (
    <label className="mt-3 flex h-10 cursor-pointer items-center justify-center rounded-[10px] border border-[var(--color-border)] text-[14px] font-medium">
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void upload(file);
        }}
      />
      {message}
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

function CommentsInbox({
  comments,
  onSave,
}: {
  comments: Comment[];
  onSave: (kind: string, item: Record<string, unknown>) => Promise<boolean>;
}) {
  const [filter, setFilter] = useState<"all" | "unresolved">("all");
  const visible = comments.filter((comment) => (filter === "unresolved" ? comment.status === "new" || comment.status === "read" : comment.status !== "archived"));
  const [selectedId, setSelectedId] = useState(visible[0]?.id || "");
  const selected = visible.find((comment) => comment.id === selectedId) || visible[0] || null;

  useEffect(() => {
    if (selected?.status === "new") void onSave("comment", { id: selected.id, status: "read" });
    // Marking read should happen once when a new comment is opened.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.id]);

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-[39px] font-bold">Comments</h1>
      <p className="mt-3 text-[15px] text-[var(--color-muted-text)]">Review messages pinned to areas of your portfolio.</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-[355px_minmax(0,1fr)]">
        <section className="min-h-[688px] rounded-[13px] border border-[var(--color-border)] bg-white">
          <h2 className="px-4 pt-4 text-[16px] font-semibold">Comments</h2>
          <div className="mt-3 flex gap-2 px-4">
            <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>All</FilterButton>
            <FilterButton active={filter === "unresolved"} onClick={() => setFilter("unresolved")}>Unresolved</FilterButton>
          </div>
          <div className="mt-4 border-t border-[var(--color-border)] p-2">
            {visible.length === 0 ? <p className="px-2 py-4 text-[12px] text-[var(--color-muted-text)]">Live visitor comments will appear here.</p> : null}
            {visible.map((comment) => (
              <button
                key={comment.id}
                type="button"
                onClick={() => setSelectedId(comment.id)}
                className={`mb-2 w-full rounded-[9px] border px-3 py-3 text-left ${
                  selected?.id === comment.id ? "border-[var(--color-border)] bg-[var(--color-paper)]" : "border-transparent"
                }`}
              >
                <p className="text-[16px] font-semibold">{comment.name || "Visitor"}</p>
                <p className="mt-2 line-clamp-2 text-[15px] text-[var(--color-muted-text)]">{comment.text}</p>
                <p className="mt-2 text-[12px] text-[var(--color-muted-text)]">
                  {comment.status === "new" ? "Unread" : comment.status === "read" ? "Read" : comment.status} · {comment.page} · {comment.sectionId} · {formatTime(comment.createdAt)}
                </p>
              </button>
            ))}
          </div>
        </section>
        <section className="min-h-[688px] rounded-[13px] border border-[var(--color-border)] bg-white p-5">
          {selected ? (
            <>
              <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Pinned comment</h2>
              <p className="mt-2 text-[12px] text-[var(--color-muted-text)]">
                {selected.name} · {selected.page} · {selected.sectionId}
              </p>
              <div className="relative mt-4 h-[323px] overflow-hidden rounded-[9px] border border-[var(--color-border)] bg-[var(--color-canvas)]">
                <p className="absolute left-4 top-3 z-10 text-[12px] text-[var(--color-muted-text)]">
                  {selected.page || "/"} · {selected.sectionId}
                </p>
                <iframe
                  title={`Preview of ${selected.page || "/"}`}
                  src={selected.page || "/"}
                  className="pointer-events-none absolute inset-0 h-full w-full border-0 bg-white"
                />
                <div
                  className="pointer-events-none absolute border-2 border-[#8057d5] bg-[#8057d5]/10"
                  style={{
                    left: `${Math.max(2, selected.x * 100 - ((selected.width || 0.22) * 100) / 2)}%`,
                    top: `${Math.max(8, selected.y * 100 - ((selected.height || 0.18) * 100) / 2)}%`,
                    width: `${Math.max(12, (selected.width || 0.22) * 100)}%`,
                    height: `${Math.max(10, (selected.height || 0.18) * 100)}%`,
                  }}
                />
                <span
                  className="pointer-events-none absolute flex size-8 items-center justify-center rounded-full bg-[#8057d5] text-[16px] font-semibold text-white"
                  style={{
                    left: `${Math.min(92, selected.x * 100 + ((selected.width || 0.22) * 100) / 2)}%`,
                    top: `${Math.max(4, selected.y * 100 - ((selected.height || 0.18) * 100) / 2 - 4)}%`,
                  }}
                >
                  1
                </span>
              </div>
              <a href={selected.page || "/"} className="mt-3 inline-block text-[13px] underline">
                Open {selected.page || "/"} · {selected.sectionId}
              </a>
              <h3 className="mt-5 text-[16px] font-semibold">Comment</h3>
              <p className="mt-3 text-[15px]">{selected.text}</p>
              <p className="mt-3 text-[12px] text-[var(--color-muted-text)]">
                {selected.name || "Visitor"} · {formatTime(selected.createdAt)} ·{" "}
                {selected.status === "new" ? "Unread" : selected.status === "archived" ? "Archived" : "Read"}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" className="h-11 rounded-[10px] bg-[var(--color-brand)] px-4 text-[14px] font-medium text-white" onClick={() => onSave("comment", { id: selected.id, status: "resolved" })}>
                  Mark resolved
                </button>
                <button type="button" className="h-11 rounded-[10px] border border-[var(--color-border)] px-4 text-[14px] font-medium" onClick={() => onSave("comment", { id: selected.id, status: "archived" })}>
                  Archive
                </button>
                <button
                  type="button"
                  className="h-11 rounded-[10px] border border-[var(--color-border)] px-4 text-[14px] font-medium"
                  onClick={() => {
                    if (window.confirm("Delete this comment?")) void onSave("delete", { collection: "comments", id: selected.id });
                  }}
                >
                  Delete
                </button>
              </div>
            </>
          ) : (
            <p className="text-[14px] text-[var(--color-muted-text)]">Select a comment to read it.</p>
          )}
        </section>
      </div>
    </div>
  );
}

function EnquiriesInbox({
  enquiries,
  onSave,
}: {
  enquiries: Enquiry[];
  onSave: (kind: string, item: Record<string, unknown>) => Promise<boolean>;
}) {
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const visible = enquiries.filter((enquiry) => (filter === "unread" ? enquiry.status === "unread" : enquiry.status !== "archived"));
  const [selectedId, setSelectedId] = useState(visible[0]?.id || "");
  const selected = visible.find((enquiry) => enquiry.id === selectedId) || visible[0] || null;

  useEffect(() => {
    if (selected?.status === "unread") void onSave("enquiry", { id: selected.id, status: "read" });
    // Opening an enquiry marks it read once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.id]);

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-[39px] font-bold">Enquiries</h1>
      <p className="mt-3 text-[15px] text-[var(--color-muted-text)]">See messages sent through the contact form.</p>
      <div className="mt-6 grid gap-5 lg:grid-cols-[355px_minmax(0,1fr)]">
        <section className="min-h-[688px] rounded-[13px] border border-[var(--color-border)] bg-white">
          <h2 className="px-4 pt-4 text-[16px] font-semibold">Inbox</h2>
          <div className="mt-3 flex gap-2 px-4">
            <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>All</FilterButton>
            <FilterButton active={filter === "unread"} onClick={() => setFilter("unread")}>Unread</FilterButton>
          </div>
          <div className="mt-4 border-t border-[var(--color-border)] p-2">
            {visible.length === 0 ? <p className="px-2 py-4 text-[12px] text-[var(--color-muted-text)]">Actual enquiries appear here when received.</p> : null}
            {visible.map((enquiry) => (
              <button
                key={enquiry.id}
                type="button"
                onClick={() => setSelectedId(enquiry.id)}
                className={`mb-2 w-full rounded-[9px] border px-3 py-3 text-left ${
                  selected?.id === enquiry.id ? "border-[var(--color-border)] bg-[var(--color-paper)]" : "border-transparent"
                }`}
              >
                <p className="text-[16px] font-semibold">{enquiry.name}</p>
                <p className="mt-2 text-[15px] text-[var(--color-muted-text)]">{enquiry.topic}</p>
                <p className="mt-2 text-[12px] text-[var(--color-muted-text)]">
                  {enquiry.status === "unread" ? "Unread" : "Read"} · {formatTime(enquiry.createdAt)}
                </p>
              </button>
            ))}
          </div>
        </section>
        <section className="min-h-[688px] rounded-[13px] border border-[var(--color-border)] bg-white p-5">
          {selected ? (
            <>
              <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">{selected.topic}</h2>
              <p className="mt-2 text-[12px] text-[var(--color-muted-text)]">{selected.status === "unread" ? "Unread" : "Read"}</p>
              <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                <p className="text-[12px] text-[var(--color-muted-text)]">From</p>
                <p className="mt-2 text-[16px] font-semibold">{selected.name}</p>
                <p className="mt-1 text-[15px] text-[var(--color-muted-text)]">{selected.email}</p>
              </div>
              <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                <h3 className="text-[16px] font-semibold">Message</h3>
                <p className="mt-3 text-[18px] leading-7">{selected.message}</p>
              </div>
              <p className="mt-6 text-[12px] text-[var(--color-muted-text)]">Received</p>
              <p className="mt-1 text-[14px] font-medium">{formatTime(selected.createdAt)}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={`mailto:${selected.email}`} className="inline-flex h-11 items-center rounded-[10px] bg-[var(--color-brand)] px-4 text-[14px] font-medium text-white" onClick={() => void onSave("enquiry", { id: selected.id, status: "replied" })}>
                  Reply by email ↗
                </a>
                <button type="button" className="h-11 rounded-[10px] border border-[var(--color-border)] px-4 text-[14px] font-medium" onClick={() => onSave("enquiry", { id: selected.id, status: "read" })}>
                  Mark as read
                </button>
                <button type="button" className="h-11 rounded-[10px] border border-[var(--color-border)] px-4 text-[14px] font-medium" onClick={() => onSave("enquiry", { id: selected.id, status: "archived" })}>
                  Archive
                </button>
                <button
                  type="button"
                  className="h-11 rounded-[10px] border border-[var(--color-border)] px-4 text-[14px] font-medium"
                  onClick={() => {
                    if (window.confirm("Delete this enquiry?")) void onSave("delete", { collection: "enquiries", id: selected.id });
                  }}
                >
                  Delete
                </button>
              </div>
            </>
          ) : (
            <p className="text-[14px] text-[var(--color-muted-text)]">Select an enquiry to read it.</p>
          )}
        </section>
      </div>
    </div>
  );
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-[38px] rounded-[10px] px-4 text-[14px] font-medium ${
        active ? "bg-[var(--color-selection)] text-white" : "border border-[var(--color-border)] bg-white"
      }`}
    >
      {children}
    </button>
  );
}

function SocialActivity({
  socials,
  onSave,
}: {
  socials: Data["socials"];
  onSave: (kind: string, item: Record<string, unknown>) => Promise<boolean>;
}) {
  const copy: Record<string, string> = {
    behance: "Projects & creative work",
    instagram: "Experiments and process",
    x: "Notes and updates",
  };
  const mark: Record<string, string> = { behance: "Bē", instagram: "◎", x: "X" };
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-[39px] font-bold">Social activity</h1>
      <p className="mt-3 text-[15px] text-[var(--color-muted-text)]">Connect social profiles and surface verified new posts.</p>
      <div className="mt-6 grid gap-4">
        {socials.map((social) => {
          const connected = Boolean(social.enabled && social.url);
          const editing = open === social.platform;
          return (
            <form
              key={social.platform}
              className="rounded-[13px] border border-[var(--color-border)] bg-white p-4"
              onSubmit={(event) => {
                event.preventDefault();
                const form = new FormData(event.currentTarget);
                void onSave("social", {
                  platform: social.platform,
                  url: String(form.get("url") || ""),
                  latestPostUrl: String(form.get("latestPostUrl") || ""),
                  enabled: true,
                }).then((ok) => {
                  if (ok) setOpen(null);
                });
              }}
            >
              <div className="grid gap-3 md:grid-cols-[74px_minmax(0,1fr)_auto] md:items-center">
                <div className="flex size-[74px] items-center justify-center rounded-[12px] border border-[var(--color-border)] bg-[var(--color-paper)] font-[family-name:var(--font-display)] text-[28px] font-bold">
                  {mark[social.platform] || social.label}
                </div>
                <div>
                  <p className="text-[19px] font-semibold">{social.label}</p>
                  <p className="text-[15px] text-[var(--color-muted-text)]">{copy[social.platform]}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-paper)] px-3 py-1 text-[12px]">
                    {connected ? "Connected" : "Not connected"}
                  </span>
                  <button
                    type="button"
                    className="h-11 rounded-[10px] border border-[var(--color-border)] px-4 text-[14px] font-medium"
                    onClick={() => setOpen(editing ? null : social.platform)}
                  >
                    {connected ? "Edit" : "Connect"}
                  </button>
                </div>
              </div>
              {editing ? (
                <div className="mt-4 grid gap-2 md:pl-[90px]">
                  <input name="url" defaultValue={social.url} placeholder="Profile URL" className="h-10 w-full rounded-[9px] border border-[var(--color-border)] px-3 text-[14px]" />
                  <input name="latestPostUrl" defaultValue={social.latestPostUrl} placeholder="Latest post URL" className="h-10 w-full rounded-[9px] border border-[var(--color-border)] px-3 text-[14px]" />
                  <button type="submit" className="h-11 w-fit rounded-[10px] bg-[var(--color-brand)] px-4 text-[14px] font-medium text-white">
                    Save connection
                  </button>
                </div>
              ) : null}
            </form>
          );
        })}
      </div>
      <section className="mt-6 rounded-[13px] border border-[var(--color-border)] bg-white p-5">
        <h2 className="font-[family-name:var(--font-display)] text-[24px] font-bold">Latest posts</h2>
        {socials.some((social) => social.latestPostUrl) ? (
          <ul className="mt-4 grid gap-2">
            {socials
              .filter((social) => social.latestPostUrl)
              .map((social) => (
                <li key={social.platform}>
                  <a href={social.latestPostUrl} className="text-[15px] underline">
                    {social.label} latest post ↗
                  </a>
                </li>
              ))}
          </ul>
        ) : (
          <p className="mt-4 text-[15px] text-[var(--color-muted-text)]">
            {socials.some((social) => social.enabled && social.url)
              ? "Connected profiles have no latest post URL yet."
              : "Connect a profile to sync its latest posts."}
          </p>
        )}
        <p className="mt-6 text-[12px] text-[var(--color-muted-text)]">“New” badges are shown only when a connected feed reports a new post.</p>
      </section>
    </div>
  );
}

function ExtraList({
  title,
  note,
  items,
  onReorder,
}: {
  title: string;
  note: string;
  items: Array<{ id: string; title: string; detail: string }>;
  onReorder: (ids: string[]) => void;
}) {
  const [rows, setRows] = useState(items);
  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-[39px] font-bold">{title}</h1>
      <p className="mt-2 text-[15px] text-[var(--color-muted-text)]">{note}</p>
      <ul className="mt-6 grid gap-2">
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
            className="rounded-[12px] border border-[var(--color-border)] bg-white px-4 py-3"
          >
            <p className="font-medium">{item.title}</p>
            <p className="text-[12px] text-[var(--color-muted-text)]">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AboutEditor({
  data,
  onSave,
}: {
  data: Data;
  onSave: (kind: string, item: Record<string, unknown>) => Promise<boolean>;
}) {
  return (
    <div>
      <ExtraList
        title="Experience"
        note="Drag a row to change the About page order."
        items={data.experiences.map((item) => ({ id: item.id, title: `${item.role} · ${item.organization}`, detail: item.tenure }))}
        onReorder={(ids) => onSave("reorder", { collection: "experiences", ids })}
      />
      <form
        className="mt-6 grid gap-2 rounded-[13px] border border-[var(--color-border)] bg-white p-4"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          void onSave("settings", { email: data.settings.email, aboutPhoto: String(form.get("aboutPhoto") || "") });
        }}
      >
        <h2 className="text-[18px] font-semibold">About photo</h2>
        <input name="aboutPhoto" defaultValue={data.settings.aboutPhoto || ""} className="h-11 rounded-[9px] border px-3" />
        <PhotoButton onUploaded={(path) => void onSave("settings", { email: data.settings.email, aboutPhoto: path })} />
        <button type="submit" className="h-11 rounded-[10px] bg-[var(--color-brand)] text-[14px] font-medium text-white">
          Save photo
        </button>
      </form>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { DashboardSkeleton } from "@/components/ui/Skeleton";

type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  featured: boolean;
  order: number;
  status: string;
  behanceUrl?: string;
  overview?: string;
};

type Data = {
  source: string;
  projects: Project[];
  experiments: Array<{ slug: string; title: string; summary: string; category: string; status: string }>;
  posts: Array<{ slug: string; title: string; excerpt: string; status: string; body?: string; tags?: string[] }>;
  comments: Array<{ id: string; text: string; status: string; sectionId?: string }>;
  enquiries: Array<{ id: string; name: string; email: string; topic: string; message: string; status: string }>;
  experiences: Array<{ id: string; organization: string; role: string; tenure: string; description: string }>;
  socials: Array<{ platform: string; label: string; url: string; latestPostUrl: string; enabled: boolean }>;
  settings: { email: string };
  scrollCards: Array<{
    id: string;
    word: string;
    caption: string;
    imageSrc: string;
    imageAlt: string;
    order: number;
  }>;
};

const sections = [
  "Overview",
  "Projects",
  "Playground",
  "Writing",
  "Comments",
  "Enquiries",
  "Social activity",
  "Experience",
  "Scroll cards",
] as const;

export function DashboardApp({ slug }: { slug: string }) {
  const [section, setSection] = useState<(typeof sections)[number]>("Overview");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = async () => {
    const response = await fetch("/api/admin/data");
    if (!response.ok) {
      setError("Could not load the dashboard.");
      return;
    }
    setData((await response.json()) as Data);
  };

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/admin/data")
      .then(async (response) => {
        if (!response.ok) throw new Error("load failed");
        return (await response.json()) as Data;
      })
      .then((next) => {
        if (!cancelled) setData(next);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load the dashboard.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const save = async (kind: string, item: Record<string, unknown>) => {
    setNotice("Saving…");
    const response = await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, item }),
    });
    setNotice(response.ok ? "Saved" : "Could not save");
    await load();
  };

  const published = useMemo(
    () => data?.projects.filter((project) => project.status === "published").length ?? 0,
    [data],
  );

  if (error) return <p className="p-8">{error}</p>;
  if (!data) return <DashboardSkeleton />;

  return (
    <div className="grid min-h-dvh md:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="border-r border-[var(--color-border)] bg-[var(--color-paper)] p-4">
        <p className="text-[15px] font-semibold">Samarth / Dashboard</p>
        <p className="mt-1 text-[12px] text-[var(--color-muted-text)]">Owner access only</p>
        <nav className="mt-6 grid gap-1">
          {sections.map((item) => (
            <button
              key={item}
              type="button"
              className={`rounded-[8px] px-3 py-2 text-left text-[14px] ${section === item ? "bg-white font-semibold" : "hover:bg-white"}`}
              onClick={() => setSection(item)}
            >
              {item}
            </button>
          ))}
        </nav>
        <Button
          variant="secondary"
          className="mt-8 w-full"
          onClick={async () => {
            await fetch("/api/admin/logout", { method: "POST" });
            window.location.assign(`/${slug}`);
          }}
        >
          Sign out
        </Button>
      </aside>
      <main className="bg-[var(--color-canvas)] p-6 md:p-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-[32px] font-semibold">{section}</h1>
            <p className="text-[14px] text-[var(--color-muted-text)]">
              {data.source === "sample"
                ? "Sample storage is active until the portfolio schema is available."
                : "Connected to the portfolio database."}
            </p>
          </div>
          {notice ? <p className="text-[13px]">{notice}</p> : null}
        </div>

        {section === "Overview" ? (
          <div className="grid gap-4 md:grid-cols-2">
            <Stat label="Published projects" value={published} />
            <Stat label="New comments" value={data.comments.filter((item) => item.status === "new").length} />
            <Stat label="Unread enquiries" value={data.enquiries.filter((item) => item.status === "unread").length} />
            <Stat label="Draft posts" value={data.posts.filter((item) => item.status !== "published").length} />
            <form
              className="grid gap-2 rounded-[16px] bg-white p-5 md:col-span-2"
              onSubmit={(event) => {
                event.preventDefault();
                const form = new FormData(event.currentTarget);
                void save("settings", { email: String(form.get("email") || "") });
              }}
            >
              <p className="text-[13px] text-[var(--color-muted-text)]">Contact email</p>
              <input
                name="email"
                type="email"
                defaultValue={data.settings?.email ?? ""}
                className="h-11 rounded-[9px] border px-3"
              />
              <Button type="submit">Save email</Button>
            </form>
          </div>
        ) : null}

        {section === "Projects" ? (
          <div className="mb-4">
            <Button
              variant="secondary"
              onClick={async () => {
                setNotice("Importing from Behance…");
                const response = await fetch("/api/admin/behance-import", { method: "POST" });
                const payload = (await response.json()) as { added?: number; error?: string };
                setNotice(
                  response.ok
                    ? `Imported ${payload.added ?? 0} new Behance project${payload.added === 1 ? "" : "s"} as drafts.`
                    : (payload.error ?? "Could not import from Behance."),
                );
                await load();
              }}
            >
              Import from Behance
            </Button>
          </div>
        ) : null}

        {section === "Projects" ? (
          <Editor
            items={data.projects.map((project) => ({
              id: project.slug,
              title: project.title,
              status: project.status,
            }))}
            fields={[
              ["slug", "Slug"],
              ["title", "Title"],
              ["summary", "Summary"],
              ["category", "Category"],
              ["behanceUrl", "Behance URL"],
              ["behanceEmbedUrl", "Behance embed URL"],
              ["coverSrc", "Cover path"],
              ["overview", "Overview"],
              ["order", "Order"],
              ["featured", "Featured yes/no"],
            ]}
            onSave={(item) => save("project", item)}
          />
        ) : null}

        {section === "Playground" ? (
          <Editor
            items={data.experiments.map((experiment) => ({
              id: experiment.slug,
              title: experiment.title,
              status: experiment.status,
            }))}
            fields={[
              ["slug", "Slug"],
              ["title", "Title"],
              ["summary", "Summary"],
              ["category", "Category"],
            ]}
            onSave={(item) => save("experiment", item)}
          />
        ) : null}

        {section === "Writing" ? (
          <Editor
            items={data.posts.map((post) => ({ id: post.slug, title: post.title, status: post.status }))}
            fields={[
              ["slug", "Slug"],
              ["title", "Title"],
              ["excerpt", "Excerpt"],
              ["tags", "Tags"],
              ["body", "Body"],
            ]}
            onSave={(item) => save("post", item)}
          />
        ) : null}

        {section === "Comments" ? (
          <Inbox
            empty="No comments yet."
            items={data.comments.map((comment) => ({
              id: comment.id,
              title: comment.text,
              status: comment.status,
            }))}
            actions={["resolved", "archived"]}
            onAction={(id, status) => save("comment", { id, status })}
          />
        ) : null}

        {section === "Enquiries" ? (
          <Inbox
            empty="No enquiries yet."
            items={data.enquiries.map((enquiry) => ({
              id: enquiry.id,
              title: `${enquiry.name} · ${enquiry.topic}`,
              status: enquiry.status,
              detail: enquiry.message,
            }))}
            actions={["read", "replied", "archived"]}
            onAction={(id, status) => save("enquiry", { id, status })}
          />
        ) : null}

        {section === "Social activity" ? (
          <div className="grid gap-3">
            {data.socials.map((social) => (
              <form
                key={social.platform}
                className="grid gap-2 rounded-[12px] bg-white p-4"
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

        {section === "Scroll cards" ? (
          <div className="grid gap-3">
            {(data.scrollCards ?? []).map((card) => (
              <form
                key={card.id}
                className="grid gap-2 rounded-[12px] bg-white p-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  const form = new FormData(event.currentTarget);
                  void save("scrollCard", {
                    id: card.id,
                    word: String(form.get("word") || ""),
                    caption: String(form.get("caption") || ""),
                    imageSrc: String(form.get("imageSrc") || ""),
                    imageAlt: String(form.get("imageAlt") || ""),
                  });
                }}
              >
                <input name="word" defaultValue={card.word} className="h-11 rounded-[9px] border px-3" />
                <input name="caption" defaultValue={card.caption} className="h-11 rounded-[9px] border px-3" />
                <input name="imageSrc" defaultValue={card.imageSrc} className="h-11 rounded-[9px] border px-3" />
                <input name="imageAlt" defaultValue={card.imageAlt} className="h-11 rounded-[9px] border px-3" />
                <Button type="submit">Save card</Button>
              </form>
            ))}
          </div>
        ) : null}

        {section === "Experience" ? (
          <Editor
            items={data.experiences.map((item) => ({
              id: item.id,
              title: `${item.role} · ${item.organization}`,
              status: item.tenure,
            }))}
            fields={[
              ["id", "ID"],
              ["organization", "Organization"],
              ["role", "Role"],
              ["tenure", "Tenure"],
              ["description", "Description"],
            ]}
            onSave={(item) => save("experience", item)}
          />
        ) : null}
      </main>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[16px] bg-white p-5">
      <p className="text-[13px] text-[var(--color-muted-text)]">{label}</p>
      <p className="mt-2 text-[32px] font-semibold">{value}</p>
    </div>
  );
}

function Editor({
  items,
  fields,
  onSave,
}: {
  items: Array<{ id: string; title: string; status: string }>;
  fields: Array<[string, string]>;
  onSave: (item: Record<string, unknown>) => void;
}) {
  const [draft, setDraft] = useState<Record<string, string>>({ status: "draft" });
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="grid gap-2">
        {items.length === 0 ? <p>Nothing here yet.</p> : null}
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="rounded-[12px] bg-white px-4 py-3 text-left"
            onClick={() => setDraft({ ...draft, slug: item.id, id: item.id, title: item.title, status: item.status })}
          >
            <span className="font-medium">{item.title}</span>
            <span className="ml-2 text-[12px] text-[var(--color-muted-text)]">{item.status}</span>
          </button>
        ))}
      </div>
      <form
        className="grid gap-2 rounded-[16px] bg-white p-4"
        onSubmit={(event) => {
          event.preventDefault();
          onSave(draft);
        }}
      >
        {fields.map(([name, label]) => (
          <label key={name} className="grid gap-1 text-[13px]">
            {label}
            {name === "body" || name === "overview" || name === "description" || name === "summary" ? (
              <textarea
                value={draft[name] || ""}
                onChange={(event) => setDraft({ ...draft, [name]: event.target.value })}
                className="min-h-24 rounded-[9px] border px-3 py-2"
              />
            ) : (
              <input
                value={draft[name] || ""}
                onChange={(event) => setDraft({ ...draft, [name]: event.target.value })}
                className="h-11 rounded-[9px] border px-3"
              />
            )}
          </label>
        ))}
        <label className="grid gap-1 text-[13px]">
          Status
          <select
            value={draft.status || "draft"}
            onChange={(event) => setDraft({ ...draft, status: event.target.value })}
            className="h-11 rounded-[9px] border px-3"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <Button type="submit">Save</Button>
      </form>
    </div>
  );
}

function Inbox({
  items,
  empty,
  actions,
  onAction,
}: {
  items: Array<{ id: string; title: string; status: string; detail?: string }>;
  empty: string;
  actions: string[];
  onAction: (id: string, status: string) => void;
}) {
  if (items.length === 0) return <p>{empty}</p>;
  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <article key={item.id} className="rounded-[12px] bg-white p-4">
          <p className="font-medium">{item.title}</p>
          {item.detail ? <p className="mt-1 text-[14px]">{item.detail}</p> : null}
          <p className="mt-1 text-[12px] text-[var(--color-muted-text)]">{item.status}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {actions.map((action) => (
              <Button key={action} variant="secondary" size="sm" onClick={() => onAction(item.id, action)}>
                {action}
              </Button>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

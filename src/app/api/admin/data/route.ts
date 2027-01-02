import { NextResponse } from "next/server";
import { hasAdminSession } from "@/lib/admin/auth";
import { sampleState } from "@/lib/admin/sample";
import { portfolioRest, supabaseConfig } from "@/lib/supabase/server";

async function guard() {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

function text(value: unknown, fallback = "") {
  return value == null ? fallback : String(value);
}

function yes(value: unknown) {
  return value === true || ["yes", "true", "1", "on"].includes(String(value).toLowerCase());
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function write(path: string, method: string, body?: unknown) {
  await portfolioRest(path, {
    method,
    profile: "write",
    headers: { Prefer: "return=minimal" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

async function upsert(path: string, body: unknown) {
  await portfolioRest(path, {
    method: "POST",
    profile: "write",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(body),
  });
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const state = await sampleState();
  if (!supabaseConfig()) {
    return NextResponse.json({ source: "sample", ...normalizeState(state) });
  }

  const errors: string[] = [];
  const read = async <T,>(path: string, fallbackPath?: string) => {
    try {
      return await portfolioRest<T>(path);
    } catch (error) {
      if (fallbackPath) {
        try {
          return await portfolioRest<T>(fallbackPath);
        } catch (fallbackError) {
          errors.push(fallbackError instanceof Error ? fallbackError.message : "Could not load dashboard data");
          return [] as T;
        }
      }
      errors.push(error instanceof Error ? error.message : "Could not load dashboard data");
      return [] as T;
    }
  };

  const [projects, experiments, posts, comments, enquiries, socials, settingsRows, experiences] =
    await Promise.all([
      read<Array<Record<string, unknown>>>("projects?order=sort_order.asc"),
      read<Array<Record<string, unknown>>>(
        "experiments?order=sort_order.asc",
        "experiments?order=updated_at.desc",
      ),
      read<Array<Record<string, unknown>>>(
        "posts?order=sort_order.asc,updated_at.desc",
        "posts?order=updated_at.desc",
      ),
      read<Array<Record<string, unknown>>>("comments?order=created_at.desc"),
      read<Array<Record<string, unknown>>>("enquiries?order=created_at.desc"),
      read<
        Array<{
          platform: string;
          label: string;
          url: string | null;
          latest_post_url: string | null;
          enabled: boolean;
        }>
      >("social_links?platform=in.(behance,instagram,x)&order=platform.asc"),
      read<Array<{ copy: { email?: string; aboutPhoto?: string } | null }>>(
        "site_settings?id=eq.default&select=copy",
      ),
      read<Array<Record<string, unknown>>>("experiences?order=sort_order.asc"),
    ]);

  return NextResponse.json(
    {
      source: "supabase",
      error: errors[0],
      projects: projects.map(mapProject),
      experiments: experiments.map(mapExperiment),
      posts: posts.map(mapPost),
      comments: comments.map(mapComment),
      enquiries: enquiries.map(mapEnquiry),
      experiences:
        experiences.length > 0
          ? experiences.map((row, index) => ({
              id: text(row.id),
              organization: text(row.organization),
              role: text(row.role),
              tenure: text(row.start_label || row.tenure),
              description: text(row.description),
              order: Number(row.sort_order || index + 1),
            }))
          : state.experiences,
      socials:
        socials.length > 0
          ? socials.map((social) => ({
              platform: social.platform,
              label: social.label,
              url: social.url ?? "",
              latestPostUrl: social.latest_post_url ?? "",
              enabled: social.enabled,
            }))
          : state.socials,
      settings: {
        email: settingsRows[0]?.copy?.email || state.settings.email,
        aboutPhoto: settingsRows[0]?.copy?.aboutPhoto || state.settings.aboutPhoto || "",
      },
      scrollCards: await readScrollCards(state.scrollCards),
    },
    { status: errors.length ? 502 : 200 },
  );
}

export async function POST(request: Request) {
  const denied = await guard();
  if (denied) return denied;
  const body = (await request.json()) as { kind?: string; item?: Record<string, unknown> };
  const state = await sampleState();
  const item = body.item ?? {};

  try {
    if (body.kind === "project") return NextResponse.json(await saveProject(state, item));
    if (body.kind === "experiment") return NextResponse.json(await saveExperiment(state, item));
    if (body.kind === "post") return NextResponse.json(await savePost(state, item));
    if (body.kind === "comment") return NextResponse.json(await saveComment(state, item));
    if (body.kind === "enquiry") return NextResponse.json(await saveEnquiry(state, item));
    if (body.kind === "social") return NextResponse.json(await saveSocial(state, item));
    if (body.kind === "settings") return NextResponse.json(await saveSettings(state, item));
    if (body.kind === "experience") return NextResponse.json(await saveExperience(state, item));
    if (body.kind === "scrollCard") return NextResponse.json(await saveScrollCard(state, item));
    if (body.kind === "reorder") return NextResponse.json(await reorder(state, item));
    if (body.kind === "delete") return NextResponse.json(await remove(state, item));
    return NextResponse.json({ error: "Unknown item" }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Could not save. Apply the latest dashboard migration first.",
      },
      { status: 502 },
    );
  }
}

function mapProject(row: Record<string, unknown>) {
  return {
    slug: text(row.slug),
    title: text(row.title),
    summary: text(row.summary || row.tagline),
    tagline: text(row.tagline || row.summary),
    category: text(row.category),
    role: text(row.role),
    team: text(row.team),
    timeline: text(row.timeline),
    tools: Array.isArray(row.tools) ? row.tools.map(String) : [],
    featured: Boolean(row.featured),
    live: Boolean(row.live),
    liveUrl: text(row.live_url || row.liveUrl),
    order: Number(row.sort_order || row.order || 0),
    status: text(row.status, "draft"),
    coverSrc: text(row.cover_path || row.coverSrc),
    overview: text(row.overview),
    problem: text(row.problem),
    approach: text(row.approach),
    outcome: text(row.outcome),
    metricValue: text(row.metric_value || row.metricValue),
    metricLabel: text(row.metric_label || row.metricLabel),
    gallery: Array.isArray(row.gallery) ? row.gallery : [],
    behanceUrl: text(row.behance_url || row.behanceUrl),
    format: text(row.behance_url || row.behanceUrl) ? "Behance embed" : "Case study",
  };
}

function mapExperiment(row: Record<string, unknown>) {
  return {
    slug: text(row.slug),
    title: text(row.title),
    summary: text(row.summary),
    category: text(row.category, "Experiment"),
    format: text(row.format, "Mini case study"),
    coverSrc: text(row.cover_path || row.coverSrc),
    body: text(row.body),
    order: Number(row.sort_order || row.order || 0),
    status: text(row.status, "draft"),
  };
}

function mapPost(row: Record<string, unknown>) {
  return {
    slug: text(row.slug),
    title: text(row.title),
    excerpt: text(row.excerpt),
    body: text(row.body),
    category: text(row.category, "Writing"),
    coverSrc: text(row.cover_path || row.coverSrc),
    order: Number(row.sort_order || row.order || 0),
    status: text(row.status, "draft"),
    publishedAt: text(row.published_at || row.publishedAt),
  };
}

function mapComment(row: Record<string, unknown>) {
  return {
    id: text(row.id),
    page: text(row.page_path || row.page, "/"),
    sectionId: text(row.section_id || row.sectionId, "page"),
    text: text(row.body || row.text),
    name: text(row.display_name || row.name, "Visitor"),
    email: text(row.email),
    x: Number(row.anchor_x ?? row.x ?? 0.5),
    y: Number(row.anchor_y ?? row.y ?? 0.5),
    width: row.anchor_w == null && row.width == null ? null : Number(row.anchor_w ?? row.width),
    height: row.anchor_h == null && row.height == null ? null : Number(row.anchor_h ?? row.height),
    status: text(row.status, "new"),
    createdAt: text(row.created_at || row.createdAt),
  };
}

function mapEnquiry(row: Record<string, unknown>) {
  return {
    id: text(row.id),
    name: text(row.name),
    email: text(row.email),
    topic: text(row.topic),
    message: text(row.message),
    status: text(row.status, "unread"),
    createdAt: text(row.created_at || row.createdAt),
  };
}

function normalizeState(state: Awaited<ReturnType<typeof sampleState>>) {
  return {
    projects: state.projects.map((project) => mapProject(project as unknown as Record<string, unknown>)),
    experiments: state.experiments.map((experiment) =>
      mapExperiment(experiment as unknown as Record<string, unknown>),
    ),
    posts: state.posts.map((post) => mapPost(post as unknown as Record<string, unknown>)),
    comments: state.comments.map((comment) => mapComment(comment as unknown as Record<string, unknown>)),
    enquiries: state.enquiries.map((enquiry) => mapEnquiry(enquiry as unknown as Record<string, unknown>)),
    experiences: state.experiences,
    socials: state.socials,
    settings: state.settings,
    scrollCards: state.scrollCards,
  };
}

async function saveProject(state: Awaited<ReturnType<typeof sampleState>>, item: Record<string, unknown>) {
  const slug = slugify(text(item.slug || item.title));
  if (!slug) throw new Error("Add a project title.");
  const current = state.projects.find((project) => project.slug === slug);
  const next = {
    ...current,
    slug,
    title: text(item.title, current?.title || "Untitled"),
    summary: text(item.summary || item.tagline),
    tagline: text(item.tagline || item.summary),
    category: text(item.category, current?.category || ""),
    role: text(item.role) || undefined,
    team: text(item.team) || undefined,
    timeline: text(item.timeline) || undefined,
    tools: Array.isArray(item.tools)
      ? item.tools.map(String)
      : text(item.tools)
          .split(",")
          .map((tool) => tool.trim())
          .filter(Boolean),
    featured: yes(item.featured),
    live: yes(item.live),
    liveUrl: text(item.liveUrl) || undefined,
    order: Number(item.order || current?.order || state.projects.length + 1),
    status: (text(item.status, current?.status || "draft") as "draft" | "published" | "archived"),
    behanceUrl: text(item.behanceUrl) || undefined,
    coverSrc: text(item.coverSrc, current?.coverSrc || "") || undefined,
    overview: text(item.overview || item.body) || undefined,
    problem: text(item.problem) || undefined,
    approach: text(item.approach) || undefined,
    outcome: text(item.outcome) || undefined,
    metricValue: text(item.metricValue) || undefined,
    metricLabel: text(item.metricLabel) || undefined,
    gallery: Array.isArray(item.gallery) ? item.gallery : current?.gallery ?? [],
  };
  state.projects = [...state.projects.filter((project) => project.slug !== slug), next];
  if (supabaseConfig()) {
    await upsert("projects?on_conflict=slug", {
      slug: next.slug,
      title: next.title,
      summary: next.summary,
      tagline: next.tagline,
      category: next.category,
      role: next.role ?? null,
      team: next.team ?? null,
      timeline: next.timeline ?? null,
      tools: next.tools,
      featured: next.featured,
      live: next.live,
      live_url: next.liveUrl ?? null,
      sort_order: next.order,
      status: next.status,
      behance_url: next.behanceUrl ?? null,
      cover_path: next.coverSrc ?? null,
      overview: next.overview ?? null,
      problem: next.problem ?? null,
      approach: next.approach ?? null,
      outcome: next.outcome ?? null,
      metric_value: next.metricValue ?? null,
      metric_label: next.metricLabel ?? null,
      gallery: next.gallery ?? [],
      published_at: next.status === "published" ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    });
  }
  return { ok: true, item: mapProject(next as unknown as Record<string, unknown>) };
}

async function saveExperiment(
  state: Awaited<ReturnType<typeof sampleState>>,
  item: Record<string, unknown>,
) {
  const slug = slugify(text(item.slug || item.title));
  if (!slug) throw new Error("Add an experiment title.");
  const current = state.experiments.find((experiment) => experiment.slug === slug);
  const next = {
    slug,
    title: text(item.title, "Untitled"),
    summary: text(item.summary),
    category: text(item.category, "Experiment"),
    format: text(item.format, "Mini case study"),
    coverSrc: text(item.coverSrc),
    body: text(item.body),
    order: Number(item.order || current?.order || state.experiments.length + 1),
    status: text(item.status, "draft") as "draft" | "published" | "archived",
  };
  state.experiments = [...state.experiments.filter((experiment) => experiment.slug !== slug), next];
  if (supabaseConfig()) {
    await upsert("experiments?on_conflict=slug", {
      slug: next.slug,
      title: next.title,
      summary: next.summary,
      category: next.category,
      format: next.format,
      cover_path: next.coverSrc || null,
      body: next.body,
      sort_order: next.order,
      status: next.status,
      updated_at: new Date().toISOString(),
    });
  }
  return { ok: true, item: next };
}

async function savePost(state: Awaited<ReturnType<typeof sampleState>>, item: Record<string, unknown>) {
  const slug = slugify(text(item.slug || item.title));
  if (!slug) throw new Error("Add a post title.");
  const current = state.posts.find((post) => post.slug === slug);
  const status = text(item.status, current?.status || "draft") as "draft" | "published" | "archived";
  const next = {
    slug,
    title: text(item.title, "Untitled"),
    excerpt: text(item.excerpt),
    body: text(item.body),
    category: text(item.category, "Writing"),
    coverSrc: text(item.coverSrc),
    order: Number(item.order || current?.order || state.posts.length + 1),
    status,
    tags: [] as string[],
    date: status === "published" ? new Date().toISOString() : current?.date,
  };
  state.posts = [...state.posts.filter((post) => post.slug !== slug), next];
  if (supabaseConfig()) {
    await upsert("posts?on_conflict=slug", {
      slug: next.slug,
      title: next.title,
      excerpt: next.excerpt,
      body: next.body,
      category: next.category,
      cover_path: next.coverSrc || null,
      sort_order: next.order,
      status: next.status,
      published_at: next.status === "published" ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    });
  }
  return { ok: true, item: next };
}

async function saveComment(state: Awaited<ReturnType<typeof sampleState>>, item: Record<string, unknown>) {
  const id = text(item.id);
  const status = text(item.status, "read") as "new" | "read" | "resolved" | "archived";
  state.comments = state.comments.map((comment) => (comment.id === id ? { ...comment, status } : comment));
  if (supabaseConfig()) {
    await write(`comments?id=eq.${encodeURIComponent(id)}`, "PATCH", { status });
  }
  return { ok: true };
}

async function saveEnquiry(state: Awaited<ReturnType<typeof sampleState>>, item: Record<string, unknown>) {
  const id = text(item.id);
  const status = text(item.status, "read") as "unread" | "read" | "replied" | "archived";
  state.enquiries = state.enquiries.map((enquiry) =>
    enquiry.id === id ? { ...enquiry, status } : enquiry,
  );
  if (supabaseConfig()) {
    await write(`enquiries?id=eq.${encodeURIComponent(id)}`, "PATCH", { status });
  }
  return { ok: true };
}

async function saveSocial(state: Awaited<ReturnType<typeof sampleState>>, item: Record<string, unknown>) {
  const platform = text(item.platform);
  const next = {
    url: text(item.url),
    latestPostUrl: text(item.latestPostUrl),
    enabled: Boolean(item.enabled),
  };
  state.socials = state.socials.map((social) =>
    social.platform === platform ? { ...social, ...next } : social,
  );
  if (supabaseConfig()) {
    await upsert("social_links?on_conflict=platform", {
      platform,
      label: state.socials.find((social) => social.platform === platform)?.label || platform,
      url: next.url || null,
      latest_post_url: next.latestPostUrl || null,
      enabled: next.enabled && Boolean(next.url),
    });
  }
  return { ok: true };
}

async function saveSettings(state: Awaited<ReturnType<typeof sampleState>>, item: Record<string, unknown>) {
  state.settings.email = text(item.email, state.settings.email);
  state.settings.aboutPhoto = text(item.aboutPhoto);
  if (supabaseConfig()) {
    await upsert("site_settings?on_conflict=id", {
      id: "default",
      copy: { email: state.settings.email, aboutPhoto: state.settings.aboutPhoto },
    });
  }
  return { ok: true, item: state.settings };
}

async function saveExperience(
  state: Awaited<ReturnType<typeof sampleState>>,
  item: Record<string, unknown>,
) {
  const id = text(item.id) || crypto.randomUUID();
  const next = {
    id,
    organization: text(item.organization),
    role: text(item.role),
    tenure: text(item.tenure),
    description: text(item.description),
    order: Number(item.order || state.experiences.length + 1),
  };
  state.experiences = [...state.experiences.filter((entry) => entry.id !== id), next];
  if (supabaseConfig()) {
    await upsert("experiences?on_conflict=id", {
      id,
      organization: next.organization,
      role: next.role,
      start_label: next.tenure,
      description: next.description,
      sort_order: next.order,
    });
  }
  return { ok: true, item: next };
}

async function saveScrollCard(
  state: Awaited<ReturnType<typeof sampleState>>,
  item: Record<string, unknown>,
) {
  const id = text(item.id);
  const current = state.scrollCards.find((card) => card.id === id);
  if (!current) throw new Error("Unknown card");
  const next = {
    ...current,
    word: text(item.word, current.word),
    caption: text(item.caption),
    imageSrc: text(item.imageSrc, current.imageSrc),
    imageAlt: text(item.imageAlt, current.imageAlt),
  };
  state.scrollCards = state.scrollCards.map((card) => (card.id === id ? next : card));
  if (supabaseConfig()) {
    await write(`scroll_cards?id=eq.${encodeURIComponent(id)}`, "PATCH", {
      word: next.word,
      caption: next.caption,
      image_path: next.imageSrc,
      image_alt: next.imageAlt,
      updated_at: new Date().toISOString(),
    });
  }
  return { ok: true, item: next };
}

async function reorder(state: Awaited<ReturnType<typeof sampleState>>, item: Record<string, unknown>) {
  const collection = text(item.collection);
  const ids = Array.isArray(item.ids) ? item.ids.map(String) : [];
  if (collection === "projects") {
    state.projects = ids
      .map((id, index) => {
        const project = state.projects.find((entry) => entry.slug === id);
        return project ? { ...project, order: index + 1 } : null;
      })
      .filter((project): project is NonNullable<typeof project> => Boolean(project));
    if (supabaseConfig()) {
      await Promise.all(
        ids.map((id, index) =>
          write(`projects?slug=eq.${encodeURIComponent(id)}`, "PATCH", { sort_order: index + 1 }),
        ),
      );
    }
  }
  if (collection === "posts") {
    state.posts = ids
      .map((id, index) => {
        const post = state.posts.find((entry) => entry.slug === id);
        return post ? { ...post, order: index + 1 } : null;
      })
      .filter((post): post is NonNullable<typeof post> => Boolean(post));
    if (supabaseConfig()) {
      await Promise.all(
        ids.map((id, index) =>
          write(`posts?slug=eq.${encodeURIComponent(id)}`, "PATCH", { sort_order: index + 1 }),
        ),
      );
    }
  }
  if (collection === "experiments") {
    state.experiments = ids
      .map((id, index) => {
        const experiment = state.experiments.find((entry) => entry.slug === id);
        return experiment ? { ...experiment, order: index + 1 } : null;
      })
      .filter((experiment): experiment is NonNullable<typeof experiment> => Boolean(experiment));
    if (supabaseConfig()) {
      await Promise.all(
        ids.map((id, index) =>
          write(`experiments?slug=eq.${encodeURIComponent(id)}`, "PATCH", { sort_order: index + 1 }),
        ),
      );
    }
  }
  if (collection === "scrollCards") {
    state.scrollCards = ids
      .map((id, index) => {
        const card = state.scrollCards.find((entry) => entry.id === id);
        return card ? { ...card, order: index + 1 } : null;
      })
      .filter((card): card is NonNullable<typeof card> => Boolean(card));
    if (supabaseConfig()) {
      await Promise.all(
        ids.map((id, index) =>
          write(`scroll_cards?id=eq.${encodeURIComponent(id)}`, "PATCH", { sort_order: index + 1 }),
        ),
      );
    }
  }
  if (collection === "experiences") {
    state.experiences = ids
      .map((id, index) => {
        const experience = state.experiences.find((entry) => entry.id === id);
        return experience ? { ...experience, order: index + 1 } : null;
      })
      .filter((experience): experience is NonNullable<typeof experience> => Boolean(experience));
    if (supabaseConfig()) {
      await Promise.all(
        ids.map((id, index) =>
          write(`experiences?id=eq.${encodeURIComponent(id)}`, "PATCH", { sort_order: index + 1 }),
        ),
      );
    }
  }
  return { ok: true };
}

async function remove(state: Awaited<ReturnType<typeof sampleState>>, item: Record<string, unknown>) {
  const collection = text(item.collection);
  const id = text(item.id);
  if (collection === "projects") {
    state.projects = state.projects.filter((project) => project.slug !== id);
    if (supabaseConfig()) await write(`projects?slug=eq.${encodeURIComponent(id)}`, "DELETE");
  }
  if (collection === "posts") {
    state.posts = state.posts.filter((post) => post.slug !== id);
    if (supabaseConfig()) await write(`posts?slug=eq.${encodeURIComponent(id)}`, "DELETE");
  }
  if (collection === "experiments") {
    state.experiments = state.experiments.filter((experiment) => experiment.slug !== id);
    if (supabaseConfig()) await write(`experiments?slug=eq.${encodeURIComponent(id)}`, "DELETE");
  }
  if (collection === "comments") {
    state.comments = state.comments.filter((comment) => comment.id !== id);
    if (supabaseConfig()) await write(`comments?id=eq.${encodeURIComponent(id)}`, "DELETE");
  }
  if (collection === "enquiries") {
    state.enquiries = state.enquiries.filter((enquiry) => enquiry.id !== id);
    if (supabaseConfig()) await write(`enquiries?id=eq.${encodeURIComponent(id)}`, "DELETE");
  }
  return { ok: true };
}

async function readScrollCards(
  fallback: Array<{
    id: string;
    word: string;
    caption: string;
    imageSrc: string;
    imageAlt: string;
    order: number;
  }>,
) {
  if (!supabaseConfig()) return fallback;
  try {
    const rows = await portfolioRest<
      Array<{
        id: string;
        word: string;
        caption: string;
        image_path: string | null;
        image_alt: string;
        sort_order: number;
      }>
    >("scroll_cards?order=sort_order.asc");
    if (rows.length === 0) return fallback;
    return rows.map((row) => ({
      id: row.id,
      word: row.word,
      caption: row.caption,
      imageSrc: row.image_path ?? "",
      imageAlt: row.image_alt,
      order: row.sort_order,
    }));
  } catch {
    return fallback;
  }
}

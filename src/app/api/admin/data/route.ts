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

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const state = await sampleState();
  if (!supabaseConfig()) {
    return NextResponse.json({ source: "sample", ...state });
  }
  try {
    const [projects, experiments, posts, comments, enquiries, socials, settingsRows] =
      await Promise.all([
        portfolioRest<unknown[]>("projects?order=sort_order.asc"),
        portfolioRest<unknown[]>("experiments?order=sort_order.asc"),
        portfolioRest<unknown[]>("posts?order=updated_at.desc"),
        portfolioRest<unknown[]>("comments?order=created_at.desc"),
        portfolioRest<unknown[]>("enquiries?order=created_at.desc"),
        portfolioRest<
          Array<{
            platform: string;
            label: string;
            url: string | null;
            latest_post_url: string | null;
            enabled: boolean;
          }>
        >("social_links?platform=in.(behance,instagram,x)&order=platform.asc"),
        portfolioRest<Array<{ copy: { email?: string } | null }>>(
          "site_settings?id=eq.default&select=copy",
        ),
      ]);
    return NextResponse.json({
      source: "supabase",
      projects,
      experiments,
      posts,
      comments,
      enquiries,
      experiences: state.experiences,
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
      },
      scrollCards: await readScrollCards(state.scrollCards),
    });
  } catch {
    return NextResponse.json({ source: "sample", ...state });
  }
}

export async function POST(request: Request) {
  const denied = await guard();
  if (denied) return denied;
  const body = (await request.json()) as {
    kind?: string;
    item?: Record<string, unknown>;
  };
  const state = await sampleState();
  if (body.kind === "project" && body.item) {
    const slug = String(body.item.slug || "");
    const current = state.projects.find((project) => project.slug === slug);
    const next = {
      ...current,
      slug,
      title: String(body.item.title || current?.title || "Untitled"),
      summary: String(body.item.summary || ""),
      category: String(body.item.category || ""),
      featured:
        ["yes", "true", "1"].includes(String(body.item.featured).toLowerCase()) ||
        body.item.featured === true,
      order: Number(body.item.order || current?.order || state.projects.length + 1),
      status: (body.item.status as "draft" | "published" | "archived") || current?.status || "draft",
      behanceUrl: String(body.item.behanceUrl || "") || undefined,
      behanceEmbedUrl: String(body.item.behanceEmbedUrl || current?.behanceEmbedUrl || "") || undefined,
      coverSrc: String(body.item.coverSrc || current?.coverSrc || "") || undefined,
      overview: String(body.item.overview || "") || undefined,
    };
    state.projects = [...state.projects.filter((project) => project.slug !== slug), next];
    return NextResponse.json({ ok: true, item: next });
  }
  if (body.kind === "experiment" && body.item) {
    const slug = String(body.item.slug || "");
    const next = {
      slug,
      title: String(body.item.title || "Untitled"),
      summary: String(body.item.summary || ""),
      category: String(body.item.category || "Experiment"),
      status: (body.item.status as "draft" | "published" | "archived") || "draft",
    };
    state.experiments = [
      ...state.experiments.filter((experiment) => experiment.slug !== slug),
      next,
    ];
    return NextResponse.json({ ok: true, item: next });
  }
  if (body.kind === "post" && body.item) {
    const slug = String(body.item.slug || "");
    const next = {
      slug,
      title: String(body.item.title || "Untitled"),
      excerpt: String(body.item.excerpt || ""),
      status: (body.item.status as "draft" | "published" | "archived") || "draft",
      body: String(body.item.body || ""),
      tags: String(body.item.tags || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };
    state.posts = [...state.posts.filter((post) => post.slug !== slug), next];
    return NextResponse.json({ ok: true, item: next });
  }
  if (body.kind === "comment" && body.item) {
    const id = String(body.item.id || "");
    state.comments = state.comments.map((comment) =>
      comment.id === id
        ? { ...comment, status: body.item?.status as "new" | "resolved" | "archived" }
        : comment,
    );
    return NextResponse.json({ ok: true });
  }
  if (body.kind === "enquiry" && body.item) {
    const id = String(body.item.id || "");
    state.enquiries = state.enquiries.map((enquiry) =>
      enquiry.id === id
        ? {
            ...enquiry,
            status: body.item?.status as "unread" | "read" | "replied" | "archived",
          }
        : enquiry,
    );
    return NextResponse.json({ ok: true });
  }
  if (body.kind === "social" && body.item) {
    const platform = String(body.item.platform || "");
    const next = {
      url: String(body.item?.url || ""),
      latestPostUrl: String(body.item?.latestPostUrl || ""),
      enabled: Boolean(body.item?.enabled),
    };
    state.socials = state.socials.map((social) =>
      social.platform === platform ? { ...social, ...next } : social,
    );
    if (supabaseConfig()) {
      try {
        await portfolioRest("social_links?on_conflict=platform", {
          method: "POST",
          profile: "write",
          headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
          body: JSON.stringify({
            platform,
            label: state.socials.find((social) => social.platform === platform)?.label || platform,
            url: next.url || null,
            latest_post_url: next.latestPostUrl || null,
            enabled: next.enabled && Boolean(next.url),
          }),
        });
      } catch {
        return NextResponse.json({ error: "Could not save social link" }, { status: 502 });
      }
    }
    return NextResponse.json({ ok: true });
  }
  if (body.kind === "settings" && body.item) {
    const email = String(body.item.email || "").trim();
    state.settings.email = email;
    if (supabaseConfig()) {
      try {
        await portfolioRest("site_settings?on_conflict=id", {
          method: "POST",
          profile: "write",
          headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
          body: JSON.stringify({
            id: "default",
            copy: { email },
          }),
        });
      } catch {
        return NextResponse.json({ error: "Could not save settings" }, { status: 502 });
      }
    }
    return NextResponse.json({ ok: true, item: state.settings });
  }
  if (body.kind === "experience" && body.item) {
    const id = String(body.item.id || crypto.randomUUID());
    const next = {
      id,
      organization: String(body.item.organization || ""),
      role: String(body.item.role || ""),
      tenure: String(body.item.tenure || ""),
      description: String(body.item.description || ""),
      order: Number(body.item.order || state.experiences.length + 1),
    };
    state.experiences = [...state.experiences.filter((item) => item.id !== id), next];
    return NextResponse.json({ ok: true, item: next });
  }
  if (body.kind === "scrollCard" && body.item) {
    const id = String(body.item.id || "");
    const current = state.scrollCards.find((card) => card.id === id);
    if (!current) return NextResponse.json({ error: "Unknown card" }, { status: 404 });
    const next = {
      ...current,
      word: String(body.item.word || current.word),
      caption: String(body.item.caption || ""),
      imageSrc: String(body.item.imageSrc || current.imageSrc),
      imageAlt: String(body.item.imageAlt || current.imageAlt),
    };
    state.scrollCards = state.scrollCards.map((card) => (card.id === id ? next : card));
    if (supabaseConfig()) {
      try {
        await portfolioRest(`scroll_cards?id=eq.${encodeURIComponent(id)}`, {
          method: "PATCH",
          profile: "write",
          headers: { Prefer: "return=minimal" },
          body: JSON.stringify({
            word: next.word,
            caption: next.caption,
            image_path: next.imageSrc,
            image_alt: next.imageAlt,
            updated_at: new Date().toISOString(),
          }),
        });
      } catch {
        return NextResponse.json(
          { error: "Could not save the scroll card. Apply the scroll_cards migration first." },
          { status: 502 },
        );
      }
    }
    return NextResponse.json({ ok: true, item: next });
  }
  return NextResponse.json({ error: "Unknown item" }, { status: 400 });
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

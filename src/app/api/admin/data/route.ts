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
    const [projects, experiments, posts, comments, enquiries] = await Promise.all([
      portfolioRest<unknown[]>("projects?order=sort_order.asc"),
      portfolioRest<unknown[]>("experiments?order=sort_order.asc"),
      portfolioRest<unknown[]>("posts?order=updated_at.desc"),
      portfolioRest<unknown[]>("comments?order=created_at.desc"),
      portfolioRest<unknown[]>("enquiries?order=created_at.desc"),
    ]);
    return NextResponse.json({
      source: "supabase",
      projects,
      experiments,
      posts,
      comments,
      enquiries,
      experiences: state.experiences,
      socials: state.socials,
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
    state.socials = state.socials.map((social) =>
      social.platform === platform
        ? {
            ...social,
            url: String(body.item?.url || ""),
            latestPostUrl: String(body.item?.latestPostUrl || ""),
            enabled: Boolean(body.item?.enabled),
          }
        : social,
    );
    return NextResponse.json({ ok: true });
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
  return NextResponse.json({ error: "Unknown item" }, { status: 400 });
}

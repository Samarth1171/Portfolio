import { NextResponse } from "next/server";
import { hasAdminSession } from "@/lib/admin/auth";
import { sampleState } from "@/lib/admin/sample";
import { readBehanceFeed, slugFromBehance } from "@/lib/behance/feed";
import { portfolioRest, supabaseConfig } from "@/lib/supabase/server";

export async function POST() {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await readBehanceFeed();
    const state = await sampleState();
    const existingIds = new Set(
      state.projects.map((project) => project.behanceId).filter(Boolean),
    );
    const existingSlugs = new Set(state.projects.map((project) => project.slug));
    let added = 0;

    if (supabaseConfig()) {
      try {
        const rows = await portfolioRest<Array<{ slug: string; behance_id: string | null }>>(
          "projects?select=slug,behance_id",
        );
        rows.forEach((row) => {
          existingSlugs.add(row.slug);
          if (row.behance_id) existingIds.add(row.behance_id);
        });
      } catch {
        // Fall through to sample storage if the schema is not applied yet.
      }
    }

    for (const item of items) {
      if (existingIds.has(item.id)) continue;
      let slug = slugFromBehance(item);
      if (existingSlugs.has(slug)) slug = `${slug}-${item.id}`;
      const project = {
        slug,
        title: item.title,
        summary: item.summary,
        category: "",
        featured: false,
        order: state.projects.length + added + 1,
        status: "draft" as const,
        behanceId: item.id,
        behanceUrl: item.galleryUrl,
        behanceEmbedUrl: item.embedUrl,
        coverUrl: item.coverUrl,
        coverSrc: item.coverUrl,
        publishedAt: item.publishedAt,
      };

      if (supabaseConfig()) {
        try {
          await portfolioRest("projects", {
            method: "POST",
            profile: "write",
            headers: { Prefer: "return=minimal" },
            body: JSON.stringify({
              slug: project.slug,
              title: project.title,
              summary: project.summary,
              category: "",
              featured: false,
              sort_order: project.order,
              status: "draft",
              behance_url: project.behanceUrl,
              behance_embed_url: project.behanceEmbedUrl,
              behance_id: project.behanceId,
              cover_path: project.coverSrc,
              cover_url: project.coverUrl,
              published_at: project.publishedAt,
            }),
          });
        } catch {
          state.projects = [...state.projects, project];
        }
      } else {
        state.projects = [...state.projects, project];
      }

      existingIds.add(item.id);
      existingSlugs.add(slug);
      added += 1;
    }

    return NextResponse.json({ ok: true, added });
  } catch {
    return NextResponse.json(
      { error: "Could not read the Behance feed. Try again in a moment." },
      { status: 502 },
    );
  }
}

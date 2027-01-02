import type { CommentInput, StoredComment } from "./schema";

export type CommentStore = {
  save(comment: CommentInput): Promise<StoredComment>;
  source: "sample" | "supabase";
};

function supabaseConfig() {
  const url = process.env.SUPABASE_URL || "https://avjgiydszjpwgxjtulgb.supabase.co";
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) return null;
  return { url: url.replace(/\/$/, ""), secret };
}

const devStore: CommentStore = {
  source: "sample",
  async save(comment) {
    const stored: StoredComment = {
      ...comment,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const { sampleState } = await import("@/lib/admin/sample");
    const state = await sampleState();
    state.comments.unshift({
      id: stored.id,
      page: stored.page,
      sectionId: stored.sectionId,
      text: stored.text,
      name: stored.name,
      status: "new",
      createdAt: stored.createdAt,
    });
    return stored;
  },
};

const supabaseStore: CommentStore = {
  source: "supabase",
  async save(comment) {
    const config = supabaseConfig();
    if (!config) return devStore.save(comment);

    const response = await fetch(`${config.url}/rest/v1/comments`, {
      method: "POST",
      headers: {
        apikey: config.secret,
        Authorization: `Bearer ${config.secret}`,
        "Content-Type": "application/json",
        "Content-Profile": "portfolio",
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        page_path: comment.page,
        section_id: comment.sectionId,
        anchor_x: comment.x,
        anchor_y: comment.y,
        anchor_w: comment.width ?? null,
        anchor_h: comment.height ?? null,
        body: comment.text,
        display_name: comment.name || null,
        email: comment.email || null,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`Comment storage failed (${response.status}): ${detail.slice(0, 240)}`);
    }

    const rows = (await response.json()) as Array<{ id: string; created_at: string }>;
    const row = rows[0];
    return {
      ...comment,
      id: row?.id ?? crypto.randomUUID(),
      createdAt: row?.created_at ?? new Date().toISOString(),
    };
  },
};

export function getCommentStore(): CommentStore {
  return supabaseConfig() ? supabaseStore : devStore;
}

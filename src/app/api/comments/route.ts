import { NextResponse } from "next/server";
import { allowSubmission } from "@/lib/comments/rate-limit";
import { commentInputSchema } from "@/lib/comments/schema";
import { getCommentStore } from "@/lib/comments/storage";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (!allowSubmission(`comment:${ip}`)) {
    return NextResponse.json({ error: "rate_limit" }, { status: 429 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const parsed = commentInputSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  try {
    const store = getCommentStore();
    const stored = await store.save(parsed.data);
    return NextResponse.json({ ok: true, id: stored.id, storage: store.source });
  } catch (error) {
    const message = error instanceof Error ? error.message : "storage";
    return NextResponse.json({ error: "storage", message }, { status: 502 });
  }
}

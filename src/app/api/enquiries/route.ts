import { NextResponse } from "next/server";
import { allowSubmission } from "@/lib/comments/rate-limit";
import { enquiryInputSchema } from "@/lib/enquiries/schema";
import { saveEnquiry } from "@/lib/enquiries/storage";

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (!allowSubmission(`enquiry:${ip}`)) {
    return NextResponse.json({ error: "rate_limit" }, { status: 429 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const parsed = enquiryInputSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (parsed.data.website) return NextResponse.json({ ok: true });

  try {
    const stored = await saveEnquiry(parsed.data);
    return NextResponse.json({ ok: true, id: stored.id });
  } catch {
    return NextResponse.json({ error: "storage" }, { status: 502 });
  }
}

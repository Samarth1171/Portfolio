import { NextResponse } from "next/server";
import {
  adminConfigured,
  clearLoginFailures,
  createSessionValue,
  loginAllowed,
  recordLoginFailure,
  sessionCookie,
  slugMatches,
  verifyPassword,
} from "@/lib/admin/auth";

export async function POST(request: Request) {
  if (!adminConfigured()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!loginAllowed(ip)) {
    return NextResponse.json({ error: "Too many tries. Wait 15 minutes." }, { status: 429 });
  }
  const body = (await request.json()) as { slug?: string; password?: string };
  if (!body.slug || !slugMatches(body.slug) || !body.password || !verifyPassword(body.password)) {
    recordLoginFailure(ip);
    return NextResponse.json({ error: "That password did not match." }, { status: 401 });
  }
  clearLoginFailures(ip);
  const response = NextResponse.json({ ok: true });
  const cookie = sessionCookie(createSessionValue());
  response.cookies.set(cookie);
  return response;
}

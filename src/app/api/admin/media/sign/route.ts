import { NextResponse } from "next/server";
import { hasAdminSession } from "@/lib/admin/auth";
import { supabaseConfig } from "@/lib/supabase/server";

export async function POST(request: Request) {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const config = supabaseConfig();
  if (!config && !process.env.CURSOR_APP_ID) {
    const body = (await request.json()) as { filename?: string; contentType?: string };
    const safe = (body.filename || "photo.webp").replace(/[^a-zA-Z0-9._-]/g, "-");
    const path = `uploads/${Date.now()}-${safe}`;
    return NextResponse.json({
      path,
      uploadUrl: `/api/admin/media/local?path=${encodeURIComponent(path)}`,
      publicPath: `/api/media?path=${encodeURIComponent(path)}`,
      contentType: body.contentType || "image/webp",
      local: true,
    });
  }
  if (!config) {
    return NextResponse.json(
      { error: "Photo storage needs SUPABASE_SECRET_KEY and the portfolio-media bucket." },
      { status: 503 },
    );
  }

  const body = (await request.json()) as { filename?: string; contentType?: string };
  const safe = (body.filename || "photo.webp").replace(/[^a-zA-Z0-9._-]/g, "-");
  const path = `uploads/${Date.now()}-${safe}`;
  const response = await fetch(
    `${config.url}/storage/v1/object/upload/sign/portfolio-media/${path}`,
    {
      method: "POST",
      headers: {
        apikey: config.secret,
        Authorization: `Bearer ${config.secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    },
  );
  if (!response.ok) {
    return NextResponse.json({ error: "Could not create an upload link." }, { status: 502 });
  }
  const payload = (await response.json()) as { url?: string; token?: string };
  const signedPath = payload.url?.startsWith("http")
    ? payload.url
    : `${config.url}/storage/v1${payload.url ?? ""}`;
  return NextResponse.json({
    path,
    uploadUrl: signedPath,
    token: payload.token,
    publicPath: `/api/media?path=${encodeURIComponent(path)}`,
    contentType: body.contentType || "image/webp",
  });
}

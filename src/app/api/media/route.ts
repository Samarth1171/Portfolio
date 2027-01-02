import { NextResponse } from "next/server";
import { supabaseConfig } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") || "";
  if (!path || path.includes("..") || path.startsWith("/")) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }
  const config = supabaseConfig();
  if (!config) return NextResponse.json({ error: "Storage is not configured" }, { status: 503 });

  const response = await fetch(
    `${config.url}/storage/v1/object/portfolio-media/${path}`,
    {
      headers: {
        apikey: config.secret,
        Authorization: `Bearer ${config.secret}`,
      },
      cache: "no-store",
    },
  );
  if (!response.ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const bytes = await response.arrayBuffer();
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": response.headers.get("content-type") || "image/webp",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { supabaseConfig } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const pathName = new URL(request.url).searchParams.get("path") || "";
  if (!pathName || pathName.includes("..") || pathName.startsWith("/")) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }
  const config = supabaseConfig();
  if (!config) {
    try {
      const bytes = await readFile(path.join(process.cwd(), ".data", "media", pathName));
      return new NextResponse(bytes, {
        headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=3600" },
      });
    } catch {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
  }

  const response = await fetch(
    `${config.url}/storage/v1/object/portfolio-media/${pathName}`,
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

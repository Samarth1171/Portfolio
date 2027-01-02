import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { hasAdminSession } from "@/lib/admin/auth";

const root = path.join(process.cwd(), ".data", "media");

export async function PUT(request: Request) {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (process.env.CURSOR_APP_ID) {
    return NextResponse.json({ error: "Uploads use Supabase storage." }, { status: 503 });
  }
  const objectPath = new URL(request.url).searchParams.get("path") || "";
  if (!objectPath || objectPath.includes("..") || objectPath.startsWith("/")) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }
  const bytes = Buffer.from(await request.arrayBuffer());
  const file = path.join(root, objectPath);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, bytes);
  return NextResponse.json({ ok: true });
}

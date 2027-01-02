import { NextResponse } from "next/server";
import { hasAdminSession } from "@/lib/admin/auth";
import { portfolioRest, supabaseConfig } from "@/lib/supabase/server";

export async function GET() {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const config = supabaseConfig();
  if (!config) {
    return NextResponse.json({
      source: "Sample",
      reads: ["SUPABASE_URL", "SUPABASE_SECRET_KEY"],
      urlConfigured: Boolean(process.env.SUPABASE_URL),
      secretConfigured: false,
    });
  }

  try {
    await portfolioRest<unknown[]>("projects?select=slug&limit=1");
    return NextResponse.json({
      source: "Supabase",
      project: "avjgiydszjpwgxjtulgb",
      schema: "portfolio",
      url: config.url,
      reads: ["SUPABASE_URL", "SUPABASE_SECRET_KEY"],
      urlConfigured: Boolean(process.env.SUPABASE_URL),
      secretConfigured: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        source: "Sample",
        project: "avjgiydszjpwgxjtulgb",
        schema: "portfolio",
        error: error instanceof Error ? error.message : "Supabase request failed",
        secretConfigured: true,
      },
      { status: 502 },
    );
  }
}

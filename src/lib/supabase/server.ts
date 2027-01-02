export const SUPABASE_PROJECT_URL = "https://avjgiydszjpwgxjtulgb.supabase.co";

export function supabaseConfig() {
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret) return null;
  const url = (process.env.SUPABASE_URL || SUPABASE_PROJECT_URL).replace(/\/$/, "");
  return { url, secret };
}

export async function portfolioRest<T>(
  path: string,
  init: RequestInit & { profile?: "read" | "write" } = {},
): Promise<T> {
  const config = supabaseConfig();
  if (!config) throw new Error("Supabase is not configured");
  const headers = new Headers(init.headers);
  headers.set("apikey", config.secret);
  headers.set("Authorization", `Bearer ${config.secret}`);
  headers.set("Content-Type", "application/json");
  if (init.profile === "write") headers.set("Content-Profile", "portfolio");
  else headers.set("Accept-Profile", "portfolio");
  const response = await fetch(`${config.url}/rest/v1/${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
  if (!response.ok) {
    const detail = (await response.text()).replace(/\s+/g, " ").slice(0, 180);
    throw new Error(`Supabase request failed (${response.status})${detail ? `: ${detail}` : ""}`);
  }
  if (response.status === 204) return undefined as T;
  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

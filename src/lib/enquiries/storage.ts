import type { EnquiryInput } from "./schema";

function supabaseConfig() {
  const url = process.env.SUPABASE_URL || "https://avjgiydszjpwgxjtulgb.supabase.co";
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) return null;
  return { url: url.replace(/\/$/, ""), secret };
}

export async function saveEnquiry(enquiry: EnquiryInput) {
  const config = supabaseConfig();
  if (!config) {
    const id = crypto.randomUUID();
    const { sampleState } = await import("@/lib/admin/sample");
    const state = await sampleState();
    state.enquiries.unshift({
      id,
      name: enquiry.name,
      email: enquiry.email,
      topic: enquiry.topic,
      message: enquiry.message,
      status: "unread",
      createdAt: new Date().toISOString(),
    });
    return { id };
  }

  const response = await fetch(`${config.url}/rest/v1/enquiries`, {
    method: "POST",
    headers: {
      apikey: config.secret,
      Authorization: `Bearer ${config.secret}`,
      "Content-Type": "application/json",
      "Content-Profile": "portfolio",
      Prefer: "return=representation",
    },
    body: JSON.stringify({
      name: enquiry.name,
      email: enquiry.email,
      topic: enquiry.topic,
      message: enquiry.message,
    }),
  });

  if (!response.ok) throw new Error("Enquiry storage failed");
  const rows = (await response.json()) as Array<{ id: string }>;
  return { id: rows[0]?.id ?? crypto.randomUUID() };
}

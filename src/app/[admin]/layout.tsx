import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { slugMatches } from "@/lib/admin/auth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Dashboard",
};

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ admin: string }>;
}) {
  const { admin } = await params;
  if (!slugMatches(admin)) notFound();
  return children;
}

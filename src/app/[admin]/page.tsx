import { hasAdminSession } from "@/lib/admin/auth";
import { DashboardApp } from "@/components/admin/DashboardApp";
import { LoginForm } from "@/components/admin/LoginForm";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ admin: string }>;
}) {
  const { admin } = await params;
  if (!(await hasAdminSession())) return <LoginForm slug={admin} />;
  return <DashboardApp slug={admin} />;
}

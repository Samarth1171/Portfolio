import { Suspense } from "react";
import { hasAdminSession } from "@/lib/admin/auth";
import { DashboardApp } from "@/components/admin/DashboardApp";
import { LoginForm } from "@/components/admin/LoginForm";
import { DashboardSkeleton } from "@/components/ui/Skeleton";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ admin: string }>;
}) {
  const { admin } = await params;
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <AdminPageContent admin={admin} />
    </Suspense>
  );
}

async function AdminPageContent({ admin }: { admin: string }) {
  if (!(await hasAdminSession())) return <LoginForm slug={admin} />;
  return <DashboardApp slug={admin} />;
}

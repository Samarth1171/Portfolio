import { Suspense } from "react";
import { WorksLibrary } from "@/components/works/WorksLibrary";
import { WorksSkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";

export const metadata = { title: "Works" };

export default function WorksPage() {
  return (
    <Suspense fallback={<WorksSkeleton />}>
      <WorksPageContent />
    </Suspense>
  );
}

async function WorksPageContent() {
  const projects = await content.listProjects();
  return <WorksLibrary projects={projects} />;
}

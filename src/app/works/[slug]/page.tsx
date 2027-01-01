import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/works/CaseStudyView";
import { CaseStudySkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await content.getProject(slug);
  return { title: project?.title ?? "Project" };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <WorkDetailContent slug={slug} />
    </Suspense>
  );
}

async function WorkDetailContent({ slug }: { slug: string }) {
  const project = await content.getProject(slug);
  if (!project) notFound();
  return <CaseStudyView project={project} />;
}

import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/works/CaseStudyView";
import { CaseStudySkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";
import { hasAdminSession } from "@/lib/admin/auth";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await content.getProject(slug);
  const cover = project?.coverSrc;
  return {
    title: project?.title ?? "Project",
    description: project?.summary,
    openGraph: cover
      ? {
          title: project?.title,
          description: project?.summary,
          images: [{ url: cover, width: 1920, height: 1080, alt: `${project?.title} cover` }],
        }
      : undefined,
  };
}

export default async function WorkDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const { preview } = await searchParams;
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <WorkDetailContent slug={slug} preview={preview === "1"} />
    </Suspense>
  );
}

async function WorkDetailContent({ slug, preview }: { slug: string; preview: boolean }) {
  const adminPreview = preview && (await hasAdminSession());
  const project = adminPreview
    ? ((await content.getProjectDraft?.(slug)) ?? (await content.getProject(slug)))
    : await content.getProject(slug);
  if (!project) notFound();
  const graphic = await content.getProject("missout-graphic-design");
  const relatedHref =
    project.slug === "missout" && graphic ? "/works/missout-graphic-design" : undefined;
  return <CaseStudyView project={project} relatedHref={relatedHref} preview={adminPreview} />;
}

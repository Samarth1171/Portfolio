import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ExperimentView } from "@/components/playground/ExperimentView";
import { ExperimentSkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = await content.getExperiment(slug);
  return { title: experiment?.title ?? "Experiment" };
}

export default async function ExperimentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense fallback={<ExperimentSkeleton />}>
      <ExperimentDetailContent slug={slug} />
    </Suspense>
  );
}

async function ExperimentDetailContent({ slug }: { slug: string }) {
  const [experiment, experiments] = await Promise.all([
    content.getExperiment(slug),
    content.listExperiments(),
  ]);
  if (!experiment) notFound();
  return <ExperimentView experiment={experiment} experiments={experiments} />;
}

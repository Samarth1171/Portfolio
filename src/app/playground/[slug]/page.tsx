import { notFound } from "next/navigation";
import { StubPage } from "@/components/stub/StubPage";
import { content } from "@/lib/content";

export default async function ExperimentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = await content.getExperiment(slug);
  if (!experiment) notFound();
  return <StubPage title={experiment.title} description={experiment.summary} />;
}

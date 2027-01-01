import { notFound } from "next/navigation";
import { StubPage } from "@/components/stub/StubPage";
import { content } from "@/lib/content";

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await content.getProject(slug);
  if (!project) notFound();
  return <StubPage title={project.title} description={project.summary} />;
}

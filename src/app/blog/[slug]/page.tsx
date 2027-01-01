import { notFound } from "next/navigation";
import { StubPage } from "@/components/stub/StubPage";
import { content } from "@/lib/content";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await content.getPost(slug);
  if (!post) notFound();
  return <StubPage title={post.title} description={post.excerpt} />;
}

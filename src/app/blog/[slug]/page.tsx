import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/blog/ArticleView";
import { ArticleSkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await content.getPost(slug);
  if (!post) return { title: "Writing" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <BlogPostContent slug={slug} />
    </Suspense>
  );
}

async function BlogPostContent({ slug }: { slug: string }) {
  const [post, posts] = await Promise.all([content.getPost(slug), content.listPosts()]);
  if (!post) notFound();
  return <ArticleView post={post} posts={posts} />;
}

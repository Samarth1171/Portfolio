import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/blog/ArticleView";
import { ArticleSkeleton } from "@/components/ui/Skeleton";
import { content } from "@/lib/content";
import { hasAdminSession } from "@/lib/admin/auth";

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
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const { preview } = await searchParams;
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <BlogPostContent slug={slug} preview={preview === "1"} />
    </Suspense>
  );
}

async function BlogPostContent({ slug, preview }: { slug: string; preview: boolean }) {
  const adminPreview = preview && (await hasAdminSession());
  const [post, posts] = await Promise.all([
    adminPreview && content.getPostDraft ? content.getPostDraft(slug) : content.getPost(slug),
    content.listPosts(),
  ]);
  if (!post) notFound();
  return <ArticleView post={post} posts={posts} preview={adminPreview && post.status !== "published"} />;
}

import Link from "next/link";
import { notFound } from "next/navigation";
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
  const post = await content.getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <Link href="/playground" className="text-[14px] text-[var(--color-muted-text)]">
        ← All posts
      </Link>
      <p className="mt-4 text-[13px] text-[var(--color-muted-text)]">Playground / Writing</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-bold">
        {post.title}
      </h1>
      <p className="mt-3 text-[14px] text-[var(--color-muted-text)]">
        Samarth Saluja
        {post.date ? ` · ${post.date}` : ""}
        {post.readingTime ? ` · ${post.readingTime} min read` : ""}
      </p>
      <p className="mt-6 text-[17px] leading-8">{post.excerpt}</p>
      <p className="mt-4 text-[var(--color-muted-text)]">
        [TODO: titles, publication dates, excerpts, tags, covers and body text]
      </p>
      <Link href="/contact" className="mt-8 inline-block text-[14px] font-medium">
        Got a thought on this? Send me a note ↗
      </Link>
    </article>
  );
}

import Link from "next/link";
import { PixelCover, PlaceholderCaption } from "@/components/ui/PixelCover";
import {
  InspectorField,
  PanelHeading,
  PanelRow,
  WorkspaceChrome,
} from "@/components/layout/WorkspaceChrome";
import { sanitizeRichText } from "@/lib/content/sanitize";
import type { Post } from "@/lib/content";

export function ArticleView({
  post,
  posts,
  preview = false,
}: {
  post: Post;
  posts: Post[];
  preview?: boolean;
}) {
  const body = sanitizeRichText(post.body || "");
  return (
    <WorkspaceChrome
      left={
        <div>
          <PanelHeading>Writing</PanelHeading>
          <div className="py-3">
            <PanelRow href="/playground">← All posts</PanelRow>
          </div>
          <div className="flex flex-col gap-1">
            {posts.map((item) => (
              <PanelRow key={item.slug} href={`/blog/${item.slug}`} selected={item.slug === post.slug}>
                {item.title}
              </PanelRow>
            ))}
          </div>
        </div>
      }
      right={
        <div>
          <PanelHeading>Article</PanelHeading>
          <div className="px-5">
            <InspectorField label="Author">Samarth Saluja</InspectorField>
            <InspectorField label="Published">{post.date ?? "Date to be added"}</InspectorField>
            <InspectorField label="Reading time">
              {post.readingTime ? `${post.readingTime} min read` : "Calculated from content"}
            </InspectorField>
          </div>
        </div>
      }
    >
      <article data-comment-section="article" className="px-5 py-8 md:px-16 md:py-8">
        {preview ? (
          <p className="mb-4 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-paper)] px-3 py-2 text-[13px]">
            Draft preview. This page is not public.
          </p>
        ) : null}
        <Link
          href="/playground"
          className="mb-5 inline-flex h-10 items-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] md:hidden"
        >
          ← Writing
        </Link>
        <p className="hidden text-[12px] text-[var(--color-muted-text)] md:block">
          Playground / Writing
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[48px]">
          {post.title}
        </h1>
        <p className="mt-3 text-[14px] text-[var(--color-muted-text)]">
          Samarth Saluja
          {post.date ? ` · ${post.date}` : ""}
          {post.readingTime ? ` · ${post.readingTime} min read` : " · Read time"}
        </p>
        <PixelCover variant="a" className="mt-8 h-[220px] bg-[#d5d8dc] md:h-[350px]">
          {post.coverSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.coverSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <>
              <span className="absolute inset-0 bg-[#cfd3d7]" />
              <PlaceholderCaption>Article cover</PlaceholderCaption>
            </>
          )}
        </PixelCover>
        {post.excerpt ? (
          <p className="mt-8 max-w-2xl text-[18px] leading-7 text-[var(--color-ink)]">{post.excerpt}</p>
        ) : null}
        {body ? (
          <div
            className="article-body mt-6 max-w-2xl text-[16px] leading-7 text-[var(--color-ink)]"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        ) : (
          <p className="mt-3 max-w-2xl text-[16px] leading-7 text-[var(--color-muted-text)]">
            {post.excerpt || "A clean, readable article layout for the posts you’ll add to your Playground."}
          </p>
        )}
        <Link
          href="/playground"
          className="mt-8 inline-flex h-11 items-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium"
        >
          ← All posts
        </Link>
      </article>
    </WorkspaceChrome>
  );
}

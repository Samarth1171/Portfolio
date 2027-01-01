import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icon";
import type { Post, SocialLink } from "@/lib/content";
import { siteCopy } from "@/lib/copy";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function BlogPanel({
  posts,
  socials,
  hideTitle = false,
}: {
  posts: Post[];
  socials: SocialLink[];
  hideTitle?: boolean;
}) {
  return (
    <aside className="flex h-full flex-col bg-[var(--color-surface)]">
      <div className={`flex items-center justify-between px-[18px] py-5 ${hideTitle ? "hidden" : ""}`}>
        <h2 className="text-[16px] font-semibold leading-[22px]">{siteCopy.blogs}</h2>
        <Link
          href="/playground"
          className="text-[14px] font-medium text-[var(--color-muted-text)]"
          aria-label="View all posts"
        >
          <ArrowUpRight />
        </Link>
      </div>
      <div className="h-px bg-[var(--color-border)]" />
      <div className="flex flex-1 flex-col gap-2 overflow-auto px-2.5 py-4">
        {posts.length === 0 ? (
          <p className="px-2 text-[13px] leading-5 text-[var(--color-muted-text)]">
            {siteCopy.emptyPosts}
          </p>
        ) : (
          posts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`ui-transition rounded-[9px] px-2.5 py-2.5 hover:border-[var(--color-border)] hover:bg-[var(--color-paper)] ${
                index === 0
                  ? "border border-[var(--color-border)] bg-[var(--color-paper)]"
                  : "border border-transparent"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[14px] font-medium leading-5">{post.title}</p>
                <span className="text-[12px] text-[var(--color-muted-text)]"><ArrowUpRight /></span>
              </div>
              <p className="mt-1 text-[12px] leading-[18px] text-[var(--color-muted-text)]">
                {post.date ?? "Date"} · {post.readingTime ?? "—"} min read
              </p>
            </Link>
          ))
        )}
        {posts.length > 0 ? (
          <Link
            href="/playground"
            className="px-2 pt-2 text-[14px] font-medium text-[var(--color-muted-text)]"
          >
            <span className="inline-flex items-center gap-1">
              {siteCopy.viewAllPosts}
              <ArrowUpRight />
            </span>
          </Link>
        ) : null}
      </div>
      {socials.filter((link) => link.platform !== "github" && link.url).length > 0 ? (
        <div className="border-t border-[var(--color-border)] px-5 py-4">
          <p className="mb-2.5 text-[16px] font-semibold leading-[22px]">Elsewhere</p>
          <div className="flex flex-col gap-2.5">
            {socials
              .filter((link) => link.platform !== "github" && link.url)
              .map((link) => (
              <Button
                key={link.platform}
                href={link.url!}
                variant="secondary"
                size="sm"
                className="w-full"
              >
                <BrandLogo name={link.platform === "x" ? "x" : link.platform} />
                {link.label} ↗
              </Button>
            ))}
          </div>
        </div>
      ) : null}
    </aside>
  );
}

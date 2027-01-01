import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icon";
import { content } from "@/lib/content";

export const metadata = { title: "Playground" };

export default async function PlaygroundPage() {
  const [experiments, posts] = await Promise.all([
    content.listExperiments(),
    content.listPosts(),
  ]);

  return (
    <main className="canvas-dots min-h-[calc(100dvh-var(--navbar-height))] px-5 py-10 md:px-10">
      <h1 className="font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[48px]">
        Playground
      </h1>
      <p className="mt-2 text-[15px] text-[var(--color-muted-text)]">
        <span className="md:hidden">Small products, prototypes and ideas.</span>
        <span className="hidden md:inline">
          Small products, prototypes and ideas I’m trying out.
        </span>
      </p>

      <section className="mt-10">
        <h2 className="text-[24px] font-semibold">Experiments</h2>
        {experiments.length === 0 ? (
          <p className="mt-4 text-[var(--color-muted-text)]">No experiments here yet.</p>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {experiments.map((experiment) => (
              <Link
                key={experiment.slug}
                href={`/playground/${experiment.slug}`}
                className="rounded-[16px] border border-[var(--color-border)] bg-white p-4"
              >
                <div className="flex h-32 items-center justify-center rounded-[12px] bg-[var(--color-paper)] text-[13px] text-[var(--color-muted-text)]">
                  [TODO: confirm image]
                </div>
                <h3 className="mt-3 text-[18px] font-semibold">{experiment.title}</h3>
                <p className="mt-1 text-[13px] text-[var(--color-muted-text)]">
                  {experiment.summary}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-medium">Read more <ArrowUpRight /></span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-[24px] font-semibold">Writing</h2>
        <p className="mt-2 text-[15px] text-[var(--color-muted-text)]">
          Notes on things I’ve made and what I’m learning.
        </p>
        {posts.length === 0 ? (
          <p className="mt-4 text-[var(--color-muted-text)]">
            I haven’t published any posts yet. Check back soon.
          </p>
        ) : (
          <div className="mt-4 grid gap-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="rounded-[12px] border border-[var(--color-border)] bg-white p-4"
              >
                <h3 className="text-[18px] font-semibold">{post.title}</h3>
                <p className="mt-1 text-[14px] text-[var(--color-muted-text)]">{post.excerpt}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[14px] font-medium">Read article <ArrowUpRight /></span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

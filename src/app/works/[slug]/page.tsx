import Link from "next/link";
import { notFound } from "next/navigation";
import { PixelCover } from "@/components/ui/PixelCover";
import { BehanceEmbed } from "@/components/works/BehanceEmbed";
import { content } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await content.getProject(slug);
  return { title: project?.title ?? "Project" };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await content.getProject(slug);
  if (!project) notFound();

  const behance = project.category !== "Digital product" && project.slug !== "paradym" && project.slug !== "missout" && project.slug !== "surge";

  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <Link href="/works" className="text-[14px] text-[var(--color-muted-text)]">
        ← Back to works
      </Link>
      <p className="mt-4 text-[13px] text-[var(--color-muted-text)]">Works / {project.title}</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-bold">
        {project.title}
      </h1>
      <p className="mt-3 text-[16px] leading-7">{project.summary}</p>
      <p className="mt-2 text-[14px] text-[var(--color-muted-text)]">
        {project.role} · {project.category}
      </p>
      <PixelCover
        variant="a"
        className="mt-6 h-56 bg-[var(--color-paper)] text-[14px] text-[var(--color-muted-text)]"
      >
        [TODO: cover image and caption]
      </PixelCover>
      <section className="mt-8">
        <h2 className="text-[22px] font-semibold">Overview</h2>
        <p className="mt-2 leading-7">
          {project.overview ?? "[TODO: project context, process, final design and reflection]"}
        </p>
      </section>
      {behance ? (
        <section className="mt-8">
          <h2 className="mb-3 text-[22px] font-semibold">Embedded project</h2>
          <BehanceEmbed title={project.title} url={project.behanceUrl} />
        </section>
      ) : null}
      <p className="mt-8 text-[14px] text-[var(--color-muted-text)]">
        [TODO: timeline and credits]
      </p>
      <Link href="/works" className="mt-8 inline-block text-[14px] font-medium">
        ← All works
      </Link>
    </article>
  );
}

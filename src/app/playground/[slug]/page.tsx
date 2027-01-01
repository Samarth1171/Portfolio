import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = await content.getExperiment(slug);
  return { title: experiment?.title ?? "Experiment" };
}

export default async function ExperimentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = await content.getExperiment(slug);
  if (!experiment) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <Link href="/playground" className="text-[14px] text-[var(--color-muted-text)]">
        ← Back to playground
      </Link>
      <p className="mt-4 text-[13px] text-[var(--color-muted-text)]">
        Playground / {experiment.title}
      </p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-bold">
        {experiment.title}
      </h1>
      <p className="mt-3 leading-7">{experiment.summary}</p>
      <p className="mt-2 text-[14px] text-[var(--color-muted-text)]">
        Category: {experiment.category} · Date: [TODO: date] · Tools: [TODO: tools]
      </p>
      <section className="mt-8">
        <h2 className="text-[22px] font-semibold">What I tried</h2>
        <p className="mt-2 text-[var(--color-muted-text)]">[TODO: experiment body]</p>
      </section>
      <section className="mt-6">
        <h2 className="text-[22px] font-semibold">How it went</h2>
        <p className="mt-2 text-[var(--color-muted-text)]">[TODO: experiment body]</p>
      </section>
    </article>
  );
}

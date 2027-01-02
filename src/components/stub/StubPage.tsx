import { Button } from "@/components/ui/Button";
import { siteCopy } from "@/lib/copy";

export function StubPage({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <main className="mx-auto flex min-h-[calc(100dvh-var(--navbar-height)-49px)] max-w-3xl flex-col justify-center px-6 py-16 pb-[var(--toolbar-clearance)] md:min-h-[calc(100dvh-var(--navbar-height))]">
      <p className="text-[12px] text-[var(--color-muted-text)]">Portfolio file</p>
      <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-bold leading-tight md:text-[54px]">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-[15px] leading-[23px] text-[var(--color-muted-text)]">
        {description ?? siteCopy.stubBody}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Back to Home</Button>
        <Button href="/works" variant="secondary">
          View my work
        </Button>
      </div>
    </main>
  );
}

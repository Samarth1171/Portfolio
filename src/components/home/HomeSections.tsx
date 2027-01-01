"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowDown, ArrowUp, ArrowUpRight } from "@/components/ui/Icon";
import { PixelCover } from "@/components/ui/PixelCover";
import type { Experiment, Project, SocialLink } from "@/lib/content";
import { siteCopy } from "@/lib/copy";

export function ScrollWork() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const total = node.offsetHeight - window.innerHeight;
      const passed = Math.min(total, Math.max(0, -rect.top));
      setProgress(total <= 0 ? 0 : passed / total);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  const active = Math.min(3, Math.floor(progress * 4));
  const words = siteCopy.scrollWords;

  if (reduced) {
    return (
      <section
        data-comment-section="scroll"
        className="bg-white px-6 py-20"
        aria-label={siteCopy.scrollReduced}
      >
        <p className="text-center text-[19px] font-semibold text-[var(--color-muted-text)]">
          {siteCopy.scrollIntro}
        </p>
        <p className="mx-auto mt-8 max-w-xl text-center font-[family-name:var(--font-display)] text-[40px] font-bold leading-tight md:text-[64px]">
          {siteCopy.scrollReduced}
        </p>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      data-comment-section="scroll"
      className="relative h-[320vh] bg-white"
    >
      <div className="sticky top-[var(--navbar-height)] flex h-[calc(100dvh-var(--navbar-height))] flex-col items-center justify-center px-6">
        <p className="mb-8 text-[19px] font-semibold text-[var(--color-muted-text)]">
          {siteCopy.scrollIntro}
        </p>
        <div className="relative">
          {words.map((word, index) => (
            <p
              key={word}
              className="font-[family-name:var(--font-display)] text-[56px] font-bold leading-[1.1] md:text-[120px] md:leading-[132px]"
              style={{ color: index === active ? "#171719" : "#6f7378" }}
            >
              {word}
            </p>
          ))}
          <div
            className="pointer-events-none absolute left-[-12px] border-[1.4px] border-[var(--canvas-selection)]"
            style={{
              top: `calc(${active} * (100% / 4) - 6px)`,
              height: "calc(100% / 4 + 8px)",
              width: "calc(100% + 28px)",
            }}
          >
            <Handle className="-left-[5px] -top-[5px]" />
            <Handle className="-right-[5px] -top-[5px]" />
            <Handle className="-bottom-[5px] -left-[5px]" />
            <Handle className="-bottom-[5px] -right-[5px]" />
            <span className="absolute -top-6 left-0 text-[12px] text-[var(--canvas-selection)]">
              Text / {words[active].replace(".", "")}
            </span>
          </div>
        </div>
        <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 md:block">
          <div className="relative h-[315px] w-[2px] bg-[var(--color-border)]">
            <div
              className="absolute left-0 top-0 w-[2px] bg-[var(--canvas-selection)]"
              style={{ height: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
          <p className="mt-3 text-[14px] text-[var(--color-muted-text)]">{active + 1} of 4</p>
        </div>
        <p className="absolute bottom-10 text-[15px] text-[var(--color-muted-text)]">
          <span className="inline-flex items-center gap-1 md:hidden">
            {siteCopy.scrollMobile}
            <ArrowDown />
          </span>
          <span className="hidden items-center gap-1 md:inline-flex">
            {active === 0
              ? siteCopy.scrollDown
              : active === 3
                ? siteCopy.scrollNext
                : siteCopy.scrollKeep}
            <ArrowDown />
          </span>
        </p>
      </div>
    </section>
  );
}

export function AboutMe() {
  return (
    <section
      data-comment-section="about"
      className="grid gap-8 bg-white px-6 py-16 md:grid-cols-[minmax(0,0.8fr)_auto_minmax(0,1.2fr)] md:px-16 md:py-24"
    >
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-[40px] font-bold leading-none md:text-[56px]">
          {siteCopy.aboutHeading}
        </h2>
        <p className="mt-4 text-[18px] text-[var(--color-muted-text)]">{siteCopy.aboutLead}</p>
        <div className="mt-6">
          <Button href="/about" variant="secondary">
            {siteCopy.aboutMore}
            <ArrowUpRight />
          </Button>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/home/about-face.svg"
        alt=""
        className="mx-auto h-28 w-28 md:h-36 md:w-36"
      />
      <p className="max-w-xl text-[16px] leading-7 text-[var(--color-ink)] md:text-[18px]">
        {siteCopy.aboutBody}
      </p>
    </section>
  );
}

export function Homebase() {
  return (
    <section data-comment-section="homebase" className="bg-white px-6 py-16 md:px-16">
      <h2 className="font-[family-name:var(--font-display)] text-[40px] font-bold leading-none md:text-[64px]">
        <span className="md:hidden">{siteCopy.homebaseHeadingMobile}</span>
        <span className="hidden md:inline">{siteCopy.homebaseHeading}</span>
      </h2>
      <p className="mt-3 text-[16px] text-[var(--color-muted-text)]">
        <span className="md:hidden">{siteCopy.homebaseNoteMobile}</span>
        <span className="hidden md:inline">{siteCopy.homebaseNote}</span>
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-[220px_minmax(0,1fr)]">
        <figure className="rounded-[4px] border border-[var(--color-border)] bg-[var(--color-paper)] p-3">
          <div className="flex h-40 items-center justify-center text-[13px] text-[var(--color-muted-text)]">
            [TODO: optional detail crop]
          </div>
          <figcaption className="mt-2 text-[12px] text-[var(--color-muted-text)]">
            02 / {siteCopy.homebaseDetail}
          </figcaption>
        </figure>
        <figure className="rounded-[4px] border border-[var(--color-border)] bg-[var(--color-paper)] p-3">
          <div className="flex h-56 items-center justify-center text-[14px] text-[var(--color-muted-text)] md:h-72">
            {siteCopy.homebaseEmpty}
          </div>
          <figcaption className="mt-2 text-[12px] text-[var(--color-muted-text)]">
            01 / {siteCopy.homebaseCaption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function ProjectsByMe({ projects }: { projects: Project[] }) {
  const featured = projects.filter((project) => project.featured);
  return (
    <section data-comment-section="projects" className="bg-white px-6 py-16 md:px-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-[family-name:var(--font-display)] text-[36px] font-bold md:text-[48px]">
          {siteCopy.projectsHeading}
        </h2>
        <Button href="/works" variant="secondary" size="sm">
          {siteCopy.projectsAll}
          <ArrowUpRight />
        </Button>
      </div>
      {featured.length === 0 ? (
        <p className="mt-8 text-[var(--color-muted-text)]">{siteCopy.projectsEmpty}</p>
      ) : (
        <div className="mt-8 grid gap-8">
          {featured.map((project, index) => (
            <article
              key={project.slug}
              className="grid overflow-hidden rounded-[16px] border border-[var(--color-border)] md:grid-cols-2"
            >
              <div
                className={`flex min-h-[220px] items-center justify-center p-5 ${index % 2 === 1 ? "md:order-2" : ""}`}
              >
                <PixelCover
                  variant={index % 2 === 0 ? "a" : "b"}
                  className="h-40 w-full max-w-[320px] text-[13px] text-[var(--color-muted-text)]"
                >
                  <span
                    className="absolute inset-0"
                    style={{ background: index % 2 === 0 ? "#d9ecff" : "#efe4ff" }}
                  />
                  <span className="relative">[TODO: {project.title} cover]</span>
                </PixelCover>
              </div>
              <div className="flex flex-col justify-center gap-3 p-6">
                <p className="text-[12px] text-[var(--color-muted-text)]">
                  {String(index + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
                </p>
                <h3 className="text-[28px] font-semibold">{project.title}</h3>
                <p className="text-[14px] text-[var(--color-muted-text)]">
                  {project.role} · {project.category}
                </p>
                <p className="text-[15px] leading-6">{project.summary}</p>
                <Button href={`/works/${project.slug}`} size="sm" className="w-fit">
                  {siteCopy.projectOpen}
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

const playgroundArt: Record<string, string> = {
  "connect-four": "/assets/home/playground-connect-four.svg",
  solflower: "/assets/home/playground-solflower.svg",
  chukla: "/assets/home/playground-chukla.svg",
};

export function PlaygroundPreview({ experiments }: { experiments: Experiment[] }) {
  return (
    <section
      data-comment-section="playground"
      className="canvas-dots px-6 py-16 md:px-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-[family-name:var(--font-display)] text-[36px] font-bold md:text-[48px]">
          {siteCopy.playgroundHeading}
        </h2>
        <Button href="/playground" variant="secondary" size="sm">
          {siteCopy.playgroundAll}
          <ArrowUpRight />
        </Button>
      </div>
      {experiments.length === 0 ? (
        <p className="mt-8 text-[var(--color-muted-text)]">{siteCopy.playgroundEmpty}</p>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {experiments.map((experiment) => (
            <a
              key={experiment.slug}
              href={`/playground/${experiment.slug}`}
              className="rounded-[16px] border border-[var(--color-border)] bg-white p-4 ui-transition hover:border-[var(--color-focus)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
            >
              <div className="flex h-36 items-center justify-center rounded-[12px] bg-[var(--color-paper)]">
                {playgroundArt[experiment.slug] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={playgroundArt[experiment.slug]}
                    alt=""
                    className="h-24 w-24 object-contain"
                  />
                ) : null}
              </div>
              <h3 className="mt-3 text-[18px] font-semibold">{experiment.title}</h3>
              <p className="mt-1 text-[13px] text-[var(--color-muted-text)]">
                {experiment.summary}
              </p>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

export function SiteFooter({ socials }: { socials: SocialLink[] }) {
  const links = socials.filter((link) => link.url);
  return (
    <footer data-comment-section="footer" className="bg-white pb-28">
      <div className="relative hidden md:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/footer-sunflower-strip.svg"
          alt=""
          className="block h-auto w-full"
        />
        <span className="absolute left-[12%] top-[15%] -rotate-6 rounded-full bg-[#7ddea0] px-4 py-2 text-[15px] font-medium text-[var(--color-ink)]">
          {siteCopy.footerTags[0]}
        </span>
        <span className="absolute right-[10%] top-[4%] rotate-6 rounded-full bg-[#f3b6e4] px-4 py-2 text-[15px] font-medium text-[var(--color-ink)]">
          {siteCopy.footerTags[1]}
        </span>
      </div>

      <div className="mx-auto hidden max-w-[1440px] border-t border-[var(--color-border)] px-16 pb-8 pt-10 md:grid md:grid-cols-[minmax(0,1.4fr)_180px_200px] md:gap-10">
        <div>
          <h2 className="text-[31px] font-semibold leading-9">{siteCopy.footerHeading}</h2>
          <p className="mt-3 text-[16px] leading-6 text-[var(--color-muted-text)]">
            {siteCopy.footerContext}
          </p>
          <div className="mt-6">
            <Button href="/contact">
              {siteCopy.workWithMe}
              <ArrowUpRight />
            </Button>
          </div>
        </div>
        <div>
          <p className="text-[16px] font-semibold">{siteCopy.footerNav}</p>
          <div className="mt-3 flex flex-col items-start gap-2">
            {footerPages.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] text-[var(--color-ink)] hover:bg-[var(--color-selection-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[16px] font-semibold">Elsewhere</p>
          <div className="mt-3 flex flex-col items-start gap-2">
            {links.map((link) => (
              <Button key={link.platform} href={link.url!} variant="secondary" size="sm">
                {link.label}
                <ArrowUpRight />
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pt-8 md:hidden">
        <div className="border-t border-[var(--color-border)] pt-7">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-[28px] font-semibold leading-9">{siteCopy.footerHeading}</h2>
              <div className="mt-5">
                <Button href="/contact">
                  {siteCopy.sayHi}
                  <ArrowUpRight />
                </Button>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/footer-sunflower-mobile.svg"
              alt=""
              className="h-[150px] w-[150px] shrink-0"
            />
          </div>
        </div>
      </div>

      <p className="px-4 pt-8 text-center font-[family-name:var(--font-display)] text-[clamp(64px,18vw,92px)] font-bold leading-[0.95] tracking-[-0.04em] md:px-8 md:pt-2 md:text-[clamp(72px,11vw,168px)] md:leading-[1.05]">
        <span className="md:hidden">
          Samarth
          <br />
          Saluja
        </span>
        <span className="hidden md:inline">Samarth Saluja</span>
      </p>
      <div className="mx-5 mt-6 flex items-center justify-between border-t border-[var(--color-border)] py-4 text-[13px] text-[var(--color-muted-text)] md:mx-16">
        <span>© {new Date().getFullYear()} Samarth Saluja</span>
        <a
          href="#content"
          className="inline-flex min-h-11 items-center gap-1 text-[var(--color-ink)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
        >
          {siteCopy.backToTop}
          <ArrowUp />
        </a>
      </div>
    </footer>
  );
}

const footerPages = [
  ["/", "Home"],
  ["/works", "Works"],
  ["/playground", "Playground"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

function Handle({ className }: { className: string }) {
  return (
    <span
      className={`absolute size-2 border-[1.5px] border-[var(--canvas-selection)] bg-white ${className}`}
    />
  );
}

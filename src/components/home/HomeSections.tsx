"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowDown, ArrowUp, ArrowUpRight } from "@/components/ui/Icon";
import { PixelCover, PlaceholderCaption } from "@/components/ui/PixelCover";
import { isLiveProject, type Experiment, type Project, type SocialLink } from "@/lib/content";
import { siteCopy } from "@/lib/copy";
import { BrandLogo } from "@/components/ui/BrandLogo";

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
      className="border-t border-[var(--color-border)] bg-white px-5 py-12 md:px-[166px] md:py-[66px]"
    >
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,0.95fr)_120px_minmax(0,1.05fr)]">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-[40px] font-bold leading-none md:text-[56px] md:leading-[66px]">
            {siteCopy.aboutHeading}
          </h2>
          <p className="mt-4 font-[family-name:var(--font-display)] text-[32px] font-bold leading-tight md:mt-6 md:text-[43px]">
            I learn by making.
          </p>
          <div className="mt-8">
            <Button href="/about" variant="secondary">
              {siteCopy.aboutMore}
              <ArrowUpRight />
            </Button>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/logo-face-signature-homebase.svg"
          alt=""
          className="mx-auto h-24 w-24 -rotate-8 md:mt-16 md:h-[115px] md:w-[115px]"
        />
        <p className="max-w-[665px] text-[18px] leading-7 text-[var(--color-ink)] md:pt-8 md:text-[24px] md:leading-[1.35]">
          I’m Samarth, a second-year student at BITS Design School and co-founder of MissOut. I
          started with graphics and video editing, and gradually found my way into digital product
          design. I like building things, breaking them, and figuring out what to try next.
        </p>
      </div>
    </section>
  );
}

export function Homebase() {
  return (
    <section
      data-comment-section="homebase"
      className="relative bg-white px-5 py-10 md:min-h-[910px] md:px-[162px] md:py-[94px]"
    >
      <div className="hidden h-px bg-[#dadde1] md:absolute md:left-[166px] md:right-[166px] md:top-0 md:block" />
      <div className="md:grid md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] md:gap-8">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-[36px] font-bold leading-none md:text-[72px] md:leading-[1.05]">
            <span className="md:hidden">{siteCopy.homebaseHeadingMobile}</span>
            <span className="hidden md:block">
              My
              <br />
              homebase.
            </span>
          </h2>
          <p className="mt-3 max-w-[395px] text-[15px] leading-6 text-[#70747d] md:mt-8 md:text-[25px] md:leading-8">
            <span className="md:hidden">Where most of the experimenting happens.</span>
            <span className="hidden md:inline">
              A corner to work, play,
              <br />
              and make things.
            </span>
          </p>
          <figure className="relative mt-10 hidden -rotate-3 md:block">
            <div className="rounded-[4px] border border-[#dadde1] bg-white p-[9px]">
              <div className="flex h-[201px] items-center justify-center rounded-[4px] bg-[#cdd1d6]">
                <PlaceholderCaption>Detail crop</PlaceholderCaption>
              </div>
              <figcaption className="mt-3 font-[family-name:var(--font-mono)] text-[14px] text-[#70747d]">
                02&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;A closer look
              </figcaption>
            </div>
          </figure>
        </div>
        <figure className="mt-6 rounded-[7px] border border-[#dadde1] bg-[#f8f9fa] p-[13px] md:mt-3">
          <div className="flex h-[269px] items-center justify-center rounded-[4px] bg-[#dadde2] md:h-[564px]">
            <PlaceholderCaption>
              <span className="md:hidden">Your setup photo</span>
              <span className="hidden md:inline">Setup photo</span>
            </PlaceholderCaption>
          </div>
          <figcaption className="mt-3 font-[family-name:var(--font-mono)] text-[14px] text-[#70747d] md:text-[17px]">
            01&nbsp;&nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;My desk
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const projectVisuals: Record<
  string,
  { role: string; summary: string; label: string; labelColor: string; placeholder: string }
> = {
  missout: {
    role: "Co-founder · product design",
    summary: "A platform for students to discover and participate in campus events.",
    label: "Product",
    labelColor: "#dfff69",
    placeholder: "/assets/home/placeholder-missout.svg",
  },
  paradym: {
    role: "Digital product · research",
    summary: "Exploring a better way to work with research findings and insights.",
    label: "Research",
    labelColor: "#ffd75b",
    placeholder: "/assets/home/placeholder-paradym.svg",
  },
};

export function ProjectsByMe({ projects }: { projects: Project[] }) {
  const featured = projects.filter((project) => isLiveProject(project));
  const more = projects.filter((project) => !isLiveProject(project));
  const [active, setActive] = useState(featured[0]?.slug ?? "");

  return (
    <section data-comment-section="projects" className="bg-white px-5 py-10 md:px-8 md:py-[53px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-[family-name:var(--font-display)] text-[32px] font-bold md:text-[56px] md:leading-[66px]">
          Live projects
        </h2>
        <Link
          href="/works"
          className="hidden items-center gap-1 text-[14px] font-medium text-[var(--color-ink)] md:inline-flex"
        >
          View all work
          <ArrowUpRight />
        </Link>
      </div>
      <div className="mt-6 hidden h-px bg-[var(--color-border)] md:block" />
      {featured.length === 0 ? (
        <p className="mt-8 text-[var(--color-muted-text)]">{siteCopy.projectsEmpty}</p>
      ) : (
        <div className="mt-8 grid gap-10 md:mt-9 md:grid-cols-[184px_minmax(0,1fr)] md:gap-10">
          <div className="hidden md:block">
            <div className="sticky top-[calc(var(--navbar-height)+24px)] flex flex-col gap-2.5">
              {featured.map((project, index) => (
                <a
                  key={project.slug}
                  href={`#project-${project.slug}`}
                  onClick={() => setActive(project.slug)}
                  className={`rounded-[9px] px-3 py-3 ${
                    active === project.slug
                      ? "bg-[var(--color-selection-soft)]"
                      : "border border-[var(--color-border)] text-[var(--color-muted-text)]"
                  }`}
                >
                  <p className="font-[family-name:var(--font-mono)] text-[11px] leading-4">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[16px] font-semibold leading-[22px] text-[var(--color-ink)]">
                    {project.title}
                  </p>
                </a>
              ))}
            </div>
          </div>
          <div className="grid gap-12">
            {featured.map((project, index) => {
              const visual = projectVisuals[project.slug];
              const flipped = index % 2 === 1;
              return (
                <article key={project.slug} id={`project-${project.slug}`}>
                  <a href={`/works/${project.slug}`} data-cursor="View" className="block md:hidden">
                    <PixelCover
                      variant={flipped ? "b" : "a"}
                      className="h-[210px] w-full bg-[#d9ecff]"
                    >
                      {project.coverSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={project.coverSrc} alt="" className="absolute inset-0 h-full w-full object-contain object-center" />
                      ) : (
                        <>
                          <span
                            className="absolute inset-0"
                            style={{ background: flipped ? "#efe4ff" : "#d9ecff" }}
                          />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={visual?.placeholder ?? "/assets/home/placeholder-missout.svg"}
                            alt=""
                            className="relative h-[132px] w-[210px] rotate-6 object-contain"
                          />
                          <PlaceholderCaption>{project.title} cover</PlaceholderCaption>
                        </>
                      )}
                    </PixelCover>
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-[20px] font-semibold leading-6">{project.title}</h3>
                        <p className="mt-1 text-[12px] text-[var(--color-muted-text)]">
                          {project.role ?? visual?.role ?? project.category}
                        </p>
                        {project.metricValue ? (
                          <p className="mt-2 inline-flex rounded-[8px] bg-[#dfff69] px-2 py-1 text-[12px] font-medium">
                            {project.metricValue} {project.metricLabel}
                          </p>
                        ) : null}
                      </div>
                      <ArrowUpRight />
                    </div>
                  </a>

                  <div className="relative hidden md:block">
                    {index === 0 ? (
                      <div className="pointer-events-none absolute -inset-[5px] border border-[var(--canvas-selection)]">
                        <Handle className="-left-[5px] -top-[5px]" />
                        <Handle className="-right-[5px] -top-[5px]" />
                        <Handle className="-bottom-[5px] -left-[5px]" />
                        <Handle className="-bottom-[5px] -right-[5px]" />
                        <span className="absolute -top-5 left-0 font-[family-name:var(--font-mono)] text-[11px] text-[var(--canvas-selection)]">
                          Selected / {project.title}
                        </span>
                      </div>
                    ) : (
                      <p className="mb-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-muted-text)]">
                        Frame {String(index + 1).padStart(2, "0")} / {project.title}
                      </p>
                    )}
                    <a
                      href={`/works/${project.slug}`}
                      data-cursor="View"
                      className="ui-transition block overflow-hidden rounded-[16px] border border-[var(--color-border)] bg-white shadow-[0_8px_17px_#0000000d] hover:border-[var(--color-border-strong)]"
                    >
                      <div className="flex h-[52px] items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-paper)] px-5">
                        <p className="text-[14px] font-medium">{project.title}.fig</p>
                        <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-muted-text)]">
                          {String(index + 1).padStart(2, "0")} /{" "}
                          {String(featured.length).padStart(2, "0")}
                        </p>
                      </div>
                      <div
                        className={`grid min-h-[417px] items-center gap-6 px-5 py-5 ${
                          flipped
                            ? "md:grid-cols-[minmax(240px,340px)_minmax(0,1fr)]"
                            : "md:grid-cols-[minmax(240px,1fr)_minmax(180px,300px)]"
                        }`}
                      >
                        <div className={flipped ? "md:order-2" : ""}>
                          <PixelCover
                            variant={flipped ? "b" : "a"}
                            className="relative h-[378px] w-full"
                          >
                            <span
                              className="absolute inset-0"
                              style={{ background: flipped ? "#efe4ff" : "#d9ecff" }}
                            />
                            <span
                              className="absolute top-[30px] rounded-[18px] px-4 py-2 text-[15px] font-medium text-[var(--color-ink)]"
                              style={{
                                background: visual?.labelColor ?? "#dfff69",
                                left: flipped ? "auto" : 42,
                                right: flipped ? 42 : "auto",
                              }}
                            >
                              {visual?.label ?? project.category}
                            </span>
                            {project.coverSrc ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={project.coverSrc}
                                alt={`${project.title} cover`}
                                className="absolute inset-0 h-full w-full object-contain object-center"
                              />
                            ) : (
                              <>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={visual?.placeholder ?? "/assets/home/placeholder-missout.svg"}
                                  alt=""
                                  className={`relative h-[200px] w-[310px] object-contain ${flipped ? "-rotate-5" : "rotate-6"}`}
                                />
                                <span className="absolute bottom-6 text-[14px] text-[#343638]">
                                  {project.title} project visuals
                                </span>
                              </>
                            )}
                          </PixelCover>
                        </div>
                        <div className={flipped ? "md:order-1" : ""}>
                          <h3 className="font-[family-name:var(--font-display)] text-[46px] font-bold leading-[54px]">
                            {project.title}
                          </h3>
                          <p className="mt-3 text-[11px] leading-4 text-[var(--color-muted-text)]">
                            {project.role ?? visual?.role ?? project.category}
                          </p>
                          {project.metricValue ? (
                            <p className="mt-4 inline-flex rounded-[8px] bg-[#dfff69] px-3 py-1.5 text-[14px] font-medium">
                              {project.metricValue} {project.metricLabel}
                            </p>
                          ) : null}
                          <p className="mt-8 max-w-[340px] text-[18px] leading-[21px]">
                            {visual?.summary ?? project.summary}
                          </p>
                          <div className="mt-10">
                            <span className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-[var(--color-border)] px-4 text-[14px] font-medium">
                              {siteCopy.projectOpen}
                              <ArrowUpRight />
                            </span>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
      {more.length > 0 ? (
        <div className="mt-12">
          <h3 className="font-[family-name:var(--font-display)] text-[28px] font-bold">
            More design work
          </h3>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((project) => (
              <Link key={project.slug} href={`/works/${project.slug}`} className="block">
                <div className="relative h-[170px] overflow-hidden rounded-[12px] bg-[#e6e8eb]">
                  {project.coverSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.coverSrc}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <h4 className="mt-3 text-[15px] font-semibold">{project.title}</h4>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
      <div className="mt-8 md:hidden">
        <Button href="/works" variant="secondary">
          View all work
          <ArrowUpRight />
        </Button>
      </div>
    </section>
  );
}

const playgroundArt: Record<string, { src: string; bg: string; caption: string }> = {
  "connect-four": {
    src: "/assets/home/playground-connect-four.svg",
    bg: "#91b6ff",
    caption: "Physical interaction experiment",
  },
  solflower: {
    src: "/assets/home/playground-solflower.svg",
    bg: "#92dca7",
    caption: "Light-following product prototype",
  },
  chukla: {
    src: "/assets/home/playground-chukla.svg",
    bg: "#bba7f6",
    caption: "Material / interaction mini case study",
  },
};

export function PlaygroundPreview({ experiments }: { experiments: Experiment[] }) {
  return (
    <section
      data-comment-section="playground"
      className="border-t border-[var(--color-border)] bg-white px-5 py-10 md:px-[166px] md:py-[51px]"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-[family-name:var(--font-display)] text-[32px] font-bold md:text-[52px] md:leading-[61px]">
          {siteCopy.playgroundHeading}
        </h2>
        <Link
          href="/playground"
          className="hidden items-center gap-1 text-[14px] font-medium md:inline-flex"
        >
          Explore playground
          <ArrowUpRight />
        </Link>
      </div>
      {experiments.length === 0 ? (
        <p className="mt-8 text-[var(--color-muted-text)]">{siteCopy.playgroundEmpty}</p>
      ) : (
        <div className="mt-8 rounded-[14px] border border-[var(--color-border)] bg-white p-4 md:p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {experiments.map((experiment) => {
              const art = playgroundArt[experiment.slug];
              return (
                <a
                  key={experiment.slug}
                  href={`/playground/${experiment.slug}`}
                  className="rounded-[10px] border border-[#dadde1] bg-white p-3 ui-transition hover:border-[var(--color-focus)]"
                >
                  <div
                    className="flex h-[150px] items-center justify-center rounded-[6px] md:h-[189px]"
                    style={{ background: art?.bg ?? "#f2f3f4" }}
                  >
                    {art ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={art.src}
                        alt=""
                        className="max-h-[120px] w-auto object-contain"
                      />
                    ) : null}
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-[22px] font-bold md:text-[26px]">
                    {experiment.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#70747d] md:text-[16px]">
                    {art?.caption ?? experiment.summary}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

export function SiteFooter({
  socials,
  email,
}: {
  socials: SocialLink[];
  email: string;
}) {
  const elsewhere = [
    { label: "Behance", platform: "behance", href: socials.find((link) => link.platform === "behance")?.url },
    { label: "Instagram", platform: "instagram", href: socials.find((link) => link.platform === "instagram")?.url },
    { label: "X / Twitter", platform: "x", href: socials.find((link) => link.platform === "x")?.url },
  ].filter((link) => link.href);

  return (
    <footer data-comment-section="footer" data-site-footer="" className="bg-white pb-[var(--toolbar-clearance)]">
      <div className="relative hidden h-[520px] overflow-hidden md:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/footer-sunflower-01-left-cropped.svg"
          alt=""
          className="absolute left-[-45px] top-9 size-[410px]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/footer-sunflower-02-bloom.svg"
          alt=""
          className="absolute left-[19%] top-[-40px] size-[515px]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/footer-sunflower-03-small.svg"
          alt=""
          className="absolute left-[46%] top-[35px] size-[410px]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/footer-sunflower-04-right-cropped.svg"
          alt=""
          className="absolute right-[-40px] top-[-48px] size-[565px]"
        />
        <span className="absolute left-[12%] top-[19px] -rotate-12 rounded-[25px] bg-[#92dca7] px-6 py-3 text-[21px] font-medium text-[var(--color-ink)]">
          {siteCopy.footerTags[0]}
        </span>
        <span className="absolute right-[8%] top-5 rotate-[11deg] rounded-[25px] bg-[#f4b5e6] px-6 py-3 text-[21px] font-medium text-[var(--color-ink)]">
          {siteCopy.footerTags[1]}
        </span>
      </div>

      <div className="mx-auto hidden max-w-[1584px] border-t border-[var(--color-border)] px-[72px] pb-8 pt-10 md:grid md:grid-cols-[minmax(0,1.5fr)_180px_180px] md:gap-10">
        <div>
          <h2 className="text-[31px] font-semibold leading-9">{siteCopy.footerHeading}</h2>
          <p className="mt-3 text-[17px] leading-5 text-[var(--color-muted-text)]">
            Open to internships and design roles.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button href="/contact">
              {siteCopy.workWithMe}
              <ArrowUpRight />
            </Button>
            {email ? (
              <a
                href={`mailto:${email}`}
                className="text-[14px] font-medium leading-5 text-[var(--color-muted-text)] hover:text-[var(--color-ink)]"
              >
                {email}
              </a>
            ) : null}
          </div>
        </div>
        <div>
          <p className="text-[16px] font-semibold">{siteCopy.footerNav}</p>
          <div className="mt-3 flex flex-col gap-2">
            {footerPages.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-[15px] leading-[17px] text-[var(--color-muted-text)] hover:text-[var(--color-ink)]"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[16px] font-semibold">Elsewhere</p>
          <div className="mt-3 flex flex-col gap-2">
            {elsewhere.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[15px] leading-[17px] text-[var(--color-muted-text)] hover:text-[var(--color-ink)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandLogo name={link.platform} />
                    {link.label} ↗
                  </span>
                </a>
              ) : (
                <span
                  key={link.label}
                  className="text-[15px] leading-[17px] text-[var(--color-muted-text)]"
                >
                  {link.label}
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      <div className="px-5 pt-8 md:hidden">
        <div className="border-t border-[var(--color-border)] pt-7">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-[family-name:var(--font-display)] text-[30px] font-bold leading-9">
                {siteCopy.footerHeading}
              </h2>
              <div className="mt-5 flex flex-col items-start gap-3">
                <Button href="/contact">
                  {siteCopy.workWithMe}
                  <ArrowUpRight />
                </Button>
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="text-[14px] font-medium leading-5 text-[var(--color-muted-text)]"
                  >
                    {email}
                  </a>
                ) : null}
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/footer-sunflower-mobile.svg"
              alt=""
              className="h-[120px] w-[120px] shrink-0 object-contain"
            />
          </div>
        </div>
      </div>

      <p className="px-4 pt-8 text-center font-[family-name:var(--font-display)] text-[clamp(64px,18vw,92px)] font-bold leading-[0.95] tracking-[-0.04em] md:px-8 md:pt-2 md:text-[clamp(72px,11vw,168px)] md:leading-[1.05] md:tracking-[-6px]">
        <span className="md:hidden">
          Samarth
          <br />
          Saluja
        </span>
        <span className="hidden md:inline">Samarth Saluja</span>
      </p>
      <div className="mx-5 mt-6 flex items-center justify-between border-t border-[var(--color-border)] py-4 text-[13px] text-[var(--color-muted-text)] md:mx-[72px]">
        <span>© {new Date().getFullYear()} Samarth Saluja</span>
        <a
          href="#content"
          className="inline-flex min-h-11 items-center gap-1 text-[var(--color-ink)] hover:underline"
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

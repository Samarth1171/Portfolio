"use client";

import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/Icon";
import { MediaImage } from "@/components/ui/MediaImage";
import { PixelCover, PlaceholderCaption } from "@/components/ui/PixelCover";
import {
  InspectorField,
  PanelHeading,
  PanelLabel,
  PanelRow,
  WorkspaceChrome,
} from "@/components/layout/WorkspaceChrome";
import { siteCopy } from "@/lib/copy";
import { BrandLogo } from "@/components/ui/BrandLogo";

const sections = [
  ["overview", "Overview"],
  ["experience", "Experience"],
  ["skills", "Skills & tools"],
  ["education", "Education"],
] as const;

const skills = {
  "Digital product": [
    "User research",
    "Information architecture",
    "UI design",
    "Prototyping",
    "Interaction design",
  ],
  "Other creative work": ["Graphic design", "3D design", "Motion design", "Video editing"],
  "Tools I use": ["Figma", "Illustrator", "Blender", "Photoshop", "TouchDesigner"],
};

export function AboutView({ aboutPhoto }: { aboutPhoto?: string }) {
  return (
    <WorkspaceChrome
      left={
        <div>
          <PanelHeading>About</PanelHeading>
          <div className="mt-3 flex flex-col gap-1">
            {sections.map(([id, label], index) => (
              <PanelRow key={id} href={`#${id}`} selected={index === 0}>
                {label}
              </PanelRow>
            ))}
          </div>
          <div className="mt-5 h-px bg-[var(--color-border)]" />
          <PanelLabel>Documents</PanelLabel>
          <div className="mx-[17px] mt-3 flex h-[38px] items-center justify-center rounded-[10px] bg-[var(--color-disabled)] text-[14px] font-medium text-[var(--color-muted-text)]">
            Résumé · file to add
          </div>
        </div>
      }
      right={
        <div>
          <PanelHeading>Profile</PanelHeading>
          <div className="flex items-center gap-3 px-5 pt-6">
            <MediaImage
              src="/assets/logo-face-about.svg"
              className="size-[68px]"
              imgClassName="size-[68px]"
            />
            <div>
              <p className="text-[16px] font-semibold">{siteCopy.name}</p>
              <p className="text-[12px] text-[var(--color-muted-text)]">{siteCopy.handle}</p>
            </div>
          </div>
          <div className="mt-5 h-px bg-[var(--color-border)]" />
          <div className="px-5">
            <InspectorField label="Currently">BITS Design School, second year</InspectorField>
            <InspectorField label="Role">Co-founder, MissOut</InspectorField>
            <InspectorField label="Focus">Digital product design</InspectorField>
            <InspectorField label="Availability">
              Open to internships and design roles
            </InspectorField>
            <div className="mt-8">
              <Button href="/contact" className="w-full">
                {siteCopy.workWithMe}
                <ArrowUpRight />
              </Button>
            </div>
          </div>
        </div>
      }
    >
      <main data-comment-section="about-page" className="px-5 py-8 md:px-8 md:py-8">
        <section id="overview" className="md:hidden">
          <h1 className="font-[family-name:var(--font-display)] text-[32px] font-bold leading-[38px]">
            A little about me.
          </h1>
          <div className="relative mx-auto mt-6 w-full">
            <PixelCover variant="a" className="h-[248px] bg-[#c5c8cc]">
              {aboutPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={aboutPhoto} alt="Samarth Saluja" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <>
                  <span className="absolute inset-0 bg-[#c5c8cc]" />
                  <PlaceholderCaption>Photo to add</PlaceholderCaption>
                </>
              )}
            </PixelCover>
          </div>
          <p className="mt-6 text-[20px] leading-7">
            Second-year design student at BITS Design School and co-founder of MissOut.
          </p>
          <p className="mt-4 text-[16px] leading-6 text-[var(--color-muted-text)]">
            I started with graphic design and video editing, and now I’m drawn to digital product
            design.
          </p>
        </section>

        <section className="hidden items-start gap-8 md:grid md:grid-cols-[minmax(0,1fr)_350px]">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-[46px] font-bold leading-[55px]">
              A little about me.
            </h1>
            <p className="mt-5 max-w-[640px] text-[22px] leading-[26px]">
              I’m Samarth, a second-year design student and co-founder at MissOut.
            </p>
            <p className="mt-5 max-w-[595px] text-[19px] leading-[23px] text-[var(--color-muted-text)]">
              I started with graphic design and video editing. Now I’m interested in how research,
              interface design and building things come together in a product.
            </p>
            <p className="mt-6 max-w-[595px] text-[18px] leading-[22px]">
              I learn through experimenting — making, testing and trying again.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[350px]">
            <div className="pointer-events-none absolute -inset-1 border-[1.2px] border-[var(--canvas-selection)]">
              <span className="absolute -left-[4px] -top-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
              <span className="absolute -right-[4px] -top-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
              <span className="absolute -bottom-[4px] -left-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
              <span className="absolute -bottom-[4px] -right-[4px] size-[7px] border border-[var(--canvas-selection)] bg-white" />
            </div>
            <PixelCover variant="a" className="h-[260px] bg-[#d5d8dc]">
              {aboutPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={aboutPhoto} alt="Samarth Saluja" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <>
                  <span className="absolute inset-0 bg-[#cfd3d7]" />
                  <PlaceholderCaption>Photo to add</PlaceholderCaption>
                </>
              )}
            </PixelCover>
          </div>
        </section>

        <div className="mt-8 h-px bg-[var(--color-border)] md:mt-10" />
        <section id="experience" className="mt-8">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Experience</h2>
          <article className="mt-6 flex gap-4 border-b border-[#dadde1] pb-6 md:gap-5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[#f2f3f4] font-[family-name:var(--font-display)] text-[20px] font-bold md:size-16 md:text-[24px]">
              M
            </div>
            <div>
              <h3 className="text-[18px] font-semibold leading-6 md:text-[22px] md:leading-[23px]">
                Co-founder · Design & product
              </h3>
              <p className="mt-1 text-[16px] leading-5 md:mt-2 md:text-[18px]">MissOut</p>
              <p className="mt-1 text-[14px] text-[#70747d] md:mt-2 md:text-[16px]">Present</p>
              <p className="mt-3 text-[15px] leading-[22px] md:mt-4 md:text-[17px] md:leading-[23px]">
                Building a platform for student events and organiser workflows.
              </p>
            </div>
          </article>
          <article className="mt-6 flex gap-4 md:gap-5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[#f2f3f4] font-[family-name:var(--font-display)] text-[16px] font-bold md:size-16 md:text-[24px]">
              nC
            </div>
            <div>
              <h3 className="text-[22px] font-semibold leading-[23px]">President</h3>
              <p className="mt-2 text-[18px] leading-5">nCrypt · Student technology club</p>
              <p className="mt-2 text-[16px] text-[#70747d]">Previously · 2 years as president</p>
              <p className="mt-4 text-[17px] leading-[23px]">
                Led student club projects, competitions and design activities.
              </p>
            </div>
          </article>
        </section>

        <div className="mt-10 h-px bg-[var(--color-border)]" />
        <section id="skills" className="mt-8">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">
            Skills & tools
          </h2>
          {Object.entries(skills).map(([title, items]) => (
            <div key={title} className="mt-6">
              <h3 className="text-[16px] font-semibold">{title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex h-[38px] items-center gap-2 rounded-[10px] border border-[var(--color-border)] px-3 text-[14px] font-medium"
                  >
                    <BrandLogo name={item} className="size-4" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        <div className="mt-10 h-px bg-[var(--color-border)]" />
        <section id="education" className="mt-8 pb-16">
          <h2 className="font-[family-name:var(--font-display)] text-[28px] font-bold">Education</h2>
          <p className="mt-5 text-[20px] font-semibold">BITS Design School</p>
          <p className="mt-2 text-[15px] text-[var(--color-muted-text)]">
            Second-year undergraduate design student.
          </p>
          <h3 className="mt-8 text-[16px] font-semibold">Recognition</h3>
          <p className="mt-3 text-[16px] leading-6 text-[var(--color-muted-text)]">
            SHEETAN packaging featured on Behance · IEEE NSUT Figma Finesse winner.
          </p>
        </section>
      </main>
    </WorkspaceChrome>
  );
}

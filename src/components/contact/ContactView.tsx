import { ContactForm } from "@/components/contact/ContactForm";
import {
  InspectorField,
  PanelHeading,
  PanelRow,
  WorkspaceChrome,
} from "@/components/layout/WorkspaceChrome";
import type { SocialLink } from "@/lib/content";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { PixelCover } from "@/components/ui/PixelCover";

export function ContactView({
  socials,
  email,
}: {
  socials: SocialLink[];
  email: string;
}) {
  const links = [
    { label: "Behance", platform: "behance", href: socials.find((link) => link.platform === "behance")?.url },
    { label: "Instagram", platform: "instagram", href: socials.find((link) => link.platform === "instagram")?.url },
    { label: "X / Twitter", platform: "x", href: socials.find((link) => link.platform === "x")?.url },
  ].filter((link) => link.href);

  return (
    <WorkspaceChrome
      left={
        <div>
          <PanelHeading>Contact</PanelHeading>
          <div className="py-3">
            <PanelRow selected>Send a message</PanelRow>
          </div>
          <div className="h-px bg-[var(--color-border)]" />
          <p className="px-[18px] pt-5 text-[16px] font-semibold">Elsewhere</p>
          <div className="mt-3 flex flex-col gap-2 px-[17px]">
            {links.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  data-cursor="Open"
                  className="inline-flex h-10 items-center justify-center rounded-[10px] border border-[var(--color-border)] text-[14px] font-medium"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandLogo name={link.platform} />
                    {link.label} ↗
                  </span>
                </a>
              ) : (
                <span
                  key={link.label}
                  className="inline-flex h-10 items-center justify-center rounded-[10px] border border-[var(--color-border)] text-[14px] font-medium text-[var(--color-muted-text)]"
                >
                  {link.label}
                </span>
              ),
            )}
          </div>
        </div>
      }
      right={
        <div>
          <PanelHeading>Availability</PanelHeading>
          <div className="px-5 pt-5">
            <div className="inline-flex h-9 items-center rounded-[18px] border border-[var(--color-border)] bg-[var(--color-paper)] px-3 text-[12px]">
              ● Open to internships & roles
            </div>
            <InspectorField label="Working on">MissOut · Design & product</InspectorField>
            {email ? (
              <InspectorField label="Email">
                <a href={`mailto:${email}`} className="hover:underline">
                  {email}
                </a>
              </InspectorField>
            ) : null}
            <p className="mt-8 text-[15px] leading-[23px] text-[var(--color-muted-text)]">
              You can also reach me by email or through the links on the left.
            </p>
          </div>
        </div>
      }
    >
      <main data-comment-section="contact" className="relative overflow-hidden px-5 py-8 md:px-14 md:py-12">
        <PixelCover
          variant="irregular2"
          className="pointer-events-none absolute -right-8 top-6 hidden h-28 w-40 bg-[#dfff69] md:flex"
        >
          <span className="sr-only">Accent shape</span>
        </PixelCover>
        <PixelCover
          variant="irregular1"
          className="pointer-events-none absolute -left-6 bottom-10 hidden h-24 w-32 bg-[#ffd75b] md:flex"
        >
          <span className="sr-only">Accent shape</span>
        </PixelCover>
        <div className="relative">
          <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--canvas-selection)]">
            Contact
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[48px] md:leading-[58px]">
            Let’s work together.
          </h1>
          <p className="mt-3 max-w-[1030px] text-[16px] leading-7 text-[var(--color-muted-text)] md:text-[18px] md:leading-[22px]">
            <span className="md:hidden">Send me a message about a project, opportunity or idea.</span>
            <span className="hidden md:inline">
              Have a project, opportunity or just something to share? Send me a message.
            </span>
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex h-8 items-center rounded-[8px] bg-[#dfff69] px-3 text-[12px] font-medium">
              Internships
            </span>
            <span className="inline-flex h-8 items-center rounded-[8px] bg-[#d9ecff] px-3 text-[12px] font-medium">
              Product design
            </span>
            <span className="inline-flex h-8 items-center rounded-[8px] bg-[#efe4ff] px-3 text-[12px] font-medium">
              Collaborations
            </span>
          </div>
        </div>
        <div className="relative mx-auto mt-8 max-w-[854px] rounded-[16px] border border-[var(--color-border)] bg-white p-4 shadow-[0_8px_17px_#0000000d] md:p-6">
          <span className="absolute -left-1.5 -top-1.5 size-2.5 border border-[var(--canvas-selection)] bg-white" />
          <span className="absolute -right-1.5 -top-1.5 size-2.5 border border-[var(--canvas-selection)] bg-white" />
          <span className="absolute -bottom-1.5 -left-1.5 size-2.5 border border-[var(--canvas-selection)] bg-white" />
          <span className="absolute -bottom-1.5 -right-1.5 size-2.5 border border-[var(--canvas-selection)] bg-white" />
          <ContactForm />
        </div>
      </main>
    </WorkspaceChrome>
  );
}

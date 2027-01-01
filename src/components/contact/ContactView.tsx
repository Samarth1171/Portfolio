import { ContactForm } from "@/components/contact/ContactForm";
import {
  InspectorField,
  PanelHeading,
  PanelRow,
  WorkspaceChrome,
} from "@/components/layout/WorkspaceChrome";
import type { SocialLink } from "@/lib/content";

export function ContactView({ socials }: { socials: SocialLink[] }) {
  const links = [
    { label: "Behance ↗", href: socials.find((link) => link.platform === "behance")?.url },
    { label: "Instagram ↗", href: socials.find((link) => link.platform === "instagram")?.url },
    { label: "X / Twitter ↗", href: socials.find((link) => link.platform === "x")?.url },
  ];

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
                  className="inline-flex h-10 items-center justify-center rounded-[10px] border border-[var(--color-border)] text-[14px] font-medium"
                >
                  {link.label}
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
            <p className="mt-8 text-[15px] leading-[23px] text-[var(--color-muted-text)]">
              You can also reach me by email or through the links on the left.
            </p>
          </div>
        </div>
      }
    >
      <main data-comment-section="contact" className="px-5 py-8 md:px-14 md:py-12">
        <h1 className="font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[48px] md:leading-[58px]">
          Let’s work together.
        </h1>
        <p className="mt-3 max-w-[1030px] text-[16px] leading-7 text-[var(--color-muted-text)] md:text-[18px] md:leading-[22px]">
          <span className="md:hidden">Send me a message about a project, opportunity or idea.</span>
          <span className="hidden md:inline">
            Have a project, opportunity or just something to share? Send me a message.
          </span>
        </p>
        <div className="mx-auto mt-8 max-w-[854px]">
          <ContactForm />
        </div>
      </main>
    </WorkspaceChrome>
  );
}

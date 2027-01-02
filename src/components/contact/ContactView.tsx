"use client";

import { useState } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import type { SocialLink } from "@/lib/content";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteCopy } from "@/lib/copy";

export function ContactView({
  socials,
  email,
}: {
  socials: SocialLink[];
  email: string;
}) {
  const [copied, setCopied] = useState(false);
  const links = [
    { label: "Behance", platform: "behance", href: socials.find((link) => link.platform === "behance")?.url },
    { label: "Instagram", platform: "instagram", href: socials.find((link) => link.platform === "instagram")?.url },
    { label: "X / Twitter", platform: "x", href: socials.find((link) => link.platform === "x")?.url },
  ].filter((link) => link.href);

  return (
    <main data-comment-section="contact" className="mx-auto grid max-w-[1120px] gap-12 px-5 py-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-10 md:py-16">
      <div>
        <p className="font-[family-name:var(--font-mono)] text-[12px] tracking-[0.08em] text-[var(--color-muted-text)]">
          Contact
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-[40px] font-bold leading-[1.05] md:text-[56px]">
          Let’s work together.
        </h1>
        <p className="mt-4 max-w-[36ch] text-[18px] leading-[1.6] text-[var(--color-muted-text)]">
          Send a note about a project, an internship, or an idea.
        </p>

        <div className="mt-8">
          <p className="text-[12px] text-[var(--color-muted-text)]">Email</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a href={`mailto:${email}`} className="text-[18px] font-medium hover:underline">
              {email}
            </a>
            <button
              type="button"
              className="h-9 rounded-[8px] border border-[var(--color-border)] px-3 text-[13px] font-medium hover:bg-[var(--color-paper)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
              onClick={async () => {
                await navigator.clipboard.writeText(email);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1600);
              }}
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-[12px] text-[var(--color-muted-text)]">Elsewhere</p>
          <div className="mt-3 flex flex-col gap-2">
            {links.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  className="inline-flex items-center gap-2 text-[15px] font-medium hover:underline"
                >
                  <BrandLogo name={link.platform} />
                  {link.label}
                </a>
              ) : null,
            )}
          </div>
        </div>

        <dl className="mt-8 grid gap-4">
          <div>
            <dt className="text-[12px] text-[var(--color-muted-text)]">Location</dt>
            <dd className="mt-1 text-[16px]">{siteCopy.location}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-[var(--color-muted-text)]">Availability</dt>
            <dd className="mt-1 inline-flex items-center gap-2 text-[16px]">
              <span className="size-2 rounded-full bg-[#dfff69] ring-1 ring-[var(--color-border)]" />
              {siteCopy.statusValue}
            </dd>
          </div>
        </dl>
      </div>

      <div>
        <ContactForm />
      </div>
    </main>
  );
}

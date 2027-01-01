import { ContactForm } from "@/components/contact/ContactForm";
import { siteCopy } from "@/lib/copy";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_260px]">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[48px]">
          Let’s work together.
        </h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-7 text-[var(--color-muted-text)]">
          <span className="md:hidden">Hiring, collaborating, or just saying hi? Send me a message.</span>
          <span className="hidden md:inline">
            Hiring a product designer, have a project, or just want to say hi? I’d like to hear from
            you.
          </span>
        </p>
        <div className="mt-6">
          <ContactForm />
        </div>
      </div>
      <aside className="h-fit rounded-[16px] border border-[var(--color-border)] p-5">
        <p className="text-[16px] font-semibold">Availability</p>
        <p className="mt-3 text-[14px]">Looking for product design work</p>
        <p className="mt-4 text-[12px] text-[var(--color-muted-text)]">Currently</p>
        <p className="text-[14px]">Co-founder, MissOut</p>
        <p className="mt-4 text-[13px] leading-5 text-[var(--color-muted-text)]">
          You can also find me through the links on the left.
        </p>
        <p className="mt-3 text-[13px] text-[var(--color-muted-text)]">
          {siteCopy.location} · {siteCopy.handle}
        </p>
      </aside>
    </main>
  );
}

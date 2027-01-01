import { Button } from "@/components/ui/Button";
import { siteCopy } from "@/lib/copy";

export const metadata = { title: "About" };

const experience = [
  {
    initials: "M",
    role: "Co-founder",
    org: "MissOut",
    tenure: "[TODO: start month/year] – [TODO: end date or Present]",
    detail:
      "Co-founded a platform where students discover and register for college fest events in Stage, and organisers run events in Backstage.",
  },
  {
    initials: "nC",
    role: "President",
    org: "nCrypt · School tech club",
    tenure: "2024 – 2025",
    detail:
      "This is the club where I began designing, and I served as its president in 2024–25.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-[40px] font-bold md:text-[48px]">
          A little about me.
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-7">
          Hi, I’m Samarth. I’m a second-year student at BITS Design School and co-founder of
          MissOut.
        </p>
        <p className="mt-4 max-w-2xl text-[16px] leading-7 text-[var(--color-muted-text)]">
          I began designing through nCrypt, my school’s tech club. These days I design digital
          products, and I still make graphics, 3D, motion and videos. When I’m away from the
          screen, you’ll sometimes find me painting with acrylic or watercolour.
        </p>
        <p className="mt-4 max-w-2xl text-[16px] leading-7">
          I learn by trying things out. Sometimes that’s a product; sometimes it’s a camera that
          only exists in Blender.
        </p>
        <div className="mt-6 flex h-48 max-w-sm items-center justify-center rounded-[16px] bg-[var(--color-paper)] text-[13px] text-[var(--color-muted-text)]">
          [TODO: portrait and optional caption]
        </div>

        <section className="mt-12">
          <h2 className="text-[28px] font-semibold">Experience</h2>
          <div className="mt-5 divide-y divide-[var(--color-border)]">
            {experience.map((item) => (
              <article key={item.org} className="flex gap-4 py-5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[var(--color-paper)] text-[14px] font-semibold">
                  {item.initials}
                </div>
                <div>
                  <h3 className="text-[18px] font-semibold">{item.role}</h3>
                  <p className="text-[14px]">{item.org}</p>
                  <p className="text-[13px] text-[var(--color-muted-text)]">{item.tenure}</p>
                  <p className="mt-2 text-[14px] leading-6">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-2 text-[13px] text-[var(--color-muted-text)]">
            Paradym · [TODO: exact role] · [TODO: dates] · Contributed to an AI research tool.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-[28px] font-semibold">Skills & tools</h2>
          <SkillGroup title="Digital product" items={["Digital product design", "Hand sketching"]} />
          <SkillGroup
            title="Other creative work"
            items={[
              "Graphic design",
              "3D design",
              "Motion design",
              "Video editing",
              "Acrylic & watercolour",
              "Typography",
            ]}
          />
          <SkillGroup title="Tools I use" items={["Figma", "Illustrator", "Blender", "Photoshop"]} />
        </section>

        <section className="mt-10">
          <h2 className="text-[28px] font-semibold">Education</h2>
          <p className="mt-3 text-[16px] font-medium">BITS Design School</p>
          <p className="text-[14px] text-[var(--color-muted-text)]">Second-year design student.</p>
          <h3 className="mt-6 text-[18px] font-semibold">Recognition</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] leading-6">
            <li>
              1st place, 2024 NSUT IEEE Figma Finesse UI competition, with Surge, co-designed with
              Arnav Verma.
            </li>
            <li>Packaging work featured in Behance’s Graphic Design Gallery, 2025.</li>
            <li>Trance featured on Yanko Design.</li>
          </ul>
        </section>
      </div>

      <aside className="h-fit rounded-[16px] border border-[var(--color-border)] p-5">
        <p className="text-[16px] font-semibold">Profile</p>
        <p className="mt-4 text-[18px] font-semibold">{siteCopy.name}</p>
        <p className="text-[14px] text-[var(--color-muted-text)]">{siteCopy.handle}</p>
        <dl className="mt-4 space-y-3 text-[14px]">
          <div>
            <dt className="text-[12px] text-[var(--color-muted-text)]">Currently</dt>
            <dd>Second year, BITS Design School</dd>
          </div>
          <div>
            <dt className="text-[12px] text-[var(--color-muted-text)]">Role</dt>
            <dd>Co-founder, MissOut</dd>
          </div>
          <div>
            <dt className="text-[12px] text-[var(--color-muted-text)]">Focus</dt>
            <dd>Digital product design</dd>
          </div>
          <div>
            <dt className="text-[12px] text-[var(--color-muted-text)]">Location</dt>
            <dd>{siteCopy.location}</dd>
          </div>
          <div>
            <dt className="text-[12px] text-[var(--color-muted-text)]">Availability</dt>
            <dd>Looking for product design work</dd>
          </div>
        </dl>
        <div className="mt-5">
          <Button href="/contact">{siteCopy.workWithMe}</Button>
        </div>
      </aside>
    </main>
  );
}

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-4">
      <h3 className="text-[14px] font-semibold">{title}</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-[var(--color-border)] px-3 py-1 text-[13px]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

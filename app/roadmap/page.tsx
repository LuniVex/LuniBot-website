import type { Metadata } from "next";
import { Headline } from "@/components/Headline";
import { Enter } from "@/components/Motion";
import { Road, type Stop } from "@/components/Road";
import { DiscordCta, SectionHead } from "@/components/Sections";
import { bots, preview, roadmap, upcoming } from "@/lib/bots";
import { fmtDate } from "@/lib/format";
import { OPENING } from "@/lib/moon";

export const metadata: Metadata = preview(
  "/roadmap",
  "Roadmap · Freehold",
  "The Discord bots Asterhelion has released, the one in testing, and the bots and updates planned next.",
);

/** Released bots by date, then what is in testing, then the plans in the order of data/bots.json. */
const stops: Stop[] = [
  ...[...bots].sort((a, b) => a.released.localeCompare(b.released)).map((b): Stop => ({
    name: b.name, meta: `Released · ${fmtDate(b.released)}`, text: b.tagline, href: `/bots/${b.slug}`, state: "done",
  })),
  ...upcoming.map((b): Stop => ({ name: b.name, meta: `We are here · ${b.stage}`, text: b.tagline, href: `/bots/${b.slug}`, state: "now" })),
  ...roadmap.map((r): Stop => ({
    name: r.name, meta: `${r.stage} · ${r.kind === "new" ? "New bot" : "Update"}`, text: r.text, href: r.slug && `/bots/${r.slug}`, state: "ahead",
  })),
];

export default function Roadmap() {
  return (
    <>
      <section data-moment={OPENING} className="px-5 pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-page">
          <Headline text="Roadmap" className="t-hero max-w-[16ch]" />
          <Enter><p className="t-lead mt-6 max-w-[38ch] text-pretty text-fg-2">What&apos;s out, what we&apos;re testing, and which bots and updates come next. There are no dates, because we don&apos;t have any to promise.</p></Enter>
        </div>
      </section>

      <section id="road" className="scroll-mt-14 px-5 pb-16 md:pb-24">
        <div className="mx-auto max-w-page">
          <SectionHead index="01" of={2} label="The road" title="Where it's going" note="Solid line: done. Dashed: still to come, and the plans can change." />
          <Road stops={stops} />
        </div>
      </section>

      <DiscordCta index="02" />
    </>
  );
}

import type { Metadata } from "next";
import { Pill } from "@/components/Button";
import { GoHome } from "@/components/GoHome";
import { preview, site } from "@/lib/bots";

// Stands in for the company website: when it's live, point the footer link at it and delete this page.
export const metadata: Metadata = {
  ...preview("/asterhelion", `${site.owner} website`, `The ${site.owner} website is being built and will be available soon.`),
  robots: { index: false },
};

const SECONDS = 8;

export default function Company() {
  return (
    <section className="px-5 pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="mx-auto max-w-page">
        <p className="t-small font-mono text-fg-3">{site.owner}</p>
        <h1 className="t-hero mt-3 max-w-[16ch]">Our company website is being built.</h1>
        <p className="t-lead mt-6 max-w-[34ch] text-fg-2">It&apos;ll be up and available soon! We&apos;ll take you back to the home page in {SECONDS} seconds.</p>
        <Pill href="/" size="lg" className="mt-12">Back to the home page</Pill>
        <GoHome seconds={SECONDS} />
      </div>
    </section>
  );
}

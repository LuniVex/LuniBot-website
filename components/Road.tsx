import Link from "next/link";
import { Reveal } from "./Motion";

export interface Stop { name: string; meta: string; text: string; href?: string; state: "done" | "now" | "ahead" }

/** A hairline that is solid where the work is done and dashed where it isn't. Sized by its class. */
function Line({ solid, vertical, className }: { solid: boolean; vertical?: boolean; className: string }) {
  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute overflow-visible ${solid ? "text-fg" : "text-fg-3"} ${className}`}>
      <line x2={vertical ? 0 : "100%"} y2={vertical ? "100%" : 0} stroke="currentColor" strokeDasharray={solid ? undefined : "4 5"} />
    </svg>
  );
}

/** The turn at the end of a row: a quarter circle out, straight down to the next row, a quarter circle back. */
function Bend({ solid, left }: { solid: boolean; left: boolean }) {
  const arc = "absolute left-0 size-10 overflow-visible";
  const stroke = { fill: "none", stroke: "currentColor", strokeDasharray: solid ? undefined : "4 5" };
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute top-2 hidden h-full w-10 md:block ${solid ? "text-fg" : "text-fg-3"} ${left ? "right-full -scale-x-100" : "left-full"}`}>
      <svg viewBox="0 0 40 40" className={`${arc} top-0`}><path d="M0 0a40 40 0 0 1 40 40" {...stroke} /></svg>
      <Line solid={solid} vertical className="left-10 top-10 h-[calc(100%-5rem)] w-px" />
      <svg viewBox="0 0 40 40" className={`${arc} bottom-0`}><path d="M40 0a40 40 0 0 1-40 40" {...stroke} /></svg>
    </div>
  );
}

/**
 * The roadmap as a road: one line that winds through every stop, two to a row, turning back at each end
 * (a straight line down the left on phones). Solid up to the stop in progress, dashed after it. The list
 * stays in order for screen readers; only the columns swap on every other row.
 */
export function Road({ stops }: { stops: Stop[] }) {
  return (
    <ol className="mt-12 md:grid md:grid-flow-row-dense md:grid-cols-2 md:pl-40 md:pr-10">
      {stops.map((s, i) => {
        const back = Math.floor(i / 2) % 2 === 1;
        const first = i % 2 === 0;
        const next = stops[i + 1];
        const onward = !!next && next.state !== "ahead";
        // On a row that runs back, the line over a stop is the road that led to it.
        const across = back ? s.state !== "ahead" : onward;
        return (
          <Reveal as="li" key={s.name} className={`relative pb-12 pl-10 md:pl-0 md:pr-10 ${next ? "md:pb-16" : ""} ${first === back ? "md:col-start-2" : "md:col-start-1"}`}>
            {next && <Line solid={onward} vertical className="left-2 top-2 h-full w-px md:hidden" />}
            {(back || next) && <Line solid={across} className="left-0 top-2 hidden h-px w-full md:block" />}
            {next && !first && <Bend solid={onward} left={back} />}
            <svg viewBox="0 0 16 16" aria-hidden="true" className="absolute left-0 top-0 size-4 overflow-visible">
              {s.state === "now" && <circle cx="8" cy="8" r="12" fill="var(--paper)" stroke="var(--accent)" />}
              <circle cx="8" cy="8" r="6" stroke={s.state === "now" ? "var(--accent)" : "currentColor"}
                fill={s.state === "now" ? "var(--accent)" : s.state === "done" ? "currentColor" : "var(--paper)"} />
            </svg>
            <div className="md:pt-10">
              <p className="t-small font-mono text-fg-3">{s.meta}</p>
              <h3 className="t-h3 mt-1">{s.href ? <Link href={s.href} className="smooth decoration-1 underline-offset-[0.2em] hover:underline">{s.name}</Link> : s.name}</h3>
              <p className="mt-2 max-w-[42ch] text-pretty text-fg-2">{s.text}</p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

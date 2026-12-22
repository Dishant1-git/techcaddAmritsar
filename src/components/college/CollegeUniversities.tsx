"use client";

import { universities } from "@/lib/college-content";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";

/**
 * Logo strip without logos: we have no licensed marks for these
 * universities, so each tile sets the short code as the mark and the full
 * name beneath it. Swap in images here if the marks are cleared later.
 */
export default function CollegeUniversities() {
  return (
    <section
      aria-labelledby="college-universities-heading"
      className="border-b border-line bg-white py-14 lg:py-16"
    >
      <Reveal className="container-page text-center">
        <h2
          id="college-universities-heading"
          className="font-display text-lg font-semibold text-ink sm:text-xl"
        >
          {universities.eyebrow}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted">{universities.body}</p>
      </Reveal>

      <Reveal delay={100} className="mt-10">
        <Marquee
          items={universities.items}
          duration={50}
          hoverSlowFactor={0.2}
          renderItem={(item) => (
            <div className="flex h-24 w-64 items-center gap-4 rounded-2xl border border-line bg-white px-5">
              <span className="font-display grid h-12 min-w-12 shrink-0 place-items-center rounded-xl bg-brand-50 px-2 text-sm font-bold tracking-wide text-brand-700">
                {item.code}
              </span>
              <span className="min-w-0">
                <span className="block text-sm leading-snug font-semibold text-ink">
                  {item.name}
                </span>
                <span className="mt-0.5 block text-xs text-muted">{item.place}</span>
              </span>
            </div>
          )}
        />
      </Reveal>
    </section>
  );
}

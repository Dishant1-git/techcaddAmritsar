import { Quote } from "lucide-react";
import { programmeIntro } from "@/lib/college-content";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

/**
 * What the programme is, beside who runs it. The founding year is set large
 * as the anchor of the right column so the shared-objective quote reads as
 * the conclusion of that history rather than a floating slogan.
 */
export default function CollegeIntro() {
  return (
    <Section
      id="programme"
      eyebrow={programmeIntro.eyebrow}
      heading={programmeIntro.heading}
    >
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted">
          {programmeIntro.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={120} className="flex flex-col gap-6">
          <div className="rounded-2xl border border-line bg-brand-50/40 p-7">
            <span className="font-display text-5xl font-semibold text-brand-600 sm:text-6xl">
              {programmeIntro.founded}
            </span>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {programmeIntro.foundedBody}
            </p>
          </div>

          <figure className="relative overflow-hidden rounded-2xl bg-ink p-7 text-white">
            <Quote className="absolute top-5 right-5 size-10 text-white/10" aria-hidden="true" />
            <figcaption className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
              {programmeIntro.quoteLabel}
            </figcaption>
            <blockquote className="font-display mt-3 text-xl leading-snug font-semibold text-balance">
              {programmeIntro.quote}
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}

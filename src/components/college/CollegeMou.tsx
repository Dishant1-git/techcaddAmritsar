import { ShieldCheck } from "lucide-react";
import { mou } from "@/lib/college-content";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

export default function CollegeMou() {
  return (
    <Section
      id="mou"
      eyebrow={mou.eyebrow}
      heading={mou.heading}
      body={mou.body}
      dark
    >
      <Reveal delay={80} className="mt-8 flex max-w-3xl gap-3 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 ring-inset">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-gold-300" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-white/65">{mou.disclaimer}</p>
      </Reveal>

      <Reveal delay={120}>
        <p className="mt-12 text-sm font-semibold text-white">{mou.lead}</p>
      </Reveal>

      <ol className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {mou.items.map((item, i) => (
          <Reveal
            as="li"
            key={item}
            delay={(i % 3) * 60}
            className="flex gap-4 bg-ink p-6 transition-colors duration-300 hover:bg-ink-soft"
          >
            <span className="font-display text-sm font-semibold text-gold-300">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-sm leading-relaxed text-white/80">{item}</span>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

import { whyItMatters } from "@/lib/college-content";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

export default function CollegeWhyMatters() {
  return (
    <Section
      id="why-it-matters"
      eyebrow={whyItMatters.eyebrow}
      heading={whyItMatters.heading}
      body={whyItMatters.body}
      centered
      className="bg-brand-50/40"
    >
      <Reveal delay={80}>
        <p className="mt-10 text-center text-sm font-semibold text-ink">{whyItMatters.lead}</p>
      </Reveal>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {whyItMatters.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={(i % 3) * 90}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_18px_40px_-18px_rgb(37_99_235/0.35)]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 w-0 bg-gradient-to-r from-brand-500 to-accent transition-all duration-500 group-hover:w-full"
            />
            <span className="font-display text-sm font-semibold text-brand-600">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display mt-4 text-lg font-semibold text-ink">{item.title}</h3>
            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{item.body}</p>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={120}>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted">
          {whyItMatters.closing}
        </p>
      </Reveal>
    </Section>
  );
}

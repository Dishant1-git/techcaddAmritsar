import { CircleCheck } from "lucide-react";
import { whyTechcadd } from "@/lib/college-content";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

export default function CollegeBenefits() {
  return (
    <Section
      id="why-techcadd"
      eyebrow={whyTechcadd.eyebrow}
      heading={whyTechcadd.heading}
      body={whyTechcadd.body}
      centered
    >
      <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
        {whyTechcadd.items.map((item, i) => (
          <Reveal
            as="li"
            key={item}
            delay={(i % 2) * 70}
            className="flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4 text-sm font-medium text-ink"
          >
            <CircleCheck className="size-5 shrink-0 text-brand-600" aria-hidden="true" />
            {item}
          </Reveal>
        ))}
      </ul>

      <Reveal delay={120}>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted">
          {whyTechcadd.closing}
        </p>
      </Reveal>
    </Section>
  );
}

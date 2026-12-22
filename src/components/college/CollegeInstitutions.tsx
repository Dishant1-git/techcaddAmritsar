import { Building2 } from "lucide-react";
import { institutions } from "@/lib/college-content";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

export default function CollegeInstitutions() {
  return (
    <Section
      id="institutions"
      eyebrow={institutions.eyebrow}
      heading={institutions.heading}
      body={institutions.body}
      centered
    >
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {institutions.items.map((item, i) => (
          <Reveal
            as="li"
            key={`${item.name}-${item.place}`}
            delay={(i % 4) * 60}
            className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Building2 className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm leading-snug font-semibold text-ink">{item.name}</span>
              <span className="mt-0.5 block text-xs text-muted">{item.place}</span>
            </span>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={100} className="mx-auto mt-14 max-w-3xl text-center">
        <p className="text-sm font-semibold text-ink">{institutions.recordsLead}</p>
        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {institutions.records.map((name) => (
            <li
              key={name}
              className="rounded-full bg-brand-50 px-4 py-1.5 text-sm text-brand-700 ring-1 ring-brand-100 ring-inset"
            >
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm leading-relaxed text-muted">{institutions.closing}</p>
      </Reveal>
    </Section>
  );
}

import { Check } from "lucide-react";
import { programmes } from "@/lib/college-content";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

/**
 * Seven long-form formats as stacked rows rather than cards: each one carries
 * two paragraphs, a list and small print, which a card grid would crush.
 * On large screens the number and title stick beside their own copy so the
 * reader keeps their place while scrolling through a long row.
 */
export default function CollegeProgrammes() {
  const total = String(programmes.items.length).padStart(2, "0");

  return (
    <Section
      id="programmes"
      eyebrow={programmes.eyebrow}
      heading={programmes.heading}
      body={programmes.body}
      className="scroll-mt-16"
    >
      <ol className="mt-14 divide-y divide-line border-y border-line">
        {programmes.items.map((item, i) => {
          const number = String(i + 1).padStart(2, "0");
          return (
            <Reveal
              as="li"
              key={item.title}
              className="grid gap-6 py-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14 lg:py-14"
            >
              <div className="lg:sticky lg:top-28 lg:self-start">
                <span className="font-display text-sm font-semibold text-brand-600">
                  {number} <span className="text-muted">/ {total}</span>
                </span>
                <h3 className="font-display mt-3 text-2xl leading-tight font-semibold text-balance text-ink sm:text-[1.7rem]">
                  {item.title}
                </h3>
              </div>

              <div>
                <div className="space-y-4 text-base leading-relaxed text-muted">
                  {item.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>

                {item.options && (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {item.options.map((option) => (
                      <div
                        key={option.title}
                        className="rounded-2xl border border-line bg-brand-50/40 p-5"
                      >
                        <h4 className="font-display text-base font-semibold text-ink">
                          {option.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{option.body}</p>
                      </div>
                    ))}
                  </div>
                )}

                {item.list && (
                  <div className="mt-6 rounded-2xl border border-line p-6">
                    <h4 className="text-xs font-semibold tracking-[0.18em] text-gold-500 uppercase">
                      {item.list.label}
                    </h4>
                    <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {item.list.items.map((entry) => (
                        <li key={entry} className="flex gap-2.5 text-sm text-ink">
                          <Check className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
                          {entry}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.note && (
                  <p className="mt-5 border-l-2 border-brand-200 pl-4 text-sm leading-relaxed text-muted italic">
                    {item.note}
                  </p>
                )}
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}

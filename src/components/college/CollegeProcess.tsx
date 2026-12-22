import { howItWorks } from "@/lib/college-content";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

/**
 * Five steps in a row, tied together by one hairline. Below `lg` the steps
 * stack and the line is dropped — five columns are too narrow for the copy.
 */
export default function CollegeProcess() {
  return (
    <Section
      id="how-it-works"
      eyebrow={howItWorks.eyebrow}
      heading={howItWorks.heading}
      body={howItWorks.body}
      centered
      className="bg-brand-50/40"
    >
      <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
        <span
          aria-hidden="true"
          className="absolute top-5 right-[10%] left-[10%] hidden h-px bg-line lg:block"
        />

        {howItWorks.steps.map((step, i) => (
          <Reveal as="li" key={step.number} delay={i * 90} className="relative flex flex-col items-center text-center">
            <span className="font-display relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
              {step.number}
            </span>
            <span className="mt-4 text-xs font-semibold tracking-[0.14em] text-gold-500 uppercase">
              Step {i + 1}
            </span>
            <h3 className="font-display mt-2 text-base font-semibold text-ink">
              {step.title}
            </h3>
            <p className="mt-2 max-w-[17rem] text-sm leading-relaxed text-muted">
              {step.body}
            </p>
          </Reveal>
        ))}
      </ol>

      <Reveal delay={120}>
        <p className="mx-auto mt-14 max-w-2xl text-center text-sm leading-relaxed text-muted">
          {howItWorks.closing}
        </p>
      </Reveal>
    </Section>
  );
}

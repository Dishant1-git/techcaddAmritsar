import Image from "next/image";
import { Quote } from "lucide-react";
import { collegeLeader } from "@/lib/college-content";
import { Eyebrow } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

export default function CollegeLeader() {
  return (
    <section
      id="leadership"
      aria-labelledby="college-leader-heading"
      className="border-y border-line bg-brand-50/40 py-20 lg:py-28"
    >
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <figure className="mx-auto max-w-sm overflow-hidden rounded-3xl border border-line bg-white">
            <div className="relative aspect-[4/5]">
              <Image
                src={collegeLeader.photo}
                alt={collegeLeader.name}
                fill
                sizes="(min-width: 1024px) 24rem, 90vw"
                className="object-cover"
              />
            </div>
            <figcaption className="p-5 text-center">
              <span className="font-display block text-lg font-semibold text-ink">
                {collegeLeader.name}
              </span>
              <span className="mt-0.5 block text-sm text-muted">{collegeLeader.role}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal className="flex flex-col gap-4">
            <Eyebrow>{collegeLeader.subheading}</Eyebrow>
            <h2
              id="college-leader-heading"
              className="font-display text-3xl leading-[1.12] font-semibold text-ink sm:text-4xl"
            >
              {collegeLeader.heading}
            </h2>
          </Reveal>

          <Reveal delay={80} className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            {collegeLeader.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={120} className="mt-10">
            <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              {collegeLeader.womenHeading}
            </h3>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              {collegeLeader.womenParagraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={160}>
            <figure className="relative mt-10 overflow-hidden rounded-2xl bg-ink p-7 text-white sm:p-8">
              <Quote className="absolute top-6 right-6 size-12 text-white/10" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
                {collegeLeader.quoteLabel}
              </span>
              <blockquote className="font-display mt-4 text-lg leading-snug font-semibold text-balance sm:text-xl">
                “{collegeLeader.quote}”
              </blockquote>
              <figcaption className="mt-5 text-sm text-white/55">
                — {collegeLeader.name}, {collegeLeader.role}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Mail, Phone, UserRound } from "lucide-react";
import { partnerCta } from "@/lib/college-content";
import { Eyebrow } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";

/**
 * Enquiry block, targeted by the hero's "Partner with" CTA via `#enquire`.
 * There is no form here on purpose: the contact page owns the enquiry form,
 * so this block lists what to send and hands off to it.
 */
export default function CollegePartnerCta() {
  const { contact } = partnerCta;

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="scroll-mt-24 bg-brand-50/40 py-20 lg:py-28"
    >
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="flex flex-col gap-4">
          <Eyebrow>{partnerCta.eyebrow}</Eyebrow>
          <h2
            id="enquire-heading"
            className="font-display text-3xl leading-[1.12] font-semibold text-ink sm:text-4xl lg:text-5xl"
          >
            {partnerCta.heading}
          </h2>
          <div className="mt-2 space-y-4 text-base leading-relaxed text-muted">
            {partnerCta.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="rounded-3xl border border-line bg-white p-7 sm:p-9">
          <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
            {partnerCta.formHeading}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{partnerCta.formBody}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={partnerCta.primaryCta.href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-7 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/25"
            >
              <Phone className="size-4" aria-hidden="true" />
              {partnerCta.primaryCta.label}
            </a>
            <Link
              href={partnerCta.secondaryCta.href}
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-ink ring-1 ring-line ring-inset transition-all duration-300 hover:-translate-y-0.5 hover:ring-brand-600"
            >
              {partnerCta.secondaryCta.label}
            </Link>
          </div>

          <dl className="mt-8 space-y-4 border-t border-line pt-7 text-sm">
            <div className="flex items-start gap-3">
              <dt className="sr-only">Contact</dt>
              <UserRound className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
              <dd>
                <span className="block font-semibold text-ink">{contact.name}</span>
                <span className="text-muted">{contact.role}</span>
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <dt className="sr-only">Email</dt>
              <Mail className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
              <dd>
                <a href={`mailto:${contact.email}`} className="text-ink hover:text-brand-600">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-3">
              <dt className="sr-only">Phone</dt>
              <Phone className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
              <dd>
                <a href={contact.phoneHref} className="text-ink hover:text-brand-600">
                  {contact.phone}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

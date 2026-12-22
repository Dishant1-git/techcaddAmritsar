import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { collegeHero } from "@/lib/college-content";
import Reveal from "@/components/ui/Reveal";

/**
 * Dark opener addressed to a placement or training cell rather than a
 * student: the heading names the programme, the CTAs jump to the enquiry
 * block and the programme list further down the page, and the stat
 * row sits directly in the hero rather than in a floating card, so it reads
 * as one continuous claim instead of a separate proof panel.
 */
export default function CollegeHero() {
  return (
    <section
      data-cursor="light"
      aria-labelledby="college-hero-heading"
      className="relative isolate overflow-hidden bg-ink pt-32 pb-16 text-white lg:pt-40 lg:pb-20"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/90 via-ink/85 to-brand-700/55" />
        <div className="animate-trace circuit-texture absolute inset-0 opacity-[0.24]" />
        <div className="dot-matrix absolute inset-0 opacity-[0.05]" />
        <div className="animate-grid-pan grid-overlay absolute inset-0 opacity-30" />
        <div className="animate-aurora-a absolute -top-[26%] -left-40 size-[40rem] rounded-full bg-brand-600/25 blur-[130px] will-change-transform" />
        <div className="animate-aurora-b absolute -right-40 bottom-[-30%] size-[34rem] rounded-full bg-accent/40 blur-[130px] will-change-transform" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-page">
        <Reveal>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-white/40">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <ChevronRight className="size-3" aria-hidden="true" />
              <li aria-current="page" className="text-white/70">
                College Partnerships
              </li>
            </ol>
          </nav>
        </Reveal>

        <Reveal delay={60} className="mt-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3.5 py-1.5 text-xs font-medium tracking-[0.14em] uppercase ring-1 ring-white/15 ring-inset backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-brand-400" aria-hidden="true" />
            {collegeHero.eyebrow}
          </span>
        </Reveal>

        <Reveal delay={120}>
          <h1
            id="college-hero-heading"
            className="font-display mt-6 max-w-3xl text-4xl leading-[1.06] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            <span className="text-white/35">{collegeHero.headingPre} </span>
            {collegeHero.headingBold}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="font-display mt-5 max-w-2xl text-lg font-medium text-gold-300 sm:text-xl">
            {collegeHero.tagline}
          </p>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/55 lg:text-lg">
            {collegeHero.body}
          </p>
        </Reveal>

        <Reveal delay={220} className="mt-8 flex flex-wrap gap-3">
          <a
            href={collegeHero.primaryCta.href}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-600 px-7 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/25"
          >
            {collegeHero.primaryCta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href={collegeHero.secondaryCta.href}
            className="inline-flex h-12 items-center justify-center rounded-full bg-white/8 px-7 text-sm font-medium text-white ring-1 ring-white/20 ring-inset backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/12"
          >
            {collegeHero.secondaryCta.label}
          </a>
        </Reveal>

        <Reveal delay={240}>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-10 sm:grid-cols-4 sm:gap-x-10">
            {collegeHero.stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-display text-3xl font-semibold sm:text-4xl">
                  {stat.value}
                </dd>
                <dt className="mt-1.5 text-sm text-white/50">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

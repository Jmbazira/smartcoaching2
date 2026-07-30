import Image from 'next/image'
import { letsTalk } from './data'
import { ScrollLink } from './scroll-link'

/* Closing "Let's Talk" CTA over the supplied pitch photo. */
export function LetsTalk() {
  const { badge, lede, cta, smallPrint } = letsTalk

  return (
    <section id="lets-talk" className="relative overflow-hidden">
      <Image
        src="/images/figma/lets-talk.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      {/*
        Scrim. The source photo is already monochrome and low-key, so this is
        lighter than the stand-in needed — enough to hold text contrast while
        leaving the two figures readable. The vertical fade blends the band into
        the sections above and below rather than banding hard at the edges.
      */}
      <div className="absolute inset-0 bg-[rgba(19,19,19,0.82)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#131313] via-transparent to-[#131313]" />

      <div className="sc-container relative flex flex-col items-center py-32 text-center">
        <span className="rounded-full border border-border-strong px-5 py-2 text-xs font-bold uppercase leading-3 tracking-[1.2px] text-primary">
          {badge}
        </span>

        <h2 className="mt-10 font-display text-[90px] uppercase leading-[90px] tracking-[1.8px] text-foreground">
          Let&apos;s <span className="text-primary">Talk</span>
        </h2>

        <p className="mt-8 max-w-[760px] text-lg leading-[28.8px] text-muted-foreground">{lede}</p>

        <ScrollLink
          href={cta.href}
          className="mt-10 inline-flex items-center gap-3 rounded-lg bg-primary px-10 py-5 font-display text-2xl uppercase leading-7 text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {cta.label}
          <Image src="/images/figma/icon-arrow-cta.svg" alt="" aria-hidden width={15} height={15} />
        </ScrollLink>

        <p className="mt-10 max-w-[520px] text-sm leading-6 text-subtle">{smallPrint}</p>
      </div>
    </section>
  )
}

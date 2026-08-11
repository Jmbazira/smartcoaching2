import Image from 'next/image'
import { cn } from '@/lib/utils'
import { letsTalk } from './data'
import type { VariantContent } from './content'
import { ScrollLink } from './scroll-link'
import { buttonVariants } from '@/components/ui/buttons'

type ClosingContent = NonNullable<VariantContent['closing']>

/* Closing "Let's Talk" CTA over the supplied pitch photo. */
export function LetsTalk({ content }: { content?: ClosingContent }) {
  const { badge, lede, cta, smallPrint } = letsTalk

  return (
    <section id="lets-talk" className="relative overflow-hidden">
      <Image
        src="/images/figma/lets-talk-training.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover object-[center_30%]"
      />
      {/*
        Scrim. The source photo is a bright, sunny, full-colour shot, so it needs
        more darkening than a low-key image would — white and yellow text has to
        stay legible over a pale blue sky. object-position favours the upper
        third because the photo is portrait (1200x1600) in a wide band, so a
        centred crop would land on grass rather than the players.
      */}
      <div className="absolute inset-0 bg-[rgba(19,19,19,0.82)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#131313] via-transparent to-[#131313]" />

      <div className="sc-container relative flex flex-col items-center py-20 text-center lg:py-32">
        <span className="rounded-full border border-border-strong px-5 py-2 text-xs font-bold uppercase leading-3 tracking-[1.2px] text-primary">
          {badge}
        </span>

        <h2 className="mt-10 sc-heading text-foreground">
          {content?.heading ? (
            <>
              {content.heading.lead}{' '}
              <span className="text-primary">{content.heading.accent}</span>
            </>
          ) : (
            <>
              Let&apos;s <span className="text-primary">Talk</span>
            </>
          )}
        </h2>

        <p className="mt-8 max-w-[760px] text-lg leading-[28.8px] text-muted-foreground">
          {content?.body ?? lede}
        </p>

        <ScrollLink
          href={cta.href}
          className={cn(buttonVariants(), 'mt-10')}
        >
          {content?.cta ?? cta.label}
          <Image src="/images/figma/icon-arrow-cta.svg" alt="" aria-hidden width={15} height={15} />
        </ScrollLink>

        <p className="mt-10 max-w-[520px] text-sm leading-6 text-subtle">{smallPrint}</p>
      </div>
    </section>
  )
}

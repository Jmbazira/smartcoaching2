import Image from 'next/image'
import { cn } from '@/lib/utils'
import { seeDifferentlyFeatures } from './data'
import type { VariantContent } from './content'

type BenefitsContent = NonNullable<VariantContent['benefits']>

/*
 * Figma: See The Game Differently (2518:10427).
 * This frame is uniformly scaled to 0.876x in the file, so its type and
 * spacing land on fractional pixels (63.063 = 72 * 0.876, 14.014 = 16 * 0.876,
 * 7.007 = 8 * 0.876 ...). The rendered values are reproduced here so the
 * section matches the design; the card treatment is genuinely different from
 * Core Services (#1a1a1a with a circular icon chip, not #1c1b1b).
 */
export function SeeDifferently({ content }: { content?: BenefitsContent }) {
  const features = content?.items ?? seeDifferentlyFeatures

  return (
    <section
      id="differently"
      className="relative overflow-hidden bg-background py-14 sm:py-24"
    >
      {/* Ambient yellow glow behind the image column (2518:10481) */}
      <div className="pointer-events-none absolute left-[5.59%] right-[46.15%] top-1/2 h-[800px] -translate-y-1/2 rounded-full bg-[rgba(255,212,0,0.05)] blur-[60px]" />

      <div className="sc-container relative flex flex-col items-center gap-14 lg:flex-row">
        {/* Left: 3:4 cinematic image with a bottom fade (2518:10429) */}
        <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden rounded-[7px]">
          <Image
            src="/images/figma/differently.jpg"
            alt="Goalkeeper preparing to make a save during a match"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[rgba(19,19,19,0)] to-[rgba(19,19,19,0)]" />
        </div>

        {/* Right: heading, lede, 5-card grid (2518:10433) */}
        <div className="flex w-full flex-1 flex-col justify-center">
          <h2 className="pb-[21px] sc-heading text-foreground">
            {content?.heading ? (
              <>
                {content.heading.lead}
                <br />
                <span className="text-primary">{content.heading.accent}</span>
              </>
            ) : (
              <>
                See the game
                <br />
                <span className="text-primary">Differently.</span>
              </>
            )}
          </h2>

          {/*
            The client's copy for this section is a bullet list with no
            introductory line, so the lede is only rendered when there is one.
          */}
          {content ? (
            content.lede && (
              <p className="max-w-[504.5px] text-lg leading-[28px] text-[rgba(229,226,225,0.8)]">
                {content.lede}
              </p>
            )
          ) : (
            <p className="max-w-[504.5px] text-lg leading-[28px] text-[rgba(229,226,225,0.8)]">
              We don&apos;t just watch matches. We break every phase of play into actionable
              insights that help players improve faster and perform at a higher level.
            </p>
          )}

          <div className="mt-[21px] grid grid-cols-1 gap-[21px] sm:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.title}
                className={cn(
                  'flex flex-col gap-[7px] rounded-[7px] border-[0.876px] border-border bg-[#1a1a1a] p-[21.9px]',
                  feature.wide && 'sm:col-span-2',
                )}
              >
                <span className="flex size-[42px] shrink-0 items-center justify-center rounded-full border-[0.876px] border-border-subtle bg-surface">
                  <Image
                    src={feature.icon.src}
                    alt=""
                    aria-hidden
                    width={feature.icon.width}
                    height={feature.icon.height}
                  />
                </span>
                <h3 className="pt-[7px] font-display text-[20px] leading-[28px] text-foreground">
                  {feature.title}
                </h3>
                <p className="text-base leading-[24px] text-[rgba(229,226,225,0.6)]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

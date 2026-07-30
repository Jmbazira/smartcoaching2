import Image from 'next/image'
import { cn } from '@/lib/utils'
import { developmentPaths } from './data'
import { Accent, SectionHeading } from './section-heading'
import { ScrollLink } from './scroll-link'

/*
 * "Choose the right development path" — service tiers.
 * Supplied as a design image rather than a Figma node, so sizing follows the
 * established tokens (Bebas headings, #1c1b1b cards, 12px radii) rather than
 * measured values. Option 02 is the highlighted tier.
 */
export function DevelopmentPath() {
  return (
    <section id="paths" className="relative overflow-hidden bg-background py-24">
      <div className="sc-container flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="sc-eyebrow uppercase text-primary">How to work with us</p>
          <SectionHeading>
            Choose the right
            <br />
            <Accent>Development path.</Accent>
          </SectionHeading>
          <p className="max-w-[480px] text-base leading-6 text-muted-foreground">
            Whether you&apos;re looking for a one-off performance review or ongoing development, we
            offer flexible ways to work together. Explore the option that best suits your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {developmentPaths.map((path) => (
            <article
              key={path.option}
              className={cn(
                'relative flex flex-col rounded-xl border bg-[#1c1b1b] p-8',
                path.recommended
                  ? 'border-primary shadow-[0px_0px_40px_0px_rgba(255,212,0,0.08)] lg:-mt-3'
                  : 'border-border',
              )}
            >
              {path.recommended && (
                <span className="absolute -top-3 right-6 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase leading-4 tracking-[1.2px] text-primary-foreground">
                  Recommended
                </span>
              )}

              <p
                className={cn(
                  'sc-eyebrow uppercase',
                  path.recommended ? 'text-primary' : 'text-subtle',
                )}
              >
                {path.option}
              </p>
              <h3 className="mt-4 font-display text-[32px] uppercase leading-[38.4px] text-foreground">
                {path.title}
              </h3>
              <p className="mt-3 text-base leading-6 text-muted-foreground">{path.description}</p>

              <ul className="mt-6 flex flex-col gap-3">
                {path.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-base leading-6 text-foreground">
                    <Image
                      src="/images/figma/icon-check.svg"
                      alt=""
                      aria-hidden
                      width={18}
                      height={18}
                      className="shrink-0"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              {/*
                Only the recommended tier has an action in sprint 1. mt-auto is
                kept on all three so the cards stay equal height and the button
                sits at the bottom rather than floating mid-card.
              */}
              <div className="mt-auto pt-8">
                {path.cta && (
                  <ScrollLink
                    href={path.cta.href}
                    className="flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-6 py-4 font-display text-xl uppercase leading-7 text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {path.cta.label}
                    <Image
                      src="/images/figma/icon-arrow-cta.svg"
                      alt=""
                      aria-hidden
                      width={15}
                      height={15}
                    />
                  </ScrollLink>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

import Image from 'next/image'
import { cn } from '@/lib/utils'
import { caseStudies, journeySteps } from './data'
import { Accent, SectionHeading } from './section-heading'

/*
 * Figma: Real Players. Real Progress. (2518:10791).
 * Three always-open case-study cards — the design has no modal, so the old
 * overlay behaviour is gone and this is a server component.
 */
export function CaseStudies() {
  return (
    <section id="case-studies" className="relative overflow-hidden bg-background py-24">
      {/* Ambient radial glow (2518:10793) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_50%,rgba(255,212,0,0.08)_0%,rgba(255,212,0,0)_60%)]" />

      <div className="sc-container relative flex flex-col items-center gap-20">
        <header className="flex max-w-[768px] flex-col items-center gap-[22.9px]">
          <SectionHeading align="center">
            Real players. <Accent>Real progress.</Accent>
          </SectionHeading>
          <p className="text-center text-lg leading-[28.8px] text-muted-foreground">
            Every player follows a different journey, but each begins with understanding the game
            through professional analysis.
          </p>
        </header>

        <div className="flex flex-wrap justify-center gap-8">
          {caseStudies.map((study) => (
            <article
              key={study.name}
              className="flex w-[362.66px] max-w-full flex-col overflow-hidden rounded-xl border border-border bg-[#1a1a1a]"
            >
              <div className="relative h-72 border-b border-border">
                <Image
                  src={study.image}
                  alt={study.name}
                  fill
                  sizes="363px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-[rgba(26,26,26,0)]" />
              </div>

              <div className="flex flex-1 flex-col p-8">
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-[32px] uppercase leading-[38.4px] tracking-[0.64px] text-foreground">
                    {study.name}
                  </h3>
                  <p className="text-xs font-bold uppercase leading-3 tracking-[1.2px] text-accent">
                    {study.role}
                  </p>
                </div>

                <div className="relative pb-8 pt-4">
                  <Image
                    src="/images/figma/icon-quote.svg"
                    alt=""
                    aria-hidden
                    width={17}
                    height={12}
                    className="absolute left-[-4px] top-[18px]"
                  />
                  <blockquote className="pl-6 text-base italic leading-6 text-muted-foreground">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Development journey timeline (2518:10821) */}
                <div className="flex flex-col gap-4 pb-8">
                  <p className="text-xs font-bold uppercase leading-3 tracking-[1.2px] text-muted-foreground">
                    Development Journey
                  </p>
                  <div className="relative flex flex-col gap-4">
                    <span className="absolute bottom-2 left-[3px] top-2 w-px bg-[rgba(255,255,255,0.1)]" />
                    {journeySteps.map((step, i) => {
                      const isLast = i === journeySteps.length - 1
                      return (
                        <div key={step} className="relative flex items-center gap-4">
                          <span
                            className={cn(
                              'size-2 shrink-0 rounded-full',
                              isLast
                                ? 'bg-primary shadow-[0px_0px_10px_0px_rgba(255,212,0,0.5)]'
                                : 'border border-border-strong bg-[#353534]',
                            )}
                          />
                          <span
                            className={cn(
                              'text-xs font-bold uppercase leading-3 tracking-[1.2px]',
                              isLast ? 'text-accent' : 'text-foreground',
                            )}
                          >
                            {step}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Result chips (2518:10842) */}
                <div className="mt-auto flex flex-col items-start gap-2 border-t border-border-subtle pt-[25px]">
                  {study.results.map((result) => (
                    <span
                      key={result.label}
                      className="inline-flex h-7 items-center gap-2 border border-border-subtle bg-background px-[13px]"
                    >
                      <Image
                        src={result.icon.src}
                        alt=""
                        aria-hidden
                        width={result.icon.width}
                        height={result.icon.height}
                      />
                      <span className="text-xs font-bold uppercase leading-3 tracking-[1.2px] text-foreground">
                        {result.label}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

import Image from 'next/image'
import { Accent, SectionHeading } from './section-heading'
import { qualityPillars, statBreakdown } from './data'
import type { VariantContent } from './content'

type AddOnContent = NonNullable<VariantContent['addOn']>

/*
 * Figma: The Quality of Our Work (2518:10482).
 * This frame is scaled 1.2578x in the file (90.563 = 72 * 1.2578, 20.125 =
 * 16 * 1.2578), so its heading is genuinely larger than the other sections'.
 * The left column is a faux analyst dashboard built from primitives; the radar
 * is the same exported chart used in the Process section, scaled up.
 */
export function Quality({ content }: { content?: AddOnContent }) {
  return (
    <section id="quality" className="bg-background py-14 sm:py-24">
      <div className="sc-container flex flex-col items-center gap-20">
        <div className="flex flex-col items-center">
          <SectionHeading
            align="center"
            className="pb-[30px] sc-heading"
          >
            {content?.heading ? (
              <>
                {content.heading.lead} <Accent>{content.heading.accent}</Accent>
              </>
            ) : (
              <>
                The <Accent>Quality</Accent> of our work
              </>
            )}
          </SectionHeading>
          <p className="max-w-[900px] text-center text-lg leading-[28px] text-[rgba(229,226,225,0.8)]">
            {content?.lede ??
              "We don't just watch games and give opinions. Every analysis we deliver is built using the same structured methodology trusted across professional football environments."}
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-[89px] lg:grid-cols-2">
          <AnalystWorkspace />
          <EliteAnalysis content={content} />
        </div>
      </div>
    </section>
  )
}

/* Left column: Dashboard Showcase (2518:10492) */
function AnalystWorkspace() {
  return (
    <div className="flex flex-col gap-[30px] rounded-[15px] border-[1.258px] border-border-subtle bg-surface p-5 sm:p-8 lg:p-[41.5px]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b-[1.258px] border-border-subtle pb-[21.4px]">
        <p className="text-base font-bold leading-[24px] text-primary">
          ANALYST WORKSPACE v2.0
        </p>
        <div className="flex gap-[10px]">
          <span className="size-[10px] rounded-full bg-[rgba(255,255,255,0.2)]" />
          <span className="size-[10px] rounded-full bg-[rgba(255,255,255,0.2)]" />
          <span className="size-[10px] rounded-full bg-[rgba(255,255,255,0.2)]" />
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-[30px]">
        {/* Statistical breakdown (2518:10502) */}
        <div className="relative w-full flex-1 rounded-md sm:min-w-[280px] border border-border-subtle bg-[#1c1b1b] p-[26px]">
          <p className="font-display text-base leading-[23px] tracking-[1px] text-[rgba(229,226,225,0.6)]">
            STATISTICAL BREAKDOWN
          </p>
          <div className="relative mt-9">
            {/* Vertical gridlines behind the bars (2518:10503-10507) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[131px] justify-between">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="w-px bg-white/10" />
              ))}
            </div>
            <div className="relative flex flex-col gap-[7px]">
              {statBreakdown.map((row) => (
                <div key={row.label}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm leading-[20px] text-[rgba(229,226,225,0.8)]">
                      {row.label}
                    </span>
                    <span className="text-sm leading-[20px] text-primary">{row.value}</span>
                  </div>
                  <div className="h-3 rounded-[3px] bg-primary" style={{ width: row.barWidth }} />
                </div>
              ))}
            </div>
            <div className="mt-2 flex justify-between text-[5px] text-primary">
              {['0', '25', '50', '75', '100'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Performance radar (2518:10542) */}
        <div className="flex h-[232px] w-full flex-col sm:w-[192px] items-center justify-center rounded-[10px] border-[1.258px] border-border-subtle bg-[#1c1b1b] px-[21.4px] py-[34px]">
          <p className="w-full text-base font-bold sm:w-[138px] leading-[21px] text-[rgba(229,226,225,0.6)]">
            PERFORMANCE RADAR
          </p>
          <Image
            src="/images/figma/chart-radar.svg"
            alt=""
            aria-hidden
            width={132.635}
            height={125.868}
          />
        </div>
      </div>

      {/* Video analysis frame (2518:10547) */}
      <div className="relative flex h-[200px] items-center lg:h-[290px] justify-center overflow-hidden rounded-[10px] border-[1.259px] border-border bg-[#2a2a2a]">
        <Image
          src="/images/figma/icon-play-lg.svg"
          alt=""
          aria-hidden
          width={37.734}
          height={37.734}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.6)] to-[rgba(0,0,0,0)]" />
        <div className="absolute inset-x-5 bottom-[44px] flex items-end justify-between">
          <div className="flex flex-col gap-[5px]">
            <p className="text-[10px] font-bold leading-[16px] text-primary">
              TACTICAL ANNOTATION
            </p>
            <p className="text-xs leading-[16px] text-white">
              Phase 3: Defensive Transition
            </p>
          </div>
          <span className="h-[5px] w-[60px] bg-primary" />
        </div>
      </div>
    </div>
  )
}

/* Right column: Elite Content (2518:10558) */
function EliteAnalysis({ content }: { content?: AddOnContent }) {
  const pillars = content?.items ?? qualityPillars

  return (
    <div className="flex flex-col gap-[40.25px]">
      <div className="flex flex-col gap-[20.14px]">
        <h3 className="font-display text-[32px] uppercase leading-[38px] text-foreground">
          {content?.listHeading ?? 'Built for elite analysis'}
        </h3>
        {!content && (
          <p className="text-base leading-[24px] text-[rgba(229,226,225,0.8)]">
            Every report combines professional video review, performance metrics and tactical
            observations into one clear development plan.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-[30.19px]">
        {pillars.map((pillar) => (
          <div key={pillar.title} className="flex items-start gap-[20.13px]">
            <Image
              src="/images/figma/icon-check.svg"
              alt=""
              aria-hidden
              width={25.156}
              height={25.156}
              className="shrink-0"
            />
            <div>
              <p className="text-base font-semibold leading-[24px] text-foreground">
                {pillar.title}
              </p>
              <p className="text-sm leading-[20px] text-[rgba(229,226,225,0.6)]">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Trust callout (2518:10590) */}
      <div className="mt-[40.25px] flex flex-col gap-[10px] rounded-r-[10px] border-l-[5.031px] border-primary bg-[#2a2a2a] py-[30.19px] pl-[35.2px] pr-[30.19px]">
        <p className="text-base font-bold leading-[24px] text-primary">
          PROFESSIONAL STANDARD.
        </p>
        <p className="text-base italic leading-[24px] text-[rgba(229,226,225,0.9)]">
          &ldquo;Our reports follow the same structured analytical workflow used throughout elite
          football performance environments.&rdquo;
        </p>
      </div>
    </div>
  )
}

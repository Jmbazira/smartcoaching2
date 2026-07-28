import Image from 'next/image'
import { Accent, SectionHeading } from './section-heading'
import { qualityPillars, statBreakdown } from './data'

/*
 * Figma: The Quality of Our Work (2518:10482).
 * This frame is scaled 1.2578x in the file (90.563 = 72 * 1.2578, 20.125 =
 * 16 * 1.2578), so its heading is genuinely larger than the other sections'.
 * The left column is a faux analyst dashboard built from primitives; the radar
 * is the same exported chart used in the Process section, scaled up.
 */
export function Quality() {
  return (
    <section id="quality" className="bg-background py-[120.75px]">
      <div className="sc-container flex flex-col items-center gap-[120.75px]">
        <div className="flex flex-col items-center">
          <SectionHeading
            align="center"
            className="pb-[30px] text-[90.56px] leading-[90.56px] tracking-[1.81px]"
          >
            The <Accent>Quality</Accent> of our work
          </SectionHeading>
          <p className="max-w-[900px] text-center text-[22.64px] leading-[36.79px] text-[rgba(229,226,225,0.8)]">
            We don&apos;t just watch games and give opinions. Every analysis we deliver is built
            using the same structured methodology trusted across professional football
            environments.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-[89px] lg:grid-cols-2">
          <AnalystWorkspace />
          <EliteAnalysis />
        </div>
      </div>
    </section>
  )
}

/* Left column: Dashboard Showcase (2518:10492) */
function AnalystWorkspace() {
  return (
    <div className="flex flex-col gap-[30px] rounded-[15px] border-[1.258px] border-border-subtle bg-surface p-[41.5px]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b-[1.258px] border-border-subtle pb-[21.4px]">
        <p className="text-[20.13px] font-bold leading-[30.19px] text-primary">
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
        <div className="relative min-w-[280px] flex-1 rounded-md border border-border-subtle bg-[#1c1b1b] p-[26px]">
          <p className="font-display text-[20.13px] leading-[23px] tracking-[1px] text-[rgba(229,226,225,0.6)]">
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
                    <span className="text-sm leading-[25.16px] text-[rgba(229,226,225,0.8)]">
                      {row.label}
                    </span>
                    <span className="text-sm leading-[25.16px] text-primary">{row.value}</span>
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
        <div className="flex h-[232px] w-[192px] flex-col items-center justify-center rounded-[10px] border-[1.258px] border-border-subtle bg-[#1c1b1b] px-[21.4px] py-[34px]">
          <p className="w-[138px] text-[20.13px] font-bold leading-[21px] text-[rgba(229,226,225,0.6)]">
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
      <div className="relative flex h-[290px] items-center justify-center overflow-hidden rounded-[10px] border-[1.259px] border-border bg-[#2a2a2a]">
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
            <p className="text-[12.58px] font-bold leading-[18.87px] text-primary">
              TACTICAL ANNOTATION
            </p>
            <p className="text-[15.09px] leading-[20.13px] text-white">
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
function EliteAnalysis() {
  return (
    <div className="flex flex-col gap-[40.25px]">
      <div className="flex flex-col gap-[20.14px]">
        <h3 className="font-display text-[40.25px] uppercase leading-[48.3px] text-foreground">
          Built for elite analysis
        </h3>
        <p className="text-[20.13px] leading-[32.7px] text-[rgba(229,226,225,0.8)]">
          Every report combines professional video review, performance metrics and tactical
          observations into one clear development plan.
        </p>
      </div>

      <div className="flex flex-col gap-[30.19px]">
        {qualityPillars.map((pillar) => (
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
              <p className="text-[20.13px] font-semibold leading-[30.19px] text-foreground">
                {pillar.title}
              </p>
              <p className="text-[17.61px] leading-[25.16px] text-[rgba(229,226,225,0.6)]">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Trust callout (2518:10590) */}
      <div className="mt-[40.25px] flex flex-col gap-[10px] rounded-r-[10px] border-l-[5.031px] border-primary bg-[#2a2a2a] py-[30.19px] pl-[35.2px] pr-[30.19px]">
        <p className="text-[20.13px] font-bold leading-[30.19px] text-primary">
          PROFESSIONAL STANDARD.
        </p>
        <p className="text-[20.13px] italic leading-[30.19px] text-[rgba(229,226,225,0.9)]">
          &ldquo;Our reports follow the same structured analytical workflow used throughout elite
          football performance environments.&rdquo;
        </p>
      </div>
    </div>
  )
}

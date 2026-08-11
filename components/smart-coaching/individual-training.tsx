import { Dumbbell } from 'lucide-react'
import { Accent, SectionHeading } from './section-heading'
import { ebtTiers, trainingModules } from './data'

/*
 * Lucide has no football-pitch glyph, and the nearest candidates (Goal, Target)
 * read as a target rather than a pitch. Drawn to match the design's icon:
 * pitch outline, halfway line, centre circle, and a goal area at each end.
 */
function PitchIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="1" y="1" width="22" height="14" rx="1.5" />
      <line x1="12" y1="1" x2="12" y2="15" />
      <circle cx="12" cy="8" r="2.5" />
      <path d="M1 5.5h2.75v5H1" />
      <path d="M23 5.5h-2.75v5H23" />
    </svg>
  )
}

/*
 * "Individual 1-to-1 Performance Training" — UK pages only, all three roles.
 *
 * Two delivery modules on the left, the EBT Triangle on the right, and a
 * closing note tying the two together. Styled with the established tokens:
 * the card treatment matches Core Services and the heading uses the shared
 * sc-heading scale, with the accent falling mid-heading on "1-to-1".
 */
export function IndividualTraining() {
  return (
    <section
      id="training"
      className="relative overflow-hidden border-t border-border-subtle bg-background py-14 sm:py-24"
    >
      {/* Ambient glow behind the triangle, mirroring the other sections. */}
      <div className="pointer-events-none absolute right-[8%] top-1/2 size-[520px] max-w-full -translate-y-1/2 rounded-full bg-[rgba(255,212,0,0.04)] blur-[70px]" />

      <div className="sc-container relative flex flex-col gap-12 lg:gap-16">
        <header className="flex flex-col gap-6">
          <span className="sc-eyebrow w-fit rounded-full border border-border-strong px-5 py-2 text-primary">
            Smart Coaching / Individual Module
          </span>

          {/* Wide enough to keep the headline on one line at desktop, as designed. */}
          <SectionHeading className="max-w-[1120px]">
            Individual <Accent>1-to-1</Accent> Performance Training
          </SectionHeading>

          <p className="max-w-[660px] text-lg leading-[28px] text-muted-foreground">
            Tailored coaching programmes designed around your game. Every session is structured,
            evidence-based, and built to develop the complete player.
          </p>
        </header>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: the two delivery modules, plus the closing note. */}
          <div className="flex flex-col gap-6">
            {trainingModules.map((module) => (
              <article
                key={module.number}
                className="flex flex-col gap-3 rounded-xl border border-border bg-[#1c1b1b] p-5 lg:p-[25px]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-xs font-bold leading-3 tracking-[1.2px] text-accent">
                    {module.number}
                  </span>
                  {module.icon === 'pitch' ? (
                    <PitchIcon className="h-4 w-6 shrink-0 text-primary" />
                  ) : (
                    <Dumbbell className="size-5 shrink-0 text-primary" aria-hidden />
                  )}
                </div>

                <h3 className="sc-card-title pt-2 text-foreground">{module.title}</h3>
                <p className="text-base leading-6 text-muted-foreground">{module.description}</p>
              </article>
            ))}

            <div className="mt-2 flex flex-col gap-4">
              <span aria-hidden className="h-px w-28 bg-border-strong" />
              <p className="max-w-[560px] text-base leading-6 text-muted-foreground">
                Every session targets at least two pillars of the EBT Triangle — ensuring balanced,
                measurable development across all areas of your game.
              </p>
            </div>
          </div>

          {/* Right: the EBT Triangle. */}
          <EbtTriangle />
        </div>
      </div>
    </section>
  )
}

/*
 * Drawn as one SVG rather than a div stack so the band dividers land exactly on
 * the triangle's edges and the outcome labels stay aligned to their band at
 * every width — the widths are computed from the triangle's own geometry:
 * half-width at any y is (y - apexY) / height * baseHalfWidth.
 */
function EbtTriangle() {
  const APEX_Y = 20
  const BASE_Y = 480
  const CENTRE_X = 240
  const BASE_HALF = 220

  const halfAt = (y: number) => ((y - APEX_Y) / (BASE_Y - APEX_Y)) * BASE_HALF

  /* Two dividers split the triangle into three roughly equal bands. */
  const dividers = [173, 327]

  /* Band centres, bottom-up, to match ebtTiers order. */
  const bandLabelY = [455, 300, 140]
  const sideLabelY = [415, 262, 118]

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 660 520"
        className="h-auto w-full"
        role="img"
        aria-label="The EBT Triangle: Execution builds the action, Time adds pressure, Fatigue maintains quality."
      >
        <path
          d={`M ${CENTRE_X} ${APEX_Y} L ${CENTRE_X + BASE_HALF} ${BASE_Y} L ${CENTRE_X - BASE_HALF} ${BASE_Y} Z`}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth={3}
        />

        {dividers.map((y) => (
          <line
            key={y}
            x1={CENTRE_X - halfAt(y)}
            y1={y}
            x2={CENTRE_X + halfAt(y)}
            y2={y}
            stroke="var(--color-primary)"
            strokeWidth={2}
          />
        ))}

        {ebtTiers.map((tier, i) => (
          <g key={tier.tier}>
            <text
              x={CENTRE_X}
              y={bandLabelY[i]}
              textAnchor="middle"
              className="font-display uppercase"
              fontSize={28}
              fill="#ffffff"
            >
              {tier.tier}
            </text>
            <text
              x={BASE_HALF + CENTRE_X + 30}
              y={sideLabelY[i]}
              className="font-sans font-bold uppercase"
              fontSize={15}
              letterSpacing="1"
              fill="var(--color-muted-foreground)"
            >
              {tier.side}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

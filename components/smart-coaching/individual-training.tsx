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
 * Lucide's Dumbbell sits on a diagonal; the design's is a horizontal barbell —
 * two plates on a central bar with a nub outside each. Drawn to match, in the
 * same stroke idiom as PitchIcon above.
 */
function BarbellIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M1 5.5v5" />
      <rect x="3.5" y="2.5" width="3.5" height="11" rx="1" />
      <path d="M7 8h10" />
      <rect x="17" y="2.5" width="3.5" height="11" rx="1" />
      <path d="M23 5.5v5" />
    </svg>
  )
}

/*
 * "Individual 1-to-1 Performance Training" — UK pages only, all three roles.
 *
 * Two delivery modules on the left; the EBT Triangle and its closing note on
 * the right. Card treatment and type come from the established tokens.
 */
export function IndividualTraining() {
  return (
    <section
      id="training"
      className="relative overflow-hidden border-t border-border-subtle bg-background py-14 sm:py-24"
    >
      {/* Ambient glow behind the triangle, mirroring the other sections. */}
      <div className="pointer-events-none absolute right-[8%] top-1/2 size-[520px] max-w-full -translate-y-1/2 rounded-full bg-[rgba(255,212,0,0.04)] blur-[70px]" />

      <div className="sc-container relative flex flex-col gap-12">
        <header className="flex flex-col gap-6 lg:gap-0">
          <span className="sc-eyebrow w-fit rounded-full border border-border-strong px-5 py-2 uppercase text-primary">
            Smart Coaching / Individual Module
          </span>

          {/*
            The design breaks the headline after "1-to-1", so the break is
            explicit rather than left to the container width — otherwise it
            moves as the viewport changes.
          */}
          <SectionHeading className="max-w-[820px] text-white lg:mt-[45px]">
            Individual <Accent>1-to-1</Accent>
            <br />
            Performance Training
          </SectionHeading>

          <p className="max-w-[660px] text-lg leading-[28px] text-muted-foreground lg:mt-5">
            Tailored coaching programmes designed around your game. Every session is structured,
            evidence-based, and built to develop the complete player.
          </p>
        </header>

        {/*
          Not a 50/50 split. Measured off the design frame (1610 wide, 1312
          container): the card column is 537 and the triangle column 649, with
          a 126 gutter. The proportion matters beyond looks — at 537 the card
          body wraps onto the same three lines as the design.
        */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[537fr_649fr] lg:gap-[126px]">
          {/* Left: the two delivery modules. */}
          <div className="flex flex-col gap-6 lg:gap-[38px]">
            {trainingModules.map((module) => (
              <article
                key={module.number}
                /* 324px each in the design, which is taller than the content
                   needs — hence the explicit floor rather than letting the
                   triangle column dictate the height. */
                className="flex flex-col gap-3 rounded-xl border border-border bg-[#1c1b1b] p-5 lg:min-h-[324px] lg:flex-1 lg:bg-[#2a2a2a] lg:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-xs font-bold leading-3 tracking-[1.2px] text-primary">
                    {module.number}
                  </span>
                  {module.icon === 'pitch' ? (
                    <PitchIcon className="h-4 w-6 shrink-0 text-primary lg:h-6 lg:w-9" />
                  ) : (
                    <BarbellIcon className="h-4 w-6 shrink-0 text-primary lg:h-6 lg:w-9" />
                  )}
                </div>

                {/*
                  Measured off the design rather than reusing sc-card-title,
                  which is 32px at this breakpoint. Cap height and string width
                  disagreed on the size until tracking was allowed for: 26px at
                  0.02em fits both (cap 19.5 against the design's 19.5-20, and
                  163px against 162.5 for "ON-PITCH COACHING"). Same 0.02em the
                  section headings carry. White, not the foreground cream.
                */}
                <h3 className="sc-card-title pt-2 text-white lg:text-[26px] lg:leading-[31.2px] lg:tracking-[0.02em]">
                  {module.title}
                </h3>
                <p className="text-base leading-6 text-muted-foreground lg:text-[13px] lg:leading-[20.4px] lg:text-[rgba(229,226,225,0.6)]">
                  {module.description}
                </p>
              </article>
            ))}
          </div>

          {/* Right: the EBT Triangle, then the closing note beneath it. */}
          <div className="flex flex-col items-center gap-8 lg:gap-[25px]">
            <EbtTriangle />

            <div className="flex flex-col items-center gap-4 lg:gap-[18px]">
              <span aria-hidden className="h-px w-36 bg-border-strong lg:h-0.5 lg:w-[120px] lg:bg-[#2b2b2b]" />
              <p className="max-w-[560px] text-center text-base leading-6 text-muted-foreground lg:leading-[26px]">
                Every session on-pitch targets at least one pillar of the EBT Triangle — ensuring
                balanced, measurable development across all areas of your game.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/*
 * The EBT Triangle: one pyramid sliced into three separated bands.
 *
 * Every edge is derived from the pyramid's own geometry — half-width at any y
 * is (y - APEX_Y) / HEIGHT * BASE_HALF — so the bands stay on the same implied
 * silhouette and the gaps read as cuts through a single shape rather than three
 * unrelated blocks.
 *
 * Bands run top-down here, so ebtTiers (stored bottom-up) is reversed.
 */
const APEX_Y = 10
const BASE_Y = 530
const CENTRE_X = 330
const BASE_HALF = 325

const halfAt = (y: number) => ((y - APEX_Y) / (BASE_Y - APEX_Y)) * BASE_HALF

/* topY / bottomY per band, with a 25-unit gap between each. */
const BANDS = [
  { topY: APEX_Y, bottomY: 181, tierY: 127, sideY: 155 },
  { topY: 206, bottomY: 340, tierY: 286, sideY: 316 },
  { topY: 365, bottomY: BASE_Y, tierY: 463, sideY: 495 },
]

function bandPath(topY: number, bottomY: number) {
  const bottomHalf = halfAt(bottomY)

  /* The top band is a triangle — its top edge has zero width. */
  if (topY === APEX_Y) {
    return `M ${CENTRE_X} ${APEX_Y} L ${CENTRE_X + bottomHalf} ${bottomY} L ${CENTRE_X - bottomHalf} ${bottomY} Z`
  }

  const topHalf = halfAt(topY)
  return `M ${CENTRE_X - topHalf} ${topY} L ${CENTRE_X + topHalf} ${topY} L ${CENTRE_X + bottomHalf} ${bottomY} L ${CENTRE_X - bottomHalf} ${bottomY} Z`
}

function EbtTriangle() {
  /* Stored bottom-up; drawn top-down. */
  const tiers = [...ebtTiers].reverse()

  return (
    <svg
      viewBox="0 0 660 545"
      className="h-auto w-full max-w-[560px] lg:max-w-[649px]"
      role="img"
      aria-label="The EBT Triangle: Execution builds the action, Time adds pressure, Fatigue maintains quality."
    >
      {BANDS.map((band, i) => {
        const isBase = i === BANDS.length - 1
        /* Intensity builds toward Execution: the base band is solid brand
           yellow with dark type, as designed. */
        const fill = isBase ? 'var(--color-primary)' : i === 1 ? '#2b2b2b' : '#1f1f1f'
        const tierFill = isBase ? 'var(--color-primary-foreground)' : '#ffffff'
        const sideFill = isBase
          ? 'var(--color-primary-foreground)'
          : 'var(--color-muted-foreground)'

        return (
          <g key={tiers[i].tier}>
            <path
              d={bandPath(band.topY, band.bottomY)}
              fill={fill}
              stroke="var(--color-primary)"
              strokeWidth={2}
            />
            <text
              x={CENTRE_X}
              y={band.tierY}
              textAnchor="middle"
              className="font-display uppercase"
              fontSize={30}
              fill={tierFill}
            >
              {tiers[i].tier}
            </text>
            <text
              x={CENTRE_X}
              y={band.sideY}
              textAnchor="middle"
              className="font-sans font-bold uppercase"
              fontSize={14}
              letterSpacing="1"
              fill={sideFill}
            >
              {tiers[i].side}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

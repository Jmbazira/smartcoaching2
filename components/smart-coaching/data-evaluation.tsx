import { BarChart3, ClipboardList, Database } from 'lucide-react'
import { agencyEvalCards, type AgencyEvalCard } from './data'
import { Accent, SectionHeading } from './section-heading'

/*
 * "Player Profiling & Player Data Evaluation Services" — both agency pages.
 *
 * Three cards, each closing with a different proof device: plain metrics,
 * labelled bars, and a trajectory line.
 *
 * Copy and structure follow the supplied design; the type scale, container and
 * palette do not, deliberately. That artwork is drawn on its own grid — a
 * 1211.5 container against this site's 1312, neutral #aaa body text against the
 * warm #d0c6ab used everywhere else, and a #1a1a1a ground against #131313 — so
 * reproducing its measurements would leave this one section off the rhythm of
 * every section around it. The tokens win; the words are the design's.
 */
export function DataEvaluation() {
  return (
    <section
      id="data-evaluation"
      className="relative overflow-hidden border-t border-border-subtle bg-background py-14 sm:py-24"
    >
      <div className="sc-container relative flex flex-col gap-12 lg:gap-16">
        <header className="flex flex-col items-center gap-6 text-center">
          <span className="sc-eyebrow text-primary">
            For Sports Agencies &amp; Representatives
          </span>

          <SectionHeading align="center" className="max-w-[980px] text-white">
            Player Profiling &amp;
            <br />
            Player <Accent>Data Evaluation</Accent> Services
          </SectionHeading>

          <p className="max-w-[840px] text-lg leading-[28px] text-muted-foreground">
            We provide agencies with objective, data-driven player profiles and performance
            evaluations — giving you the evidence you need for negotiations, scouting decisions, and
            client development.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {agencyEvalCards.map((card) => (
            <EvalCard key={card.number} card={card} />
          ))}
        </div>

        {/* Closing trust line, ruled off from the cards as in the design. */}
        <div className="flex flex-col items-center gap-3 border-t border-border-subtle pt-10 text-center">
          <p className="font-display text-2xl uppercase leading-7 text-white sm:text-[28px] sm:leading-8">
            Trusted by <span className="text-primary">Agencies</span> representing players across
            Europe
          </p>
          <p className="text-base leading-6 text-muted-foreground">
            Professional-grade analytics. Delivered with clarity and confidentiality.
          </p>
        </div>
      </div>
    </section>
  )
}

function CardIcon({ icon }: { icon: AgencyEvalCard['icon'] }) {
  const className = 'size-6 shrink-0 text-primary'
  if (icon === 'chart') return <BarChart3 className={className} aria-hidden />
  if (icon === 'profile') return <ClipboardList className={className} aria-hidden />
  return <Database className={className} aria-hidden />
}

function EvalCard({ card }: { card: AgencyEvalCard }) {
  return (
    /* Items stretch so all three cards stay the same height. */
    <article className="flex h-full flex-col gap-3 rounded-xl border border-border bg-[#1c1b1b] p-5 lg:p-[25px]">
      <div className="flex items-start justify-between gap-4">
        <CardIcon icon={card.icon} />
        <span className="text-xs font-bold leading-3 tracking-[1.2px] text-primary">
          {card.number}
        </span>
      </div>

      <h3 className="sc-card-title pt-2 text-foreground">{card.title}</h3>
      <p className="text-base leading-6 text-muted-foreground">{card.description}</p>

      {/* The proof device is pushed to the bottom of the card. */}
      <div className="mt-auto pt-6">
        {card.metrics && (
          <dl className="flex flex-col">
            {card.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-baseline justify-between gap-4 border-t border-border-subtle py-3 last:pb-0"
              >
                <dt className="text-sm leading-5 text-muted-foreground">{metric.label}</dt>
                <dd className="text-sm font-bold leading-5 text-primary">{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {card.bars && (
          <div className="flex flex-col gap-3">
            {card.bars.map((bar) => (
              <div key={bar.label} className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm leading-5 text-muted-foreground">{bar.label}</span>
                  <span className="text-sm font-bold leading-5 text-foreground">{bar.value}</span>
                </div>
                <div className="h-1.5 w-full rounded-sm bg-[#3a3939]">
                  <div
                    className="h-full rounded-sm bg-primary"
                    style={{ width: `${bar.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {card.trajectory && (
          <div className="flex flex-col gap-4 rounded-lg border border-border-subtle bg-background p-4">
            <p className="text-[10px] font-bold uppercase leading-3 tracking-[1.2px] text-muted-foreground">
              {card.trajectory.label}
            </p>
            <svg
              viewBox="0 0 252 68"
              className="h-16 w-full"
              role="img"
              aria-label="Performance trajectory rising steadily year to date."
            >
              <polyline
                points={card.trajectory.points}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </article>
  )
}

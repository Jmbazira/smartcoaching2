'use client'

import { useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  ATHLETE_SPRITE,
  allAthletes,
  athletePositionGroups,
  normalisePosition,
  type Athlete,
} from './data'

/*
 * "All Athletes" roster panel.
 *
 * Expands inline beneath the featured grid rather than opening as an overlay —
 * the brief was that the page extends, and inline keeps the roster in the
 * document for crawlers and avoids trapping focus in a dialog.
 */
export function AllAthletes({ id, onClose }: { id?: string; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [position, setPosition] = useState('all')
  const headingRef = useRef<HTMLHeadingElement>(null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allAthletes.filter((athlete) => {
      const matchesName = !q || athlete.name.toLowerCase().includes(q)
      const matchesPosition =
        position === 'all' || normalisePosition(athlete.position) === position
      return matchesName && matchesPosition
    })
  }, [query, position])

  return (
    <section
      id={id}
      aria-labelledby="all-athletes-heading"
      className="rounded-2xl border border-border bg-[#1a1a1a] p-5 sm:p-8 lg:p-10"
    >
      <header className="flex items-start justify-between gap-6">
        <div>
          <h3
            ref={headingRef}
            id="all-athletes-heading"
            tabIndex={-1}
            className="sc-heading text-white"
          >
            All Athletes
          </h3>
          <p className="mt-2 max-w-[640px] text-base leading-6 text-muted-foreground">
            Browse our complete roster of elite football talents analyzed by smart athletic
            coaching.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close the athlete roster"
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border-strong text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <X className="size-4" aria-hidden />
        </button>
      </header>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative flex w-full items-center sm:max-w-[320px]">
          <span className="sr-only">Search athletes</span>
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3 size-4 text-subtle"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search athletes..."
            className="w-full rounded-md border border-border-strong bg-background py-2.5 pl-9 pr-3 text-sm leading-5 text-foreground placeholder:text-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </label>

        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="whitespace-nowrap">Position:</span>
          <select
            value={position}
            onChange={(event) => setPosition(event.target.value)}
            className="rounded-md border border-border-strong bg-background px-3 py-2.5 text-sm leading-5 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <option value="all">All Positions</option>
            {athletePositionGroups.map((group) => (
              <option key={group.key} value={group.key}>
                {group.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-xs font-bold uppercase leading-3 tracking-[1.2px] text-subtle">
        {visible.length} of {allAthletes.length} athletes
      </p>

      {visible.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visible.map((athlete) => (
            <AthleteCard key={athlete.name} athlete={athlete} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-base leading-6 text-muted-foreground">
          No athletes match that search.
        </p>
      )}
    </section>
  )
}

/*
 * Portraits are cells of one sprite sheet, addressed with the standard
 * percentage technique: background-size scales the sheet so one cell fills the
 * box, and background-position picks the cell as a fraction of the leftover
 * space. Expressed in percentages it stays correct at any rendered size.
 */
function AthleteCard({ athlete }: { athlete: Athlete }) {
  const { src, imageWidth, imageHeight, cellWidth, cellHeight } = ATHLETE_SPRITE

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-[#141414] transition-colors hover:border-primary">
      <div
        role="img"
        aria-label={athlete.name}
        className="w-full bg-[#201f1f] bg-no-repeat"
        style={{
          aspectRatio: `${cellWidth} / ${cellHeight}`,
          backgroundImage: `url(${src})`,
          backgroundSize: `${(imageWidth / cellWidth) * 100}% ${(imageHeight / cellHeight) * 100}%`,
          backgroundPosition: `${(athlete.x / (imageWidth - cellWidth)) * 100}% ${
            (athlete.y / (imageHeight - cellHeight)) * 100
          }%`,
        }}
      />
      <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5 sm:px-4 sm:pb-4 sm:pt-3">
        <h4 className="font-display text-base uppercase leading-5 text-white sm:text-lg sm:leading-6">
          {athlete.name}
        </h4>
        <p className={cn('mt-1 text-xs leading-4 text-muted-foreground')}>{athlete.position}</p>
      </div>
    </article>
  )
}

'use client'

import { ATHLETE_SPRITE, type Athlete } from './data'

/*
 * A roster athlete's card.
 *
 * Deliberately identical to the featured PlayerCard in surface, radius, type
 * and ratio: when the roster opens these are appended into the same grid, so
 * the eight featured players and the wider roster read as one gallery rather
 * than two lists with a seam between them.
 *
 * Portraits are cells of one sprite sheet, addressed with the standard
 * percentage technique — background-size scales the sheet so a single cell
 * fills the box, background-position picks the cell as a fraction of the
 * leftover space. In percentages it holds at any rendered size.
 *
 * The cell is 275x268 and the box is square, so the portrait is scaled by
 * ~2.6% on one axis. That is imperceptible, and matching the featured cards
 * exactly matters more than the fraction of a percent of distortion.
 */
export function AthleteCard({ athlete }: { athlete: Athlete }) {
  const { src, imageWidth, imageHeight, cellWidth, cellHeight } = ATHLETE_SPRITE

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-[#1a1a1a]">
      <div
        role="img"
        aria-label={athlete.name}
        className="aspect-square w-full bg-[#1c1b1b] bg-no-repeat"
        style={{
          backgroundImage: `url(${src})`,
          backgroundSize: `${(imageWidth / cellWidth) * 100}% ${(imageHeight / cellHeight) * 100}%`,
          backgroundPosition: `${(athlete.x / (imageWidth - cellWidth)) * 100}% ${
            (athlete.y / (imageHeight - cellHeight)) * 100
          }%`,
        }}
      />

      {/* Grid items stretch, so all cards stay equal height. */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5 sm:px-5 sm:pb-5 sm:pt-4">
        <h3 className="font-display text-base uppercase leading-5 text-white sm:text-2xl sm:leading-7">
          {athlete.name}
        </h3>
        <p className="mt-1 text-[10px] font-bold leading-3 tracking-[1.2px] text-muted-foreground sm:text-xs">
          {athlete.position}
        </p>
      </div>
    </article>
  )
}

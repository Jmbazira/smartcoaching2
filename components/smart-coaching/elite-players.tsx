'use client'

import { useState } from 'react'
import Image from 'next/image'
import { elitePlayers, type ElitePlayer } from './data'
import type { VariantContent } from './content'

type SocialProofContent = NonNullable<VariantContent['socialProof']>

/*
 * "Trusted by Elite Players".
 *
 * Desktop is unchanged: a uniform 4x2 grid of all eight players.
 *
 * On mobile the eight full-width cards ran to roughly four screen-heights, for
 * what is a supporting trust signal rather than core content. Two mobile-only
 * changes: a 2-column grid, and only the first four shown until asked for. That
 * takes the section from ~3400px to ~850px without dropping anyone.
 *
 * The design includes a "View all athletes" button and a "View Stats" link on
 * each card. Both are omitted until there is somewhere for them to lead: a
 * control that looks actionable but does nothing is worse than no control, and
 * screen readers announce it as interactive either way. Reinstate them together
 * with an /athletes route.
 */
const MOBILE_PREVIEW_COUNT = 4

export function ElitePlayers({ content }: { content?: SocialProofContent }) {
  const [expanded, setExpanded] = useState(false)
  const hiddenCount = elitePlayers.length - MOBILE_PREVIEW_COUNT

  return (
    <section id="players" className="relative overflow-hidden bg-background py-14 sm:py-24">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="size-[800px] max-w-full rounded-full bg-[rgba(255,212,0,0.05)] opacity-70 blur-[75px]" />
      </div>

      <div className="sc-container relative flex flex-col gap-8 sm:gap-20">
        <header className="flex flex-col items-start gap-4 sm:gap-6">
          <div className="max-w-[672px]">
            <h2 className="sc-heading text-white">
              {content?.heading ? (
                <>
                  {content.heading.lead}{' '}
                  <span className="text-primary">{content.heading.accent}</span>
                </>
              ) : (
                <>
                  Trusted by <span className="text-primary">Elite Players</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-base leading-6 text-muted-foreground sm:mt-4 sm:text-lg sm:leading-[28.8px]">
              Top-tier athletes rely on our analytics to refine their performance and gain a
              competitive edge on the pitch.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {elitePlayers.map((player, i) => (
            <PlayerCard
              key={player.name}
              player={player}
              /* Past the preview count, hidden on mobile only until expanded. */
              hiddenOnMobile={!expanded && i >= MOBILE_PREVIEW_COUNT}
            />
          ))}
        </div>

        {hiddenCount > 0 && !expanded && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="w-full rounded-lg border border-border-strong px-6 py-3.5 text-sm font-bold uppercase tracking-[1.2px] text-white transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:hidden"
          >
            View all {elitePlayers.length} athletes
          </button>
        )}
      </div>
    </section>
  )
}

function PlayerCard({
  player,
  hiddenOnMobile,
}: {
  player: ElitePlayer
  hiddenOnMobile: boolean
}) {
  return (
    <article
      className={[
        'flex flex-col overflow-hidden rounded-xl border border-border bg-[#1a1a1a]',
        hiddenOnMobile ? 'hidden sm:flex' : '',
      ].join(' ')}
    >
      <div className="relative aspect-square bg-[#1c1b1b]">
        {player.image ? (
          <Image
            src={player.image}
            alt={player.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top"
          />
        ) : (
          <PortraitPlaceholder name={player.name} />
        )}
      </div>

      {/* Grid items stretch, so all cards stay equal height. */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5 sm:px-5 sm:pb-5 sm:pt-4">
        {/*
          Names run long ("Ngal'ayel Mukau") and the card is half-width on a
          phone, so the title steps down instead of wrapping mid-name.
        */}
        <h3 className="font-display text-base uppercase leading-5 text-white sm:text-2xl sm:leading-7">
          {player.name}
        </h3>
        <p className="mt-1 text-[10px] font-bold leading-3 tracking-[1.2px] text-muted-foreground sm:text-xs">
          {player.position}
        </p>
      </div>
    </article>
  )
}

/* Stand-in until a portrait is supplied — deliberately obvious. */
function PortraitPlaceholder({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 bg-[#201f1f]">
      <span className="font-display text-4xl leading-none text-white/25 sm:text-5xl">
        {initials}
      </span>
      <span className="text-[10px] font-bold uppercase leading-3 tracking-[1.2px] text-white/20">
        Photo to follow
      </span>
    </div>
  )
}

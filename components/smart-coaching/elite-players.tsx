import Image from 'next/image'
import { elitePlayers, type ElitePlayer } from './data'

/*
 * "Trusted by Elite Players" — uniform 4x2 grid.
 *
 * Rebuilt from a supplied design (the previous Figma node was deleted when the
 * file was restructured, so values follow the established tokens rather than
 * measured ones). "View all athletes" and "View Stats" are rendered as
 * non-interactive labels: the design includes them, but there is nowhere for
 * them to lead until a player-stats page exists, and a control that announces
 * itself as actionable while doing nothing is an accessibility failure.
 */
export function ElitePlayers() {
  return (
    <section id="players" className="relative overflow-hidden bg-background py-24">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="size-[800px] rounded-full bg-[rgba(255,212,0,0.05)] opacity-70 blur-[75px]" />
      </div>

      <div className="sc-container relative flex flex-col gap-20">
        <header className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-[672px]">
            <h2 className="font-display text-5xl uppercase leading-[52.8px] tracking-[1.2px] text-white">
              Trusted by <span className="text-primary">Elite Players</span>
            </h2>
            <p className="mt-4 text-lg leading-[28.8px] text-muted-foreground">
              Top-tier athletes rely on our analytics to refine their performance and gain a
              competitive edge on the pitch.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border-strong px-[25px] py-[13px] text-xs font-bold uppercase leading-3 tracking-[1.2px] text-white">
            View all athletes
            <Image
              src="/images/figma/icon-arrow.svg"
              alt=""
              aria-hidden
              width={10.667}
              height={10.667}
            />
          </span>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {elitePlayers.map((player) => (
            <PlayerCard key={player.name} player={player} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PlayerCard({ player }: { player: ElitePlayer }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-[#1a1a1a]">
      <div className="relative aspect-square bg-[#1c1b1b]">
        {player.image ? (
          <Image
            src={player.image}
            alt={player.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-top"
          />
        ) : (
          <PortraitPlaceholder name={player.name} />
        )}
      </div>

      {/* Fixed-height text block so all eight cards align exactly */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <h3 className="font-display text-2xl uppercase leading-7 text-white">{player.name}</h3>
        <p className="mt-1 text-xs font-bold leading-3 tracking-[1.2px] text-muted-foreground">
          {player.position}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-border pt-3">
          <span className="text-xs font-bold leading-3 tracking-[1.2px] text-primary">
            View Stats
          </span>
          <Image
            src="/images/figma/icon-arrow-sm.svg"
            alt=""
            aria-hidden
            width={9.333}
            height={9.333}
          />
        </div>
      </div>
    </article>
  )
}

/* Stand-in until the remaining portraits are supplied — deliberately obvious. */
function PortraitPlaceholder({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 bg-[#201f1f]">
      <span className="font-display text-5xl leading-none text-white/25">{initials}</span>
      <span className="text-[10px] font-bold uppercase leading-3 tracking-[1.2px] text-white/20">
        Photo to follow
      </span>
    </div>
  )
}

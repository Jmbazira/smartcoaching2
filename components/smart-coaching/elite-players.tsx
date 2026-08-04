import Image from 'next/image'
import { elitePlayers, type ElitePlayer } from './data'

/*
 * "Trusted by Elite Players" — uniform 4x2 grid.
 *
 * The design includes a "View all athletes" button and a "View Stats" link on
 * each card. Both are omitted until there is somewhere for them to lead: a
 * control that looks actionable but does nothing is worse than no control, and
 * screen readers announce it as interactive either way. Reinstate them together
 * with an /athletes route.
 */
export function ElitePlayers() {
  return (
    <section id="players" className="relative overflow-hidden bg-background py-24">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="size-[800px] rounded-full bg-[rgba(255,212,0,0.05)] opacity-70 blur-[75px]" />
      </div>

      <div className="sc-container relative flex flex-col gap-20">
        <header className="flex flex-col items-start gap-6">
          <div className="max-w-[672px]">
            <h2 className="font-display text-[72px] uppercase leading-[72px] tracking-[1.44px] text-white">
              Trusted by <span className="text-primary">Elite Players</span>
            </h2>
            <p className="mt-4 text-lg leading-[28.8px] text-muted-foreground">
              Top-tier athletes rely on our analytics to refine their performance and gain a
              competitive edge on the pitch.
            </p>
          </div>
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

      {/* Grid items stretch, so all eight cards stay equal height. */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <h3 className="font-display text-2xl uppercase leading-7 text-white">{player.name}</h3>
        <p className="mt-1 text-xs font-bold leading-3 tracking-[1.2px] text-muted-foreground">
          {player.position}
        </p>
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

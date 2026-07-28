import Image from 'next/image'
import { eliteFeatured, elitePlayers } from './data'

/* Figma: Trusted by Elite Players (2518:10595) */
export function ElitePlayers() {
  return (
    <section id="players" className="relative overflow-hidden bg-background">
      {/* Ambient glow (2518:10598) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="size-[800px] rounded-full bg-[rgba(255,212,0,0.05)] opacity-70 blur-[75px]" />
      </div>

      <div className="sc-container relative flex flex-col gap-16 py-24">
        <header className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[672px]">
            <h2 className="font-display text-5xl uppercase leading-[52.8px] tracking-[1.2px] text-white">
              Trusted by <span className="text-primary">Elite Players</span>
            </h2>
            <p className="mt-4 text-lg leading-[28.8px] text-muted-foreground">
              Top-tier athletes rely on our analytics to refine their performance and gain a
              competitive edge on the pitch.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-2 rounded border border-border-strong px-[25px] py-[13px] text-xs font-bold uppercase leading-3 tracking-[1.2px] text-white transition-colors hover:bg-white/5"
          >
            View all athletes
            <Image
              src="/images/figma/icon-arrow.svg"
              alt=""
              aria-hidden
              width={10.667}
              height={10.667}
            />
          </button>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <FeaturedCard />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5">
            {elitePlayers.map((player) => (
              <SmallCard key={player.name} player={player} />
            ))}
            <NetworkCard />
          </div>
        </div>
      </div>
    </section>
  )
}

/* Left hero card — Destiny Udogie (2518:10611) */
function FeaturedCard() {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-[#1a1a1a] shadow-[0px_0px_20px_0px_rgba(255,212,0,0.2)] lg:col-span-7">
      <div className="relative h-[500px] bg-[#1c1b1b]">
        <Image
          src="/images/figma/player-udogie.jpg"
          alt={eliteFeatured.name}
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[rgba(26,26,26,0)] to-[rgba(26,26,26,0)]" />
        <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full border border-border bg-[rgba(0,0,0,0.6)] px-[17px] py-[9px] backdrop-blur-[6px]">
          <span className="size-2 rounded-full bg-primary" />
          <span className="text-xs font-bold leading-3 text-white">{eliteFeatured.league}</span>
        </div>
      </div>

      <div className="-mt-32 bg-gradient-to-t from-[#1a1a1a] to-[rgba(26,26,26,0)] px-8 pb-8 pt-32">
        <div className="flex items-center justify-between border-b border-border pb-[25px]">
          <div>
            <h3 className="font-display text-[32px] uppercase leading-[38.4px] tracking-[1.6px] text-white">
              {eliteFeatured.name}
            </h3>
            <div className="mt-1 flex items-center gap-3">
              <span className="text-xs font-bold leading-3 tracking-[1.2px] text-primary">
                {eliteFeatured.position}
              </span>
              <span className="size-1 rounded-full bg-[rgba(255,255,255,0.3)]" />
            </div>
          </div>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-background">
            <Image src="/images/figma/icon-club.svg" alt="" aria-hidden width={16} height={20} />
          </span>
        </div>

        <blockquote className="py-6 text-lg italic leading-[29.25px] text-muted-foreground">
          &ldquo;{eliteFeatured.quote}&rdquo;
        </blockquote>

        <div className="flex gap-4">
          {eliteFeatured.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-1 flex-col gap-[3px] rounded border border-border-subtle bg-[#1c1b1b] p-[13px]"
            >
              <p className="text-xs font-bold leading-3 tracking-[1.2px] text-muted-foreground">
                {stat.label}
              </p>
              <p className="pb-[5px] font-display text-[32px] leading-[38.4px] text-white">
                {stat.value}
                {stat.unit && (
                  <span className="ml-1 font-sans text-lg leading-7 text-muted-foreground">
                    {stat.unit}
                  </span>
                )}
              </p>
              <div className="h-1 overflow-hidden rounded-full bg-background">
                <div className="h-full rounded-full bg-primary" style={{ width: stat.fill }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

/* Small player cards (2518:10662 / 10679 / 10696) */
function SmallCard({ player }: { player: (typeof elitePlayers)[number] }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-[#1a1a1a]">
      <div className="relative h-48 bg-[#1c1b1b]">
        <Image
          src={player.image}
          alt={player.name}
          fill
          sizes="(max-width: 640px) 100vw, 25vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[rgba(26,26,26,0)] to-[rgba(26,26,26,0)]" />
        <span className="absolute left-4 top-[18px] rounded border border-border bg-[rgba(19,19,19,0.8)] px-[9px] py-1 text-[10px] uppercase leading-[15px] text-white backdrop-blur-[4px]">
          {player.tag}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-0.5 px-3 pb-4 pt-[11px]">
        <h4 className="font-display text-[32px] uppercase leading-[38.4px] text-white">
          {player.name}
        </h4>
        <p className="pb-1.5 text-xs font-bold leading-3 tracking-[1.2px] text-muted-foreground">
          {player.position}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-border pt-[9px]">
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

/* "+50 PROS" network tile (2518:10714) */
function NetworkCard() {
  return (
    <article className="flex flex-col items-center justify-center rounded-xl border border-border bg-[#1a1a1a] px-[25px] py-[73px] text-center">
      <span className="mb-4 flex size-16 items-center justify-center rounded-full border border-border bg-background">
        <Image src="/images/figma/icon-globe.svg" alt="" aria-hidden width={30} height={15} />
      </span>
      <h4 className="font-display text-[32px] uppercase leading-[38.4px] text-white">+50 Pros</h4>
      <p className="pb-6 pt-1 text-base leading-6 text-muted-foreground">
        Join the global network of elite athletes using our platform.
      </p>
      <button
        type="button"
        className="rounded bg-primary px-6 py-2 font-display text-xl uppercase leading-7 text-black transition-colors hover:bg-primary/90"
      >
        Explore Network
      </button>
    </article>
  )
}

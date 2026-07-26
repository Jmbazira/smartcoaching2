"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, X } from "lucide-react"
import { players } from "./data"

export function PlayerSpotlight() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="players" className="relative border-t border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-primary">Proof</span>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] text-balance md:text-6xl">
              REAL PLAYERS. MEASURABLE RESULTS.
            </h2>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            A look inside the analysis process and the gains that followed.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {players?.map((p, i) => (
            <article
              key={p.name}
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl border border-border"
            >
              <Image
                src={p.image || "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800"}
                alt={p.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

              <span className="absolute left-4 top-4 rounded-lg bg-primary px-3 py-1.5 font-display text-lg leading-none text-primary-foreground">
                {p.metric}
                <span className="ml-1.5 font-mono text-[9px] uppercase tracking-widest opacity-70">
                  {p.metricLabel}
                </span>
              </span>

              <div className="relative z-[1] p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary">{p.position}</p>
                <h3 className="mt-1 font-display text-2xl uppercase leading-none">{p.name}</h3>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="mt-4 inline-flex w-full items-center justify-between gap-2 rounded-full bg-primary px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02]"
                >
                  {p.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {active !== null && players[active] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48">
              <Image
                src={players[active].image || "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800"}
                alt={players[active].name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/70 text-foreground transition-colors hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                  {players[active].position}
                </p>
                <h3 className="font-display text-3xl uppercase leading-none">{players[active].name}</h3>
              </div>
            </div>
            <div className="flex flex-col gap-4 p-6 text-sm">
              {[
                { label: "Challenge", value: players[active].challenge },
                { label: "Analysis", value: players[active].analysis },
                { label: "Result", value: players[active].result },
              ].map((row) => (
                <div key={row.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-primary">{row.label}</dt>
                  <dd className="mt-1 leading-relaxed text-muted-foreground">{row.value}</dd>
                </div>
              ))}
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-primary bg-primary/10 p-4">
                <span className="font-display text-3xl text-primary">{players[active].metric}</span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {players[active].metricLabel}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
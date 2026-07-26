"use client"

import Image from "next/image"
import { ArrowRight, Play } from "lucide-react"
import { navLinks, trustedLeagues } from "./data"

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-baseline font-display text-lg tracking-wider"
        >
          SMART<span className="text-primary">COACHING</span>
          <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
        </button>
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                type="button"
                onClick={() => scrollToId(link.target)}
                className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => scrollToId("book")}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105"
        >
          Contact Us
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </nav>
    </header>
  )
}

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="Professional footballer training in front of a goal"
        fill
        priority
        className="object-cover object-right"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      <div className="relative z-[1] mx-auto w-full max-w-7xl px-6 pb-16 pt-32 lg:px-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Smart Coaching <span className="text-foreground/40">/</span> v3.4.2
          </span>
          <h1 className="mt-6 font-display text-6xl leading-[0.9] text-balance md:text-8xl lg:text-9xl">
            ANALYSE.
            <br />
            <span className="text-primary">BUILD.</span>
            <br />
            PERFORM.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            We turn your matches into data-driven development. Professional video breakdowns, tactical
            intelligence and a plan built specifically around you.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToId("book")}
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-mono text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Book Your Analysis
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId("features")}
              className="inline-flex items-center gap-3 rounded-full border border-border px-8 py-4 font-mono text-sm font-semibold uppercase tracking-widest text-foreground transition-colors hover:bg-secondary"
            >
              <Play className="h-4 w-4 text-primary" />
              See How It Works
            </button>
          </div>

          <div className="mt-14 border-t border-border/60 pt-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Trusted by professional players from
            </p>
            <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
              {trustedLeagues.map((league) => (
                <span key={league} className="font-display text-xl text-foreground/70">
                  {league}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

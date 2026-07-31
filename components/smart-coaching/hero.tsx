'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/buttons'
import { cn } from '@/lib/utils'
import { clubLogos, navLinks } from './data'

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/* Figma: Header - TopNavBar (2518:10250) — 80px tall, blurred 80% background. */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-[rgba(19,19,19,0.8)] backdrop-blur-[6px]">
      <div className="sc-container flex h-20 items-center justify-between">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Smart Coaching — back to top"
          className="relative h-[21.27px] w-[253.77px] shrink-0"
        >
          <Image
            src="/images/figma/logo-wordmark.svg"
            alt="Smart Coaching"
            fill
            priority
            className="object-contain"
          />
        </button>

        <nav className="hidden h-full items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => scrollToId(link.target)}
              className={cn(
                'sc-eyebrow flex h-full items-center transition-colors',
                link.active
                  ? 'border-b-2 border-accent pb-1.5 pt-1 text-accent'
                  : 'text-muted-foreground hover:text-accent',
              )}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <Button onClick={() => scrollToId('book')}>
          Contact us
        </Button>
      </div>
    </header>
  )
}

/* Figma: Hero - Analyse. Build. Perform. (2518:10215) */
export function Hero() {
  return (
    <section className="relative flex min-h-[1015px] items-center overflow-hidden pb-[140px] pt-[220px]">
      {/* Background image & overlays (2518:10217) */}
      <div className="absolute inset-0">
        {/*
         * Two layered photos at 60% opacity, per Figma: a stretched backdrop
         * (2518:10218) with the analysis huddle composited over its right side
         * (2518:10219 — left 444/1610, top 66/1015, 1320x1026).
         */}
        <div className="absolute inset-0 overflow-hidden opacity-60">
          <Image
            src="/images/figma/hero-bg.jpg"
            alt=""
            aria-hidden
            fill
            sizes="100vw"
            className="object-cover object-[center_63%]"
          />
          <div className="absolute left-[27.58%] top-[6.5%] h-[101.08%] w-[81.99%]">
            <Image
              src="/images/figma/hero-players.jpg"
              alt=""
              aria-hidden
              fill
              priority
              sizes="82vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[rgba(19,19,19,0.8)] to-[rgba(19,19,19,0)]" />
        <div className="bg-grid absolute inset-y-[42px] left-[342px] right-0 opacity-20" />
      </div>

      {/* Content container (2518:10224) — 12-col grid, copy occupies cols 1-6 */}
      <div className="sc-container relative grid grid-cols-12 gap-6">
        <div className="col-span-12 flex flex-col gap-8 py-12 lg:col-span-6">
          <div className="flex flex-col gap-4">
            <h1 className="font-display text-[72px] uppercase leading-[72px] tracking-[1.44px] text-foreground">
              Analyse. <span className="text-primary">Build.</span>
              <br />
              Perform.
            </h1>
            <p className="max-w-[648px] text-base leading-6 text-muted-foreground">
              Every player has a ceiling nobody&apos;s told them about. We find it, show you exactly
              what&apos;s in the way, and build the plan to move past it.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button onClick={() => scrollToId('book')}>
              Start your Journey Now
            </Button>
            <Button variant="outline" onClick={() => scrollToId('services')}>
              See a Sample Analysis
            </Button>
          </div>

          <div className="flex flex-col gap-4 pt-12">
            <p className="sc-eyebrow text-subtle">Trusted by Professional Players from</p>
            <div className="flex items-center gap-6 opacity-50 grayscale">
              {clubLogos.map((logo) => (
                <Image
                  key={logo.src}
                  src={logo.src}
                  alt=""
                  aria-hidden
                  width={logo.width}
                  height={logo.height}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

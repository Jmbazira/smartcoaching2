'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/buttons'
import { cn } from '@/lib/utils'
import { clubLogos, navLinks } from './data'

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/*
 * Tracks which navigated section is currently in view so the nav underline
 * means "you are here". Replaces a hardcoded active flag that left one item
 * highlighted permanently.
 */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Of everything currently intersecting, take the one nearest the top.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      // Offset the 80px header, and only count a section once it's properly in view.
      { rootMargin: '-80px 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  return active
}

/* Figma: Header - TopNavBar (2518:10250) — 80px tall, blurred 80% background. */
export function Navbar() {
  const active = useActiveSection(navLinks.map((link) => link.target))
  const [menuOpen, setMenuOpen] = useState(false)

  /*
   * Lock the page behind the drawer. Without this the body scrolls under the
   * open panel, which on a phone reads as the menu drifting off-screen.
   * The previous overflow value is restored rather than assumed to be empty.
   */
  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-[rgba(19,19,19,0.8)] backdrop-blur-[6px]">
      <div className="sc-container flex h-20 items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Smart Coaching — back to top"
          className="relative h-[16px] w-[190px] shrink-0 sm:h-[21.27px] sm:w-[253.77px]"
        >
          <Image
            src="/images/figma/logo-wordmark.svg"
            alt="Smart Coaching"
            fill
            priority
            className="object-contain"
          />
        </button>

        <nav className="hidden h-full items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => scrollToId(link.target)}
              className={cn(
                'sc-eyebrow flex h-full items-center whitespace-nowrap transition-colors',
                active === link.target
                  ? 'border-b-2 border-accent pb-1.5 pt-1 text-accent'
                  : 'text-muted-foreground hover:text-accent',
              )}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button size="nav" className="hidden sm:inline-flex" onClick={() => scrollToId('book')}>
            Contact us
          </Button>

          {/* Below lg the nav links have nowhere to sit, so they move into a panel. */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="flex size-11 items-center justify-center rounded-sm border border-border-strong text-foreground transition-colors hover:bg-white/5 lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-[rgba(19,19,19,0.98)] backdrop-blur-[6px] lg:hidden"
        >
          <div className="sc-container flex flex-col py-2">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => {
                  scrollToId(link.target)
                  setMenuOpen(false)
                }}
                className={cn(
                  'sc-eyebrow border-b border-border-subtle py-4 text-left transition-colors last:border-b-0',
                  active === link.target ? 'text-accent' : 'text-muted-foreground',
                )}
              >
                {link.label}
              </button>
            ))}
            <Button
              size="nav"
              className="mt-4 mb-2 sm:hidden"
              onClick={() => {
                scrollToId('book')
                setMenuOpen(false)
              }}
            >
              Contact us
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}

/* Figma: Hero - Analyse. Build. Perform. (2518:10215) */
export function Hero() {
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden pb-20 pt-32 sm:min-h-[720px] lg:min-h-[1015px] lg:pb-[140px] lg:pt-[220px]">
      {/* Background image & overlays (2518:10217) */}
      <div className="absolute inset-0">
        {/*
         * A single full-bleed photo. The previous build layered a stretched
         * backdrop behind this one and composited it over the right-hand side,
         * which left a visible seam down the middle of the hero.
         */}
        <div className="absolute inset-0 overflow-hidden opacity-60">
          <Image
            src="/images/figma/hero-analysis.jpg"
            alt=""
            aria-hidden
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[rgba(19,19,19,0.8)] to-[rgba(19,19,19,0)]" />
        <div className="bg-grid absolute inset-y-[42px] left-0 right-0 opacity-20 lg:left-[342px]" />
      </div>

      {/* Content container (2518:10224) — 12-col grid, copy occupies cols 1-6 */}
      <div className="sc-container relative grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="col-span-12 flex flex-col gap-8 py-12 lg:col-span-6">
          <div className="flex flex-col gap-4">
            <h1 className="sc-heading text-foreground">
              Analyse. <span className="text-primary">Build.</span>
              <br />
              Perform.
            </h1>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button onClick={() => scrollToId('book')}>
              Start your Journey Now
            </Button>
          </div>

          <div className="hidden flex-col gap-4 pt-12 sm:flex">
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

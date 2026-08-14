'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/buttons'
import { cn } from '@/lib/utils'
import { leagueLogos, navLinks } from './data'
import type { VariantContent } from './content'

type HeroContent = NonNullable<VariantContent['hero']>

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

/*
 * Persona switcher. Links stay inside the current region, so switching role
 * from a Global page keeps you Global rather than dropping you back to the gate.
 *
 * Styled with the same eyebrow token as the nav links and the same accent for
 * the current item, so it introduces no new visual language.
 *
 * Only shown from xl up on desktop. At the lg breakpoint the header has roughly
 * 48px of slack (896px container, less a 254px logo, ~424px of nav links, a
 * 138px button and 32px of gaps) and this control needs far more, so forcing it
 * in at lg would push the button off the edge. Below lg it lives in the drawer.
 */
const PERSONAS = [
  { role: 'player', label: 'Player' },
  { role: 'pro', label: 'Pro Player' },
  { role: 'agency', label: 'Agency' },
]

function PersonaSwitcher({
  region,
  role,
  className,
  onNavigate,
}: {
  region: string
  role: string
  className?: string
  onNavigate?: () => void
}) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className="sc-eyebrow whitespace-nowrap text-subtle">I am a:</span>
      {PERSONAS.map((persona, i) => (
        <span key={persona.role} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden className="text-subtle">|</span>}
          <Link
            href={`/${region}/${persona.role}`}
            onClick={onNavigate}
            aria-current={persona.role === role ? 'page' : undefined}
            className={cn(
              'sc-eyebrow whitespace-nowrap transition-colors',
              persona.role === role
                ? 'text-accent'
                : 'text-muted-foreground hover:text-accent',
            )}
          >
            {persona.label}
          </Link>
        </span>
      ))}
    </div>
  )
}

/* Figma: Header - TopNavBar (2518:10250) — 80px tall, blurred 80% background. */
export function Navbar({ region, role }: { region: string; role: string }) {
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

        <div className="flex items-center gap-4">
          <PersonaSwitcher region={region} role={role} className="hidden xl:flex" />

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
            <PersonaSwitcher
              region={region}
              role={role}
              className="border-b border-border-subtle py-4"
              onNavigate={() => setMenuOpen(false)}
            />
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
export function Hero({ content }: { content?: HeroContent }) {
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
              {content?.heading ? (
                <>
                  {content.heading.lead}
                  <br />
                  <span className="text-primary">{content.heading.accent}</span>
                </>
              ) : (
                <>
                  Analyse. <span className="text-primary">Build.</span>
                  <br />
                  Perform.
                </>
              )}
            </h1>

            {/*
              New slot — the hero carried no subheadline before. It uses the same
              lede type as the other sections rather than a new style, and is
              only rendered where a variant supplies one.
            */}
            {content?.subheadline && (
              <p className="max-w-[560px] text-lg leading-[28px] text-muted-foreground">
                {content.subheadline}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button onClick={() => scrollToId('book')}>
              {content?.cta ?? 'Start your Journey Now'}
            </Button>
          </div>

          <div className="hidden flex-col gap-4 pt-12 sm:flex">
            <p className="sc-eyebrow text-subtle">Trusted by Professional Players from</p>
            {/*
              Real league marks are named in alt text rather than aria-hidden —
              unlike the generic placeholder crests they replace, the logo is
              the information here, so it has to reach a screen reader.
            */}
            <ul className="flex flex-wrap items-center gap-6">
              {leagueLogos.map((league) => (
                <li key={league.name} className="flex items-center">
                  {league.src ? (
                    <Image
                      src={league.src}
                      alt={league.name}
                      width={league.width}
                      height={league.height}
                      className="opacity-50 grayscale"
                    />
                  ) : (
                    /* Provisional until the licensed artwork is supplied. */
                    <span
                      className="rounded-sm border border-dashed border-border-strong px-2.5 py-1.5 text-[10px] font-bold uppercase leading-3 tracking-[1.2px] text-subtle"
                      title="Awaiting supplied logo artwork"
                    >
                      {league.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

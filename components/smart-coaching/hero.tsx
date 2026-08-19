'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ChevronDown, Menu, X } from 'lucide-react'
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
 * Persona switcher, in two forms: a dropdown on desktop and an inline list in
 * the mobile drawer.
 *
 * Links stay inside the current region, so switching role from a Global page
 * keeps you Global rather than dropping you back to the gate. Both forms use
 * the same eyebrow token and accent as the nav, so neither introduces a new
 * visual language.
 */
const PERSONAS = [
  { role: 'player', label: 'Player' },
  { role: 'pro', label: 'Pro Player' },
  { role: 'agency', label: 'Agency' },
]

/*
 * Desktop: a dropdown rather than three inline links.
 *
 * Three links plus a label needed ~230px of header it didn't have; a trigger
 * showing only the current role needs a fraction of that, which is what lets
 * the control appear at lg instead of xl. The "I am a:" label is dropped below
 * xl — the chevron and the role name already read as a switcher, and the label
 * is the first thing worth losing when space is tight.
 */
function PersonaDropdown({ region, role }: { region: string; role: string }) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const current = PERSONAS.find((p) => p.role === role) ?? PERSONAS[0]

  /* Close on outside click and on Escape — both expected of a menu, and
     without them the panel strands itself open when attention moves away. */
  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative hidden lg:block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          'sc-eyebrow flex items-center gap-1.5 whitespace-nowrap rounded-sm border px-2.5 py-2 transition-colors xl:gap-2 xl:px-3',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
          open
            ? 'border-border-strong bg-white/5 text-accent'
            : 'border-border-strong text-muted-foreground hover:text-accent',
        )}
      >
        <span className="hidden text-subtle xl:inline">I am a:</span>
        <span className="text-accent">{current.label}</span>
        <ChevronDown
          aria-hidden
          className={cn(
            'size-3.5 transition-transform motion-reduce:transition-none',
            open && 'rotate-180',
          )}
        />
      </button>

      {/*
        Kept mounted and hidden rather than unmounted. The role pages are
        reached from here and from the gate, which navigates via router.push
        rather than links — unmounting the panel would leave them with no
        crawlable internal links at all. `hidden` still removes the items from
        the accessibility tree and the tab order.
      */}
      <div
        role="menu"
        aria-label="Choose who you are"
        hidden={!open}
        className="absolute right-0 top-[calc(100%+8px)] z-50 w-56 overflow-hidden rounded-lg border border-border-strong bg-[#1c1b1b] py-1 shadow-[0_16px_40px_rgba(0,0,0,0.55)]"
      >
          {PERSONAS.map((persona) => {
            const isCurrent = persona.role === role
            return (
              <Link
                key={persona.role}
                href={`/${region}/${persona.role}`}
                role="menuitem"
                onClick={() => setOpen(false)}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  'sc-eyebrow flex items-center justify-between gap-3 px-4 py-3 transition-colors',
                  isCurrent
                    ? 'bg-white/[0.04] text-accent'
                    : 'text-muted-foreground hover:bg-white/5 hover:text-accent',
                )}
              >
                {persona.label}
                {/* A tick, not just colour — the current item stays identifiable
                    to anyone who can't distinguish the accent tone. */}
                {isCurrent && <Check aria-hidden className="size-3.5 text-primary" />}
              </Link>
            )
          })}
      </div>
    </div>
  )
}

/*
 * Drawer variant. Deliberately not a dropdown: nesting a popup inside an
 * already-open panel on a phone adds a tap and a layer for no benefit, and
 * there is full width available for the options to sit inline.
 */
function PersonaList({
  region,
  role,
  onNavigate,
}: {
  region: string
  role: string
  onNavigate?: () => void
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-border-subtle py-4">
      <span className="sc-eyebrow text-subtle">I am a:</span>
      <div className="flex flex-wrap gap-2">
        {PERSONAS.map((persona) => {
          const isCurrent = persona.role === role
          return (
            <Link
              key={persona.role}
              href={`/${region}/${persona.role}`}
              onClick={onNavigate}
              aria-current={isCurrent ? 'page' : undefined}
              className={cn(
                'sc-eyebrow rounded-sm border px-3 py-2 transition-colors',
                isCurrent
                  ? 'border-primary bg-primary/10 text-accent'
                  : 'border-border-strong text-muted-foreground',
              )}
            >
              {persona.label}
            </Link>
          )
        })}
      </div>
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

        <nav className="hidden h-full items-center gap-4 lg:flex xl:gap-8">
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

        <div className="flex items-center gap-2 xl:gap-4">
          <PersonaDropdown region={region} role={role} />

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
            <PersonaList
              region={region}
              role={role}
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

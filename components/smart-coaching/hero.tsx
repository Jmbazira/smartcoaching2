'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Check, Menu, X } from 'lucide-react'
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
  { role: 'player', label: 'Player', article: 'a' },
  { role: 'pro', label: 'Pro Player', article: 'a' },
  { role: 'agency', label: 'Agency', article: 'an' },
]

const REGIONS = [
  { region: 'uk', label: 'UK', flag: '\u{1F1EC}\u{1F1E7}' },
  { region: 'global', label: 'Global', flag: '\u{1F30D}' },
]

/*
 * Region switch — measured off Header - TopNavBar-3 (a 1610 frame, so design
 * pixels are the container's own): a 30px-tall bar, 4px radii, dim yellow
 * border over #1a1a1a, with the current region carrying its own bright yellow
 * border, a 10% white wash and yellow Bebas 13; the other side is bare with
 * the label in #d0c6ab. Segments are content-width, not halves — "UK" is 57
 * wide against "GLOBAL"'s 82.5.
 *
 * The active pill's border sits exactly on the container's rather than inside
 * it, which is what -m-px buys: the child grows 1px in every direction and
 * lands on the container's own border, so the two never double up and the
 * divider between the segments is simply the pill's right edge.
 *
 * The current region is a span, not a link — it is where you already are, and
 * a link that renavigates the same page is a trap for anyone tabbing through.
 */
function RegionSwitch({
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
    <div
      role="group"
      aria-label="Region"
      className={cn(
        'h-[30px] items-stretch rounded-[4px] border border-primary/40 bg-[#1a1a1a]',
        className,
      )}
    >
      {REGIONS.map((item) => {
        const isCurrent = item.region === region
        const label = (
          <>
            <span aria-hidden>{item.flag}</span>
            <span>{item.label}</span>
          </>
        )
        const shared =
          'flex items-center gap-1.5 whitespace-nowrap rounded-[4px] px-[11px] font-display text-[13px] uppercase leading-none tracking-[0.1em]'

        return isCurrent ? (
          <span
            key={item.region}
            aria-current="page"
            className={cn(shared, '-m-px border border-primary bg-white/10 text-primary')}
          >
            {label}
          </span>
        ) : (
          <Link
            key={item.region}
            href={`/${item.region}/${role}`}
            onClick={onNavigate}
            className={cn(
              shared,
              'text-muted-foreground transition-colors hover:text-accent',
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            )}
          >
            {label}
          </Link>
        )
      })}
    </div>
  )
}

/*
 * The design's chevron is 16.5 x 7.5 — wider and shallower than Lucide's,
 * which is drawn on a square grid and reads as a much steeper V at this size.
 */
function TriggerChevron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 17 8"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M1.25 1.25 8.5 6.75 15.75 1.25" />
    </svg>
  )
}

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
    <div ref={containerRef} className="relative hidden xl:block">
      {/*
        Measured off Container-6 (a 1440 frame, so 1:1 with our 1312 content):
        a 28px chip, 4px radii, solid #2e2e2e with no border, and one Bebas 12
        label in #d0c6ab rather than the old two-tone "I am a: Player".
      */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          'flex h-7 items-center gap-1.5 whitespace-nowrap rounded-[4px] px-[15px] font-display text-xs uppercase leading-none tracking-[0.06em] transition-colors',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
          open ? 'bg-white/[0.12] text-accent' : 'bg-[#2e2e2e] text-muted-foreground hover:text-accent',
        )}
      >
        <span>
          I am {current.article} {current.label}
        </span>
        <TriggerChevron
          className={cn(
            'h-2 w-[17px] shrink-0 transition-transform motion-reduce:transition-none',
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

        {/*
          xl, not lg. The bar was already packed edge to edge at 1024 — nav,
          persona and CTA with 16px between them — so the region switch does
          not fit there at any size worth shipping. Below xl the links move
          into the drawer, which is where the switch and the persona picker
          go too, rather than overflowing the bar.
        */}
        <nav className="hidden h-full items-center gap-4 xl:flex xl:gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => scrollToId(link.target)}
              className={cn(
                /* sc-eyebrow tracks at 1.2px; the design's nav sits at ~0.8,
                   which is 3.5px narrower per label and part of why the
                   gutters came out wide. Overridden here only — the token is
                   shared with every other eyebrow on the site. */
                'sc-eyebrow flex h-full items-center whitespace-nowrap tracking-[0.8px] transition-colors',
                active === link.target
                  ? 'border-b-2 border-accent pb-1.5 pt-1 text-accent'
                  : 'text-muted-foreground hover:text-accent',
              )}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/*
          xl:contents dissolves this wrapper at desktop so the header's
          justify-between distributes across five siblings — logo, nav,
          persona, region, CTA — which is what produces the design's even
          61.5px gutters at 1440. Below xl it stays a real box so the CTA and
          the menu button remain grouped on the right.
        */}
        <div className="flex items-center gap-2 xl:contents">
          <PersonaDropdown region={region} role={role} />

          <RegionSwitch region={region} role={role} className="hidden xl:flex" />

          {/*
            Stays on the nav variant's own type. The design draws this CTA at
            Bebas 28 in a 162.5x35 chip, but the larger text was not wanted, so
            the button keeps the size it has always had. It is 42px narrower
            than the design's, and since the header distributes its free space
            evenly, that widens each gutter by roughly 5px.
          */}
          <Button size="nav" className="hidden sm:inline-flex" onClick={() => scrollToId('book')}>
            Contact us
          </Button>

          {/* Below xl the nav links have nowhere to sit, so they move into a panel. */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="flex size-11 items-center justify-center rounded-sm border border-border-strong text-foreground transition-colors hover:bg-white/5 xl:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-[rgba(19,19,19,0.98)] backdrop-blur-[6px] xl:hidden"
        >
          <div className="sc-container flex flex-col py-2">
            <PersonaList
              region={region}
              role={role}
              onNavigate={() => setMenuOpen(false)}
            />
            {/* Below lg the header cluster is gone, so the switch moves here —
                otherwise a phone has no way back to the other region. */}
            <div className="flex flex-col gap-3 border-b border-border-subtle py-4">
              <span className="sc-eyebrow text-subtle">Region:</span>
              <RegionSwitch
                region={region}
                role={role}
                className="flex w-fit"
                onNavigate={() => setMenuOpen(false)}
              />
            </div>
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
    <section
      className={cn(
        'relative flex min-h-[560px] items-center overflow-hidden pb-20 pt-32 sm:min-h-[720px] lg:min-h-[1015px] lg:pb-[140px] lg:pt-[220px]',
        /*
          On a phone the copy drops to the foot of the hero rather than sitting
          in the middle of it. The artwork is a landscape composition on a
          portrait screen, so something has to give: anchoring the copy low
          leaves the whole upper frame to the player, who is the subject, and
          confines the scrim to the band the text actually occupies.
        */
        /*
          Height is 85dvh, not 100vh. On iOS Safari and Android Chrome the
          address bar collapses on scroll, so vh units resolve against the
          larger viewport and the hero jumps; dvh tracks the visible viewport
          instead. 85 rather than 100 deliberately leaves roughly 15% of the
          next section showing at the fold, which is what tells a reader there
          is more below.

          No floor: this is a min-height, so on a very short viewport the copy
          simply makes the section taller. Forcing a floor would instead push
          the hero past the fold on a 320x568 screen, where 85vh is 483px, and
          cost the very peek the 85 exists to create.

          supports- gives the vh fallback first for anything predating dvh
          (iOS < 15.4, Chrome < 108).
        */
        content?.image &&
          'min-h-[85vh] items-end pb-9 pt-24 supports-[height:100dvh]:min-h-[85dvh]',
        /*
          Below md the hero stops being an overlay and becomes a column: the
          whole uncropped composition on top, the copy beneath it. Nothing is
          anchored to the foot and nothing sits over the picture, which is what
          makes a zero-crop image possible — an overlay needs the image to fill
          the frame, and a landscape frame cannot fill a portrait one without
          losing its sides.
        */
        content?.image &&
          'max-md:min-h-[80vh] max-md:flex-col max-md:items-stretch max-md:justify-center max-md:gap-5 max-md:pb-0 max-md:pt-20 max-md:supports-[height:100dvh]:min-h-[80dvh]',
        /*
          On a 320x568 screen the copy alone came to 560px and pushed the hero
          to 99% of the viewport, losing the peek. Trimming the vertical rhythm
          below 375px brings it under 85vh there without touching any larger
          phone.
        */
        /*
          Below 375px the hero compresses to ~483px and the copy, being bottom
          anchored, rose until the headline sat on the TOP SPEED panel. Zooming
          or recropping cannot fix it: in these compositions the panel and the
          player's head overlap horizontally, so anything that removes one
          clips the other. Reclaiming the copy's own spacing moves it down
          clear of the panel and costs nothing else.
        */
        content?.image && 'max-[374px]:pb-2 max-[374px]:pt-16',
        /*
          Where a variant supplies artwork, the hero takes that artwork's own
          aspect ratio from xl up. The design's hero is 1610x943 (1.71:1) while
          this section was 1.42:1 — the artwork could never fill it, which is
          what left a visible panel edge and made it read as two images stuck
          together. Matching the ratio lets it sit edge to edge.
        */
        /*
          The artwork band starts *below* the fixed 80px header rather than
          running under it. Every asset has its nav strip cropped off, so at
          inset-0 the top 80px of the composition — the headroom above the
          player — sat behind the header and pushed heads into it.

          Height is therefore 80px + the band, which is not a fixed ratio, so
          the section is a plain block at xl and the spacer below carries the
          aspect. Insetting the band inside a fixed-ratio section would instead
          crop 80px off the bottom and clip the Pass Accuracy panel.
        */
        content?.image && 'xl:block xl:aspect-auto xl:min-h-0 xl:pb-0 xl:pt-20',
      )}
    >
      {/* Carries the section's height at xl: the 80px header plus the band. */}
      {content?.image && (
        <div
          aria-hidden
          className="hidden w-full xl:block"
          style={{ aspectRatio: '3220 / 1886' }}
        />
      )}

      {/*
        Ambient backdrop, below md only. The contained image leaves space above
        and below it in an 80dvh frame; rather than flat black bars, a blurred,
        over-scaled copy of the same artwork fills the frame and the picture
        floats on its own colours. Over-scaled because a blur samples beyond
        the element's edges and would otherwise feather to transparent at them.
      */}
      {content?.image && (
        <div aria-hidden className="absolute inset-0 overflow-hidden md:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={content.image.mobileSrc ?? content.image.src}
            alt=""
            aria-hidden
            className="size-full scale-125 object-cover opacity-60 blur-[25px]"
          />
          <div className="absolute inset-0 bg-[#131313]/55" />
        </div>
      )}

      {/* Background image & overlays (2518:10217) */}
      <div className="absolute inset-0">
        {/*
         * Two treatments. Where a variant supplies its own photograph the image
         * sits on the right from lg up, matching the new design's split
         * composition, and goes full-bleed below lg where there is no room for
         * a side-by-side. Otherwise the original single full-bleed photo is
         * used — the earlier build layered a stretched backdrop behind that one
         * and composited it over the right, leaving a seam down the middle.
         */}
        {content?.image ? (
          <>
            {/*
              Below xl the same artwork runs full-bleed behind the copy. It used
              to fall back to one shared photograph here, which meant every page
              — UK and Global, all three roles — showed the same image on a
              phone while the desktop showed six different ones.

              It is a wide split composition, so a portrait viewport crops it:
              the metric panels sit near the edges and cannot all survive. The
              crop is anchored right-of-centre to hold the player, who is the
              subject, and the scrim below keeps the copy legible over it.

              Not dimmed. The 60% opacity here was inherited from the shared
              photograph it replaced, and left the artwork visibly washed out
              against the same image on desktop, which carries no opacity and no
              scrim. Legibility is the scrim's job, not the image's.
            */}
            <div className="absolute inset-0 hidden overflow-hidden md:block xl:hidden">
              {/*
                A plain <picture>, not next/image: this is art direction, which
                means swapping the asset itself at a breakpoint rather than
                serving sizes of one asset, and next/image cannot express that.
                Both files are pre-optimised — the mobile crop is 37-63KB
                against a 400-800KB source — so nothing is lost by going direct,
                and it avoids a re-encode of an already-tuned image.

                This is the LCP element on a phone, hence eager + high priority.
              */}
              <picture>
                {content.image.mobileSrc && (
                  <source media="(max-width: 767px)" srcSet={content.image.mobileSrc} />
                )}
                <source media="(min-width: 768px)" srcSet={content.image.src} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={content.image.src}
                  alt={content.image.alt}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  /*
                    The mobile asset is already framed on the player, so it is
                    centred; the landscape asset still needs the 62% anchor that
                    holds the player and the TOP SPEED panel.

                  */
                  className="size-full object-cover object-center md:object-[62%_top]"
                />
              </picture>
            </div>
            {/*
              object-contain, not cover: the metric panels sit close to all four
              edges, so any cropping slices one of them. Contain guarantees the
              whole composition is visible at every width, at the cost of a
              little dark space above and below — invisible against the page.

              The box is a bounded share of the viewport rather than the
              artwork's own aspect ratio. Deriving width from the ratio let the
              image swell to nearly the full viewport at ~1100px, putting the
              headline straight over the TOP SPEED panel.
            */}
            <div className="absolute inset-x-0 bottom-0 top-20 hidden overflow-hidden xl:block">
              <Image
                src={content.image.src}
                alt={content.image.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-[center_top]"
              />
            </div>
          </>
        ) : (
          <div className="absolute inset-0 overflow-hidden opacity-60">
            <Image
              src="/images/figma/hero-analysis.jpg"
              alt=""
              aria-hidden
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_top]"
            />
          </div>
        )}
        {/*
          Below xl the shared full-bleed photo is showing, so it needs the
          original wide scrim — a narrower one left the league badges and small
          copy unreadable over bright grass. At xl the artwork carries its own
          flat column behind the copy, so no scrim is applied over it.
        */}
        <div
          className={cn(
            'absolute inset-0 bg-gradient-to-r from-[#131313] via-[rgba(19,19,19,0.8)] to-[rgba(19,19,19,0)]',
            /*
              Where the page's own artwork is behind the copy, the scrim keeps a
              little weight at its right end instead of falling to nothing. With
              the image no longer dimmed, the lighter kits — uk-agency's pale
              blue worst of all — put the end of the subheadline at 4.46:1,
              just under AA. This carries every page past it while leaving the
              image far brighter than the blanket 60% it used to sit behind.
            */
            /*
              Vertical, not horizontal. The left-to-right scrim is a desktop
              idea — copy on the left, artwork on the right — and on a
              full-width phone layout it sat fully opaque over the left of the
              frame and 84% over the middle, erasing most of the picture. That,
              not the image, was what still read as washed out.

              Bottom-up instead: solid under the copy, clear by the upper third,
              so the player is seen at full strength and only the text band is
              darkened.
            */
            content?.image &&
              /* Only where the copy overlays the picture, which below md it no longer does. */
              'max-md:hidden xl:hidden bg-[linear-gradient(to_top,#131313_0%,#131313_26%,rgba(19,19,19,0.93)_50%,rgba(19,19,19,0.78)_63%,rgba(19,19,19,0.25)_72%,rgba(19,19,19,0)_80%)]',
          )}
        />
        <div
          className={cn(
            'bg-grid absolute inset-y-[42px] left-0 right-0 opacity-20 lg:left-[342px]',
            /* Belongs to the shared photograph; over the artwork it is haze. */
            content?.image && 'hidden',
          )}
        />
      </div>

      {/*
        The uncropped composition, below md only. Width-driven with height
        auto, so the element simply takes the image's own ratio — there is no
        object-fit to crop against and no fixed box to overflow. Every pixel
        the desktop hero shows is shown here.

        Full-bleed rather than inside the container: the artwork's own frame
        reads better edge to edge, and the ambient backdrop behind it carries
        the colour out to the screen edges either way.
      */}
      {content?.image && (
        <div className="relative h-auto w-full overflow-hidden md:hidden">
          <picture>
            {content.image.mobileSrc && (
              <source media="(max-width: 767px)" srcSet={content.image.mobileSrc} />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.image.src}
              alt={content.image.alt}
              width={content.image.width}
              height={content.image.height}
              fetchPriority="high"
              loading="eager"
              decoding="async"
              /*
                No height cap and no crop: width drives, height follows the
                image's own ratio, so head, full body and every floating panel
                are shown whole. object-contain and object-center are stated
                explicitly, though with height auto there is no box to fit
                against and nothing for either to crop.

                The trade this makes is the fold — see the section's min-height
                note. It was asked for twice and is the owner's call.
              */
              className="block h-auto w-full object-contain object-center"
            />
          </picture>
          {/*
            Fades the foot of the picture into the page rather than ending it
            on a hard horizontal line above the headline. Tall enough to read
            as a transition and not a band, and pointer-events-none so it never
            sits between a finger and anything beneath it.
          */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#131313] via-[rgba(19,19,19,0.72)] to-transparent"
          />
        </div>
      )}

      {/* Content container (2518:10224) — 12-col grid, copy occupies cols 1-6 */}
      <div
        className={cn(
          /*
            col-span-* only from lg, where the 12 columns actually exist. A
            bare col-span-12 on a single-column grid does not mean "full
            width" — it spans twelve tracks, eleven of which the browser
            creates implicitly and sizes to content, so the row grows past the
            container and the text is cut off at the screen edge.
          */
          'sc-container relative grid grid-cols-1 gap-6 lg:grid-cols-12',
          /* Overlaid on the artwork band; the spacer owns the height at xl. */
          content?.image && 'xl:absolute xl:inset-x-0 xl:bottom-0 xl:top-20 xl:items-center',
        )}
      >
        <div className="flex flex-col gap-8 py-12 max-md:gap-4 max-md:py-5 max-[374px]:gap-2 max-[374px]:py-3 lg:col-span-6">
          <div className="flex flex-col gap-4">
            {content?.eyebrow && (
              <p className="sc-eyebrow text-muted-foreground">{content.eyebrow}</p>
            )}

            {/*
              sc-heading's own clamp bottoms out at 2.25rem, which is tuned for
              the overlay layout. In the stacked one the copy has less height to
              work with, so the hero headline gets its own clamp below md —
              proportional across 320-480 rather than flat.
            */}
            <h1 className="sc-heading text-foreground max-md:text-[clamp(1.9rem,8.5vw,2.75rem)]">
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
              <p className="max-w-[640px] text-lg leading-[28px] text-muted-foreground max-md:text-base max-md:leading-6">
                {content.subheadline}
              </p>
            )}
          </div>

          {/* Full width below sm; the default size is already a 56px target. */}
          <div className="flex flex-wrap gap-4 pt-4 max-sm:flex-col">
            <Button className="max-sm:w-full" onClick={() => scrollToId('book')}>
              {content?.cta ?? 'Start your Journey Now'}
            </Button>
          </div>

          <div className="hidden flex-col gap-4 pt-12 sm:flex">
            {/* Matches the badges, which are white marks at 50% opacity, so the
                  label and the row read as one element rather than two. */}
              <p className="sc-eyebrow text-white/50">Trusted by Professional Players from</p>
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

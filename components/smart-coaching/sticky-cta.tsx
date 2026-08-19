'use client'

import { useEffect, useState } from 'react'

/*
 * Mobile-only sticky call to action.
 *
 * The page is long on a phone and the hero CTA scrolls away within one screen,
 * leaving no way to act until the form near the bottom. This keeps one primary
 * action reachable throughout.
 *
 * It watches two things and only shows when both are true:
 *   - the hero has scrolled past  (otherwise it competes with the hero's own CTA)
 *   - the booking form is NOT in view (otherwise a fixed bar sits over the very
 *     inputs and submit button it is trying to send people to, and on a phone
 *     it would overlap the field the keyboard is already crowding)
 *
 * Hidden from lg up: desktop keeps the nav CTA visible at all times, so a second
 * fixed bar would be redundant there.
 */
export function StickyCta() {
  const [heroPassed, setHeroPassed] = useState(false)
  const [bookInView, setBookInView] = useState(false)

  useEffect(() => {
    const hero = document.querySelector('section')
    const book = document.getElementById('book')
    const observers: IntersectionObserver[] = []

    if (hero) {
      const o = new IntersectionObserver(
        ([entry]) => setHeroPassed(!entry.isIntersecting),
        { rootMargin: '-120px 0px 0px 0px' },
      )
      o.observe(hero)
      observers.push(o)
    }

    if (book) {
      // A small negative bottom margin means the bar hides slightly before the
      // form's top edge reaches the bar, rather than overlapping it first.
      const o = new IntersectionObserver(([entry]) => setBookInView(entry.isIntersecting), {
        rootMargin: '0px 0px -80px 0px',
      })
      o.observe(book)
      observers.push(o)
    }

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const visible = heroPassed && !bookInView

  return (
    <div
      className={[
        'fixed inset-x-0 bottom-0 z-40 border-t border-border',
        'bg-[rgba(19,19,19,0.92)] backdrop-blur-[6px] lg:hidden',
        // Respects the iPhone home-indicator inset so the button isn't clipped.
        'px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4',
        'transition-transform duration-300 motion-reduce:transition-none',
        visible ? 'translate-y-0' : 'translate-y-full',
      ].join(' ')}
      aria-hidden={!visible}
    >
      <button
        type="button"
        onClick={() =>
          document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        tabIndex={visible ? 0 : -1}
        /* Same Bebas Neue face as the shared Button, so the sticky bar reads as
           the same control rather than a second button style. */
        className="font-display flex w-full items-center justify-center rounded-lg bg-primary px-6 py-3.5 text-2xl leading-8 text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Start your Journey Now
      </button>
    </div>
  )
}

'use client'

/*
 * In-page link that scrolls without writing a hash to the URL.
 *
 * A plain <a href="#book"> appends #book to the address, so a later refresh
 * jumps to that section instead of restoring where the visitor actually was.
 * The href is kept so the link still works without JavaScript, is
 * right-clickable and reachable by keyboard — but when JS is available we
 * preventDefault and scroll manually, leaving the URL clean.
 */
export function ScrollLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        const target = document.getElementById(href.replace('#', ''))
        // No matching section: let the browser do whatever it would normally.
        if (!target) return
        event.preventDefault()
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }}
    >
      {children}
    </a>
  )
}

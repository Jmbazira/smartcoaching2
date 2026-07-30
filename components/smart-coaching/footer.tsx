import Image from 'next/image'
import Link from 'next/link'

/*
 * Figma: Footer (2518:11062).
 * Deliberately minimal — the design has only the SC mark, a copyright line
 * and a Privacy Policy link. No social icons, no wordmark.
 */
export function Footer({ privacyHref }: { privacyHref: string }) {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <div className="sc-container grid grid-cols-1 gap-6 py-16 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-6">
          <Image
            src="/images/figma/logo-mark.svg"
            alt="Smart Coaching"
            width={85}
            height={37.429}
          />
          <p className="max-w-96 text-base leading-6 text-muted-foreground">
            © 2024 SMART COACHING. ELITE PERFORMANCE ANALYTICS.
          </p>
        </div>
        <nav className="flex items-start md:col-span-6 md:justify-end md:pr-8">
          <Link
            href={privacyHref}
            className="text-base leading-6 text-muted-foreground transition-colors hover:text-foreground"
          >
            Privacy Policy
          </Link>
        </nav>
      </div>
    </footer>
  )
}

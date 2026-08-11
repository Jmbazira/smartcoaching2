import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { ScrollLink } from './scroll-link'
import { buttonVariants } from '@/components/ui/buttons'
import type { VariantContent } from './content'

type FooterCta = NonNullable<VariantContent['footerCta']>

/*
 * Figma: Footer (2518:11062).
 * Deliberately minimal — the design has only the SC mark, a copyright line
 * and a Privacy Policy link. No social icons, no wordmark.
 *
 * The CTA row above that is a client addition, rendered only where a variant
 * supplies one. It reuses the shared Button styling and the existing heading
 * token rather than introducing anything new, and sits in its own bordered band
 * so the original footer row below is unchanged.
 */
export function Footer({
  privacyHref,
  content,
}: {
  privacyHref: string
  content?: FooterCta
}) {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      {content && (
        <div className="border-b border-border-subtle">
          <div className="sc-container flex flex-col items-start gap-6 py-12 md:flex-row md:items-center md:justify-between">
            <p className="sc-card-title max-w-[520px] text-foreground">
              {content.headline}
            </p>
            <ScrollLink href="#book" className={cn(buttonVariants({ size: 'nav' }), 'shrink-0')}>
              {content.cta}
            </ScrollLink>
          </div>
        </div>
      )}

      <div className="sc-container grid grid-cols-1 gap-6 py-16 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-6">
          <Image
            src="/images/figma/logo-mark.svg"
            alt="Smart Coaching"
            width={85}
            height={37.429}
          />
          <p className="max-w-96 text-base leading-6 text-muted-foreground">
            © 2026 SMART COACHING. ELITE PERFORMANCE ANALYTICS.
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

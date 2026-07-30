import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { isSitePath } from '@/components/smart-coaching/data'

export const metadata: Metadata = {
  title: 'Privacy Policy — Smart Coaching',
  description:
    'How Smart Coaching handles personal data collected through this website, including enquiries and website analytics.',
}

/*
 * This policy deliberately describes only what the site does TODAY. Online
 * enquiry delivery is not yet enabled — the form composes an email in the
 * visitor's own email client — so no processor holds enquiry data and there is
 * nothing to disclose about third-party storage.
 *
 * WHEN RESEND IS ENABLED, this page must be updated to name Resend as a
 * processor, state where it processes data, and give a retention period.
 */
const UPDATED = '29 July 2026'
const CONTACT = 'anthony@smart-coaching.co.uk'

/*
 * ?from= carries the variant the visitor came from, so "Back to site" returns
 * them to /uk/player rather than the region picker. It is validated against
 * the known route list — never trusted as a raw link target, which would be an
 * open-redirect.
 */
export default async function PrivacyPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>
}) {
  const { from } = await searchParams
  const backHref = isSitePath(from) ? from! : '/'

  return (
    /* animate-fade-in matches the landing page, so navigating between the two
       eases rather than snapping. A cross-page scroll isn't possible — the
       browser swaps documents — so consistent easing is the closest match to
       the in-page scroll behaviour. */
    <div className="animate-fade-in min-h-svh bg-background">
      <header className="border-b border-border">
        <div className="sc-container flex h-20 items-center justify-between">
          <Link href={backHref} aria-label="Smart Coaching — back to site" className="relative block h-[21.27px] w-[253.77px]">
            <Image
              src="/images/figma/logo-wordmark.svg"
              alt="Smart Coaching"
              fill
              priority
              className="object-contain"
            />
          </Link>
          <Link
            href={backHref}
            className="text-xs font-bold uppercase leading-3 tracking-[1.2px] text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to site
          </Link>
        </div>
      </header>

      <main className="sc-container py-24">
        <div className="max-w-[720px]">
          <h1 className="font-display text-[72px] uppercase leading-[72px] tracking-[1.44px] text-foreground">
            Privacy <span className="text-primary">Policy</span>
          </h1>
          <p className="mt-4 text-xs font-bold uppercase leading-3 tracking-[1.2px] text-subtle">
            Last updated {UPDATED}
          </p>

          <Section title="Who we are">
            <P>
              Smart Coaching provides football performance analysis. We are the data controller for
              personal data collected through this website. You can reach us at{' '}
              <A href={`mailto:${CONTACT}`}>{CONTACT}</A>.
            </P>
          </Section>

          <Section title="What we collect">
            <P>
              <strong className="text-foreground">Enquiries.</strong> Our booking form asks for the
              name and contact details of the person enquiring, and basic footballing details about
              the player — age group, position, current club and playing level.
            </P>
            <P>
              Online submission is not yet enabled. When you complete the form, it opens a
              pre-addressed message in your own email application for you to send. This means we do
              not host, store or transmit the form&apos;s contents, and no third-party service
              receives them. We only hold what arrives in our email inbox after you choose to send
              it.
            </P>
            <P>
              <strong className="text-foreground">Website analytics.</strong> We use Vercel Web
              Analytics to count page views. It does not use cookies, does not create visitor
              identifiers and does not track you across other websites. We see aggregate figures
              only.
            </P>
          </Section>

          <Section title="Players under 16">
            <P>
              A player under 16 cannot submit our enquiry form themselves. A parent, guardian or
              agent must complete it on their behalf, and we collect that adult&apos;s contact
              details rather than the child&apos;s. We do not knowingly collect contact details for
              anyone under 16.
            </P>
            <P>
              If you believe a child has provided us with personal data, contact us at{' '}
              <A href={`mailto:${CONTACT}`}>{CONTACT}</A> and we will delete it.
            </P>
          </Section>

          <Section title="Why we use your data">
            <P>
              We use enquiry details for one purpose: to respond to your enquiry and discuss whether
              our service suits you. Our lawful basis is legitimate interests — you have contacted
              us and expect a reply. If you go on to become a client, our basis becomes performance
              of our contract with you.
            </P>
            <P>
              We do not use your details for marketing, we do not sell them, and we do not share
              them with anyone else.
            </P>
          </Section>

          <Section title="Cookies">
            <P>
              This website sets <strong className="text-foreground">no cookies</strong> and stores
              nothing in your browser. Our fonts are served from this website rather than a third
              party, so loading a page does not send your details to any external service.
            </P>
          </Section>

          <Section title="How long we keep it">
            <P>
              Enquiries that do not lead to work are deleted within six months. Client records are
              kept for the duration of our engagement and then for six years, as required for tax
              purposes.
            </P>
          </Section>

          <Section title="Where your data is held">
            <P>
              This website is hosted by Vercel. Our email is hosted by Microsoft. Both may process
              data outside the UK, protected by appropriate safeguards such as Standard Contractual
              Clauses.
            </P>
          </Section>

          <Section title="Your rights">
            <P>
              You have the right to ask what personal data we hold about you, to have it corrected
              or deleted, to restrict or object to how we use it, and to receive a copy. To exercise
              any of these, email <A href={`mailto:${CONTACT}`}>{CONTACT}</A>. We will respond within
              one month.
            </P>
            <P>
              If you are unhappy with how we have handled your data, you can complain to the
              Information Commissioner&apos;s Office at{' '}
              <A href="https://ico.org.uk">ico.org.uk</A>.
            </P>
          </Section>

          <Section title="Changes">
            <P>
              We will update this page when our practices change and revise the date above. We
              expect to update it when online enquiry submission is enabled.
            </P>
          </Section>
        </div>
      </main>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-[32px] uppercase leading-[38.4px] text-foreground">
        {title}
      </h2>
      <div className="mt-3 flex flex-col gap-4">{children}</div>
    </section>
  )
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-base leading-6 text-muted-foreground">{children}</p>
}

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-primary underline underline-offset-2">
      {children}
    </a>
  )
}

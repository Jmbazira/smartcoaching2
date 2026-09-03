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
 * Describes only what the site actually does. Online enquiry delivery is now
 * live via Resend (eu-west-1, Ireland), so Resend is named as a processor and
 * the transfer position is stated. Keep this page in step with any change to
 * how enquiries are handled — it is a legal representation, and a policy that
 * misdescribes the processing is worse than none.
 */
const UPDATED = '3 September 2026'

/*
 * Enquiries are routed by region, so the policy has to name both inboxes: a
 * notice that lists one recipient while the form delivers to another
 * misdescribes the processing. CONTACT stays the general address for rights
 * requests and deletion; the pair below is quoted where it matters who
 * receives an enquiry.
 */
const CONTACT = 'anthony@smart-coaching.co.uk'
const CONTACT_UK = 'anthony@smart-coaching.co.uk'
const CONTACT_GLOBAL = 'thomas@smartcoachingglobal.com'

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
        <div className="sc-container flex h-20 items-center justify-between gap-4">
          <Link href={backHref} aria-label="Smart Coaching — back to site" className="relative block h-[16px] w-[190px] shrink-0 sm:h-[21.27px] sm:w-[253.77px]">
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

      <main className="sc-container py-14 sm:py-24">
        <div className="max-w-[720px]">
          <h1 className="sc-heading text-foreground">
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
            <P>
              Enquiries are handled by region. An enquiry submitted from our UK pages goes to
              Anthony at <A href={`mailto:${CONTACT_UK}`}>{CONTACT_UK}</A>; an enquiry submitted
              from our Global pages goes to Thomas at{' '}
              <A href={`mailto:${CONTACT_GLOBAL}`}>{CONTACT_GLOBAL}</A>. Whichever you use, your
              details reach only the person responsible for that region.
            </P>
          </Section>

          <Section title="What we collect">
            <P>
              <strong className="text-foreground">Enquiries.</strong> Our booking form asks for the
              name and contact details of the person enquiring, and basic footballing details about
              the player — age group, position, current club and playing level.
            </P>
            <P>
              When you submit the form, the details are sent to us by email using{' '}
              <A href="https://resend.com">Resend</A>, an email delivery service acting as our
              processor. Resend transmits the message and does not retain the contents once
              delivered. The enquiry then sits in our email inbox, which is hosted by Microsoft.
            </P>
            <P>
              We do not store form submissions in any database, and no analytics or advertising
              service receives them.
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
              Enquiry emails that do not lead to work are deleted from our inbox within six months. Client records are
              kept for the duration of our engagement and then for six years, as required for tax
              purposes.
            </P>
          </Section>

          <Section title="Where your data is held">
            <P>
              This website is hosted by Vercel. Enquiry emails are sent through Resend, configured
              to process in <strong className="text-foreground">Ireland (eu-west-1)</strong>. Our
              email inbox is hosted by Microsoft.
            </P>
            <P>
              Vercel and Microsoft may process some data outside the UK, protected by appropriate
              safeguards such as Standard Contractual Clauses.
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
              We will update this page when our practices change and revise the date above.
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
      <h2 className="sc-card-title uppercase text-foreground">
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

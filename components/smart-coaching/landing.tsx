import { Navbar, Hero } from './hero'
import { CoreServices } from './core-services'
import { Process } from './process'
import { SeeDifferently } from './see-differently'
import { Quality } from './quality'
import { ElitePlayers } from './elite-players'
import { About } from './about'
import { CaseStudies } from './case-studies'
import { DevelopmentPath } from './development-path'
import { Booking } from './booking'
import { LetsTalk } from './lets-talk'
import { Footer } from './footer'
import { StickyCta } from './sticky-cta'

/*
 * basePath is the current variant, e.g. "/uk/player". It is passed to anything
 * that links out to /privacy so the privacy page can send the visitor back to
 * the same variant instead of the region picker.
 */
export function Landing({ basePath }: { basePath: string }) {
  const privacyHref = `/privacy?from=${encodeURIComponent(basePath)}`

  return (
    <div className="animate-fade-in">
      <Navbar />
      <main>
        <Hero />
        <CoreServices />
        <Process />
        <SeeDifferently />
        <Quality />
        <ElitePlayers />
        <About />
        <CaseStudies />
        {/* Service tiers sit before the form so pricing precedes the enquiry. */}
        <DevelopmentPath />
        <Booking privacyHref={privacyHref} />
        <LetsTalk />
      </main>
      {/* Bottom padding clears the mobile sticky bar so the footer isn't hidden. */}
      <div className="pb-24 lg:pb-0">
        <Footer privacyHref={privacyHref} />
      </div>
      <StickyCta />
    </div>
  )
}

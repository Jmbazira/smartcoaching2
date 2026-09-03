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
import { IndividualTraining } from './individual-training'
import { DataEvaluation } from './data-evaluation'
import { getVariantContent } from './content'

/*
 * basePath is the current variant, e.g. "/uk/player". It is passed to anything
 * that links out to /privacy so the privacy page can send the visitor back to
 * the same variant instead of the region picker.
 *
 * region/role additionally select the page copy. Every content field is
 * optional: where a variant supplies nothing the section renders its original
 * text, so the UK pages are untouched by the Global rewrite.
 */
export function Landing({
  basePath,
  region,
  role,
}: {
  basePath: string
  region: string
  role: string
}) {
  const privacyHref = `/privacy?from=${encodeURIComponent(basePath)}`
  const content = getVariantContent(region, role)
  const isUk = region === 'uk'

  return (
    <div className="animate-fade-in">
      <Navbar region={region} role={role} />
      <main>
        <Hero content={content.hero} />
        <CoreServices content={content.intro} />
        <Process content={content.steps} />
        <SeeDifferently content={content.benefits} />
        <Quality content={content.addOn} />
        {/* UK only: sits between The Quality of Our Work and Trusted by Elite Players. */}
        {isUk && <IndividualTraining />}
        <ElitePlayers content={content.socialProof} />
        {/* UK agency only: between Trusted by Elite Players and Who's Behind It. */}
        {isUk && role === 'agency' && <DataEvaluation />}
        <About />
        <CaseStudies />
        {/* Global only: the service tiers are not part of the UK design. They
            sit before the form so pricing precedes the enquiry. */}
        {!isUk && <DevelopmentPath />}
        <Booking privacyHref={privacyHref} region={region} />
        <LetsTalk content={content.closing} />
      </main>
      {/* Bottom padding clears the mobile sticky bar so the footer isn't hidden. */}
      <div className="pb-24 lg:pb-0">
        <Footer privacyHref={privacyHref} content={content.footerCta} />
      </div>
      <StickyCta />
    </div>
  )
}

import { Navbar, Hero } from './hero'
import { CoreServices } from './core-services'
import { Process } from './process'
import { SeeDifferently } from './see-differently'
import { Quality } from './quality'
import { ElitePlayers } from './elite-players'
import { About } from './about'
import { CaseStudies } from './case-studies'
import { Booking } from './booking'
import { Footer } from './footer'

export function Landing() {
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
        <Booking />
      </main>
      <Footer />
    </div>
  )
}

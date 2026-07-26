import { Navbar, Hero } from "./hero"
import { Features, Quality } from "./sections"
import { PlayerSpotlight } from "./case-studies"
import { Booking, Footer } from "./booking"

export function Landing() {
  return (
    <div className="animate-fade-in">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Quality />
        <PlayerSpotlight />
        <Booking />
      </main>
      <Footer />
    </div>
  )
}
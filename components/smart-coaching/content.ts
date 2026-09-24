import type { CoreService, ProcessStep } from "./data"

/*
 * Per-variant page copy.
 *
 * All six region x role URLs now render the same words; only the hero artwork
 * differs. The Global pages ran their own headlines, Process steps, feature
 * cards, Quality bullets and footer CTA for a while — that set has been
 * withdrawn at the client's request, and those sections fall back to the
 * defaults the UK pages already used.
 *
 * Every field stays optional. A section with no override here renders its own
 * copy, so this module is the place to reintroduce per-region wording without
 * touching a component.
 */

/*
 * Section headings are two-tone in this design — a white lead line and a yellow
 * accent line beneath it. Storing the two halves separately keeps that
 * treatment intact while the words change; a flat string would have forced
 * either a single colour or a guess at where to split.
 */
export type SplitHeading = { lead: string; accent: string }

export type VariantContent = {
  hero?: {
    /*
     * Small line above the headline. The design carries "SMART COACHING /
     * V3.4.2" here, but the owner has removed it from every page. The slot is
     * kept because the component renders nothing without it, and this has been
     * added and withdrawn more than once.
     */
    eyebrow?: string
    heading?: SplitHeading
    /*
     * The hero had no subheadline before. The client's copy supplies one for
     * every page, so the slot is new — styled with the same lede token used by
     * other sections rather than anything bespoke.
     */
    subheadline?: string
    cta?: string
    /*
     * Per-page hero artwork. Absent means the shared default is used, which is
     * what every Global page still does.
     *
     * width/height record the asset's real pixel size for reference only. The
     * hero's aspect ratio is set from the design's own 1610x943 frame, which
     * every artwork shares once its nav strip is cropped, so the container and
     * the image match exactly and nothing is ever cropped.
     */
    /*
     * `src` is the wide composition the desktop hero uses. `mobileSrc` is a 4:5
     * crop of it, framed on the player, served below 768px as true art
     * direction — CSS alone could only cover-crop the landscape asset and show
     * about a third of its width on a phone.
     */
    image?: { src: string; mobileSrc?: string; alt: string; width: number; height: number }
  }
  /*
   * Feeds the Core Services section. `heading` is optional so a variant can
   * supply paragraphs alone and leave the heading to the component's default,
   * rather than restating it in a second place.
   */
  intro?: {
    heading?: SplitHeading
    paragraphs: string[]
  }
  /* Feeds the Process section's heading and numbered step cards. */
  steps?: {
    heading: SplitHeading
    items: ProcessStep[]
  }
  /* Feeds See The Game Differently: heading, optional lede, feature cards. */
  benefits?: {
    heading: SplitHeading
    lede?: string
    items: CoreService[]
  }
  /*
   * Feeds the Quality section. Its right-hand column is already a check-marked
   * list, which is the natural home for the client's Performance 360 bullets.
   */
  addOn?: {
    heading: SplitHeading
    lede?: string
    listHeading: string
    items: { title: string; description: string }[]
  }
  /* Feeds the Elite Players heading. The lede keeps its default. */
  socialProof?: {
    heading: SplitHeading
  }
  /* Feeds the closing Let's Talk CTA. */
  closing?: {
    heading: SplitHeading
    body: string
    cta: string
  }
  /*
   * Footer CTA. Also new — the footer previously held only the mark, the
   * copyright line and the privacy link.
   */
  footerCta?: {
    headline: string
    cta: string
  }
}

/*
 * Every page now carries the same copy; only the hero artwork differs. The two
 * shared blocks live here rather than being repeated six times, so the wording
 * cannot drift between regions.
 *
 * The Global pages previously ran a separate set of headlines, Process steps,
 * "What You Get" / "Why Agencies Choose Smart Coaching" cards, Quality bullets
 * and a footer CTA. Those overrides are gone; the sections fall back to their
 * own defaults, which is what the UK pages already rendered. VariantContent
 * keeps the optional fields — they are the slots each section reads, and the
 * components still accept them.
 */
const INTRO_PARAGRAPHS = [
  "We’re an analysis-led player development service. We study your game the way a professional club’s analysis department studies its first team, identify the details affecting your performance, and turn those findings into a clear, personalised development plan.",
  "Not generic feedback. Detailed support built around your game.",
]

/*
 * The one line that still differs by region. Everything else on these pages is
 * shared; the Global heroes open on the broader promise, the UK heroes on the
 * top-level framing.
 */
const HERO_SUBHEADLINE_UK =
  "At the top level, the margins are small. We find the ones in your game, show you exactly what's in the way, and build the plan to win them back."

const HERO_SUBHEADLINE_GLOBAL =
  "Every player has margins to gain. We find them, build around them, and turn them into performance."

const variant = (
  image: NonNullable<NonNullable<VariantContent["hero"]>["image"]>,
  subheadline: string,
): VariantContent => ({
  intro: { paragraphs: INTRO_PARAGRAPHS },
  /* The mobile crop is built from the same asset and sits beside it. */
  hero: {
    subheadline,
    image: { ...image, mobileSrc: image.src.replace(/\.jpg$/, "-mobile.webp") },
  },
})

const ukPlayer: VariantContent = variant({
  src: "/images/heroes/uk-player.jpg",
  alt: "Footballer in training, with performance metrics overlaid",
  width: 3840,
  height: 2249,
}, HERO_SUBHEADLINE_UK)

const ukPro: VariantContent = variant({
  src: "/images/heroes/uk-pro-v2.jpg",
  alt: "Professional footballer during a match, with performance metrics overlaid",
  width: 3220,
  height: 1886,
}, HERO_SUBHEADLINE_UK)

const ukAgency: VariantContent = variant({
  src: "/images/heroes/uk-agency.jpg",
  alt: "Professional footballer in action, with performance metrics overlaid",
  width: 3840,
  height: 2249,
}, HERO_SUBHEADLINE_UK)

const globalPlayer: VariantContent = variant({
  src: "/images/heroes/global-player.jpg",
  alt: "Footballer in action, with performance metrics overlaid",
  width: 3220,
  height: 1886,
}, HERO_SUBHEADLINE_GLOBAL)

const globalPro: VariantContent = variant({
  src: "/images/heroes/global-pro.jpg",
  alt: "Professional footballer during a match, with performance metrics overlaid",
  width: 3220,
  height: 1886,
}, HERO_SUBHEADLINE_GLOBAL)

const globalAgency: VariantContent = variant({
  src: "/images/heroes/global-agency.jpg",
  alt: "Professional footballer in action, with performance metrics overlaid",
  width: 3220,
  height: 1886,
}, HERO_SUBHEADLINE_GLOBAL)

const CONTENT: Record<string, VariantContent> = {
  "uk/player": ukPlayer,
  "uk/pro": ukPro,
  "uk/agency": ukAgency,
  "global/player": globalPlayer,
  "global/pro": globalPro,
  "global/agency": globalAgency,
}

export const getVariantContent = (
  region: string,
  role: string,
): VariantContent => CONTENT[`${region}/${role}`] ?? {}

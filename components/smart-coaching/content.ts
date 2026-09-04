import type { CoreService, ProcessStep } from "./data"

/*
 * Per-variant page copy.
 *
 * Until now all six region x role URLs rendered identical content. This module
 * holds the client-supplied copy for the three Global pages and leaves the UK
 * pages on the existing defaults — every field is optional, and a section that
 * has no override renders exactly what it rendered before.
 *
 * Nothing here changes layout. Each field feeds a text slot that already
 * existed in the corresponding component, with two exceptions the client asked
 * for explicitly and which are noted at their definitions: the hero
 * subheadline and the footer CTA.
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
    image?: { src: string; alt: string; width: number; height: number }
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
 * See The Game Differently cards need an icon each. Reusing the existing set in
 * order keeps the section visually identical to the approved design; only the
 * words differ.
 */
const SGD_ICONS: CoreService["icon"][] = [
  { src: "/images/figma/icon-sgd-video.svg", width: 17.52, height: 14.01 },
  { src: "/images/figma/icon-sgd-tactical.svg", width: 16.65, height: 17.52 },
  { src: "/images/figma/icon-sgd-insights.svg", width: 15.77, height: 15.77 },
  { src: "/images/figma/icon-sgd-personal.svg", width: 15.77, height: 15.77 },
  { src: "/images/figma/icon-sgd-insights.svg", width: 15.77, height: 15.77 },
]

/* The fifth card spans both columns, so an odd count still fills the grid. */
const sgdCards = (
  items: { title: string; description: string }[],
): CoreService[] =>
  items.map((item, i) => ({
    ...item,
    icon: SGD_ICONS[i % SGD_ICONS.length],
    wide: items.length % 2 === 1 && i === items.length - 1,
  }))

/* ---------------------------------------------------------------- global/player */

const globalPlayer: VariantContent = {
  hero: {
    heading: { lead: "Elevate Your Game.", accent: "Wherever You Are." },
    subheadline:
      "Elite football performance coaching, delivered globally. Get the same methods used by professional players — tailored to your development level.",
    cta: "Book Your Intro Call",
    image: {
      src: "/images/heroes/global-player.jpg",
      alt: "Footballer in action, with performance metrics overlaid",
      width: 3220,
      height: 1886,
    },
  },

  intro: {
    heading: { lead: "World-Class Coaching.", accent: "No Borders." },
    paragraphs: [
      "Smart Coaching gives ambitious players access to elite-level performance analysis and personalised coaching programmes, no matter where you're based. Our proven methodology has helped players break into professional academies and first teams across Europe and beyond.",
      "We don't do generic training plans. Every programme starts with a deep analysis of your game, identifying exactly what's holding you back and building a clear pathway forward.",
    ],
  },

  steps: {
    heading: { lead: "Your Journey", accent: "Starts Here" },
    items: [
      {
        step: "01",
        title: "Intro & Screening\nCall (30 min)",
        description:
          "A focused conversation to understand your current level, goals, and what you need. This is where we assess fit and map out your development priorities.",
        visual: "video",
      },
      {
        step: "02",
        title: "Game Analysis",
        description:
          "We break down your match footage with professional-grade analysis. You'll receive a detailed report covering technical, tactical, physical, and mental performance areas.",
        visual: "radar",
      },
      {
        step: "03",
        title: "Monthly Coaching\nProgramme",
        description:
          "Ongoing 1:1 coaching sessions built around your analysis. We track your progress, adjust the plan, and keep you accountable.",
        visual: "tactical",
      },
    ],
  },

  /*
   * "What You Get". The client supplied five single-line bullets; these cards
   * need a title as well as a description, so each card takes a short derived
   * title and keeps the client's line verbatim as its description.
   */
  benefits: {
    heading: { lead: "What", accent: "You Get" },
    items: sgdCards([
      {
        title: "Game Analysis",
        description: "Professional game analysis and performance reports.",
      },
      {
        title: "1:1 Coaching",
        description: "1:1 coaching tailored to your position and playing style.",
      },
      {
        title: "Development Plan",
        description: "Personalised development plan with clear milestones.",
      },
      {
        title: "Direct Access",
        description: "Direct access to your performance coach.",
      },
      {
        title: "Progress Tracking",
        description: "Progress tracking and monthly reviews.",
      },
    ]),
  },

  addOn: {
    heading: { lead: "Go Beyond", accent: "the Pitch" },
    lede: "Take your development further with Performance 360 — our specialist health and mental performance programme.",
    listHeading: "Performance 360",
    items: [
      {
        title: "Health Screening",
        description: "Initial health screening.",
      },
      {
        title: "Mental Health Coaching",
        description: "Monthly group sessions with a Mental Health Coach.",
      },
      {
        title: "Holistic Support",
        description:
          "Holistic support that addresses the full picture: body, mind, and game.",
      },
    ],
  },

  socialProof: {
    heading: { lead: "Players Who Started", accent: "Where You Are" },
  },

  closing: {
    heading: { lead: "Ready to Take", accent: "the Next Step?" },
    body: "Book your 30-minute intro call and find out exactly how we can accelerate your development.",
    cta: "Book a Call",
  },

  footerCta: {
    headline: "Your next level starts with one conversation.",
    cta: "Book a Call",
  },
}

/* ------------------------------------------------------------------- global/pro */

const globalPro: VariantContent = {
  hero: {
    heading: { lead: "Perform at the Highest Level.", accent: "Consistently." },
    subheadline:
      "Bespoke performance coaching for professional footballers. Discreet, data-driven, and built around your schedule.",
    cta: "Book a Call",
    image: {
      src: "/images/heroes/global-pro.jpg",
      alt: "Professional footballer during a match, with performance metrics overlaid",
      width: 3220,
      height: 1886,
    },
  },

  intro: {
    heading: { lead: "For Players", accent: "Already in the Game" },
    paragraphs: [
      "You're already competing at a professional level. Smart Coaching helps you stay there — and push higher. We provide the analytical edge, tactical clarity, and mental performance support that separates good professionals from elite ones.",
      "Our coaching is built around your season, your fixtures, and your specific development goals. Completely confidential. Completely tailored.",
    ],
  },

  /* "What We Deliver" — four capabilities rather than a sequence. */
  steps: {
    heading: { lead: "Your Performance,", accent: "Elevated" },
    items: [
      {
        step: "01",
        title: "Advanced Match\nAnalysis",
        description:
          "Detailed tactical and technical breakdowns of your performances, benchmarked against positional standards at your level and the level above.",
        visual: "video",
      },
      {
        step: "02",
        title: "1:1 Performance\nCoaching",
        description:
          "Strategic sessions focused on decision-making, positioning, in-game intelligence, and the specific areas your coaching staff may not have time to address individually.",
        visual: "tactical",
      },
      {
        step: "03",
        title: "Career Development\nSupport",
        description:
          "Whether you're pushing for a move, adapting to a new league, or recovering form after injury — we provide a structured plan to get you where you need to be.",
        visual: "bars",
      },
      {
        step: "04",
        title: "Confidential\n& Flexible",
        description:
          "All sessions work around your training and match schedule. Everything stays between you and your performance coach.",
        visual: "radar",
      },
    ],
  },

  addOn: {
    heading: { lead: "The Complete", accent: "Edge" },
    lede: "Professional football demands more than technical ability. Performance 360 gives you access to:",
    listHeading: "Performance 360",
    items: [
      {
        title: "Health Screening",
        description:
          "Comprehensive health screening to identify physical risks before they become injuries.",
      },
      {
        title: "Mental Performance",
        description:
          "Monthly sessions with a specialist Mental Performance Coach.",
      },
      {
        title: "Built for the Pro Game",
        description:
          "A support system built for the unique pressures of the professional game.",
      },
    ],
  },

  socialProof: {
    heading: { lead: "Trusted by Professionals", accent: "Across Europe" },
  },

  closing: {
    heading: { lead: "Let's", accent: "Talk" },
    body: "Confidential. No commitment. Book a call and we'll discuss how Smart Coaching fits into your season.",
    cta: "Book a Call",
  },

  footerCta: {
    headline: "Your next level starts with one conversation.",
    cta: "Book a Call",
  },
}

/* ---------------------------------------------------------------- global/agency */

const globalAgency: VariantContent = {
  hero: {
    heading: {
      lead: "Give Your Players the Edge.",
      accent: "Scale Your Operations.",
    },
    subheadline:
      "Performance coaching, data scouting, and player development infrastructure for forward-thinking football agencies.",
    cta: "Book a Call",
    image: {
      src: "/images/heroes/global-agency.jpg",
      alt: "Professional footballer in action, with performance metrics overlaid",
      width: 3220,
      height: 1886,
    },
  },

  intro: {
    heading: { lead: "A Performance Partner", accent: "for Your Agency" },
    paragraphs: [
      "Smart Coaching works with agencies to provide a layer of professional development support that most can't deliver in-house. From performance coaching for your roster to data-driven scouting that surfaces undervalued talent — we become an extension of your operation.",
      "Your players develop faster. Your scouting is sharper. Your agency looks more professional to clubs and families.",
    ],
  },

  /*
   * "Services for Agencies". Two of the three services carry their own bullet
   * list; the step card's description already renders with whitespace-pre-line,
   * so those bullets go in as separate lines rather than needing new markup.
   */
  steps: {
    heading: { lead: "Services for", accent: "Agencies" },
    items: [
      {
        step: "01",
        title: "Performance Coaching\nfor Your Roster",
        description:
          "Give every player on your books access to professional-grade analysis and 1:1 coaching. We handle the development pathway so you can focus on placements and relationships.\n\n• Game analysis and tactical reports for individual players\n• Monthly coaching programmes tailored to each player's needs\n• Progress reports you can share with clubs and families\n• Flexible packages that scale with your roster size",
        visual: "video",
      },
      {
        step: "02",
        title: "Data Scouting",
        description:
          "Leverage our data infrastructure to identify talent that others miss. We combine performance data, video analysis, and market intelligence to surface players who match your target profiles.\n\n• Custom scouting briefs tailored to your agency's focus\n• Data-backed player profiles with performance benchmarks\n• Market analysis to identify undervalued players\n• Regular scouting reports delivered on your schedule",
        visual: "radar",
      },
      {
        step: "03",
        title: "White-Label\nDevelopment Programmes",
        description:
          "Position your agency as one that genuinely develops players, not just represents them. Our programmes run under your brand, delivered by our coaches.",
        visual: "tactical",
      },
    ],
  },

  /* "Why Agencies Choose Smart Coaching" — five bullets, titles derived. */
  benefits: {
    heading: { lead: "Why Agencies Choose", accent: "Smart Coaching" },
    items: sgdCards([
      {
        title: "Genuine Value",
        description: "Adds genuine value to your player relationships.",
      },
      {
        title: "Differentiation",
        description: "Differentiates your agency in a crowded market.",
      },
      {
        title: "Scalable",
        description:
          "Scalable across your roster without hiring in-house staff.",
      },
      {
        title: "Professional Reporting",
        description: "Professional reporting you can share with clubs.",
      },
      {
        title: "Data Scouting",
        description:
          "Data scouting capabilities most agencies can't access.",
      },
    ]),
  },

  closing: {
    heading: { lead: "Let's Build", accent: "Something Together" },
    body: "Whether you have 5 players or 50, we'll design a package that fits your agency's needs and budget.",
    cta: "Book a Call",
  },

  footerCta: {
    headline: "Your next level starts with one conversation.",
    cta: "Book a Call",
  },
}

/*
 * Keyed by "<region>/<role>". The Global copy is genuinely different from the
 * UK copy in the approved design — the UK hero still reads "Analyse. Build.
 * Perform." — so the two regions must not share entries. Absent keys fall
 * through to an empty object and the section renders its original text.
 */
/*
 * UK variants carry only a hero photograph. Every other field is left
 * undefined, so the UK pages keep the copy they already have — the heading,
 * subheadline and CTA all fall through to the component's defaults.
 */
const ukPlayer: VariantContent = {
  intro: {
    paragraphs: [
      "We\u2019re an analysis-led player development service. We study your game the way a professional club\u2019s analysis department studies its first team, identify the details affecting your performance, and turn those findings into a clear, personalised development plan.",
      "Not generic feedback. Detailed support built around your game.",
    ],
  },
  hero: {
    subheadline:
      "At the top level, the margins are small. We find the ones in your game, show you exactly what's in the way, and build the plan to win them back.",
    image: {
      src: "/images/heroes/uk-player.jpg",
      width: 3840,
      height: 2249,
      alt: "Footballer in training, with performance metrics overlaid",
    },
  },
}

const ukPro: VariantContent = {
  intro: {
    paragraphs: [
      "We\u2019re an analysis-led player development service. We study your game the way a professional club\u2019s analysis department studies its first team, identify the details affecting your performance, and turn those findings into a clear, personalised development plan.",
      "Not generic feedback. Detailed support built around your game.",
    ],
  },
  hero: {
    subheadline:
      "At the top level, the margins are small. We find the ones in your game, show you exactly what's in the way, and build the plan to win them back.",
    image: {
      src: "/images/heroes/uk-pro-v2.jpg",
      width: 3220,
      height: 1886,
      alt: "Professional footballer during a match, with performance metrics overlaid",
    },
  },
}

const ukAgency: VariantContent = {
  intro: {
    paragraphs: [
      "We\u2019re an analysis-led player development service. We study your game the way a professional club\u2019s analysis department studies its first team, identify the details affecting your performance, and turn those findings into a clear, personalised development plan.",
      "Not generic feedback. Detailed support built around your game.",
    ],
  },
  hero: {
    subheadline:
      "At the top level, the margins are small. We find the ones in your game, show you exactly what's in the way, and build the plan to win them back.",
    image: {
      src: "/images/heroes/uk-agency.jpg",
      width: 3840,
      height: 2249,
      alt: "Professional footballer in action, with performance metrics overlaid",
    },
  },
}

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

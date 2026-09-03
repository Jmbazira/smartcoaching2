/*
 * Route model. The region/role choice lives in the URL rather than React
 * state, so a refresh keeps you on the same page, the back button works, and
 * a specific variant can be linked directly.
 */
export const regionSlugs = ["uk", "global"] as const
export const roleSlugs = ["player", "pro", "agency"] as const

export type RegionSlug = (typeof regionSlugs)[number]
export type RoleSlug = (typeof roleSlugs)[number]

/** Every valid site path, e.g. "/uk/player". */
export const sitePaths: string[] = regionSlugs.flatMap((region) =>
  roleSlugs.map((role) => `/${region}/${role}`),
)

/*
 * Enquiry inbox per region. Server-side delivery uses ENQUIRY_TO_UK /
 * ENQUIRY_TO_GLOBAL so the addresses can change without a deploy; these are
 * the client-side copies, used only for the mailto fallback and the "email us
 * directly" line, so they must stay in step with the dashboard.
 */
export const enquiryEmails: Record<string, string> = {
  uk: "anthony@smart-coaching.co.uk",
  global: "thomas@smartcoachingglobal.com",
}

export const enquiryEmailFor = (region: string): string =>
  enquiryEmails[region] ?? enquiryEmails.uk

export const isRegionSlug = (value: string): value is RegionSlug =>
  (regionSlugs as readonly string[]).includes(value)

export const isRoleSlug = (value: string): value is RoleSlug =>
  (roleSlugs as readonly string[]).includes(value)

/** Guards the ?from= return path so it can only ever point back into the site. */
export const isSitePath = (value: string | undefined): boolean =>
  Boolean(value && sitePaths.includes(value))

/* Region + role options for the pre-landing onboarding gate. */
export const onboardingRegions = [
  {
    id: "uk",
    title: "United Kingdom",
    description: "For players, professionals and agencies based in the UK.",
    image: "/images/uk-map.png",
  },
  {
    id: "global",
    title: "Global",
    description: "For players, professionals and agencies outside the United Kingdom.",
    image: "/images/world-map.png",
  },
]

export const onboardingRoles: {
  id: string
  title: string
  description: string
  illustration: string
}[] = [
  {
    id: "player",
    title: "Player",
    description:
      "Improve your game through professional performance analysis and personalised development.",
    illustration: "/images/role-player.png",
  },
  {
    id: "pro",
    title: "Professional Player",
    description:
      "Advanced tactical analysis and elite performance support for professional footballers.",
    illustration: "/images/role-pro.png",
  },
  {
    id: "agency",
    title: "Agency",
    description:
      "Player profiling, recruitment intelligence and performance reports for agencies.",
    illustration: "/images/role-agency.png",
  },
]

/*
 * Nav follows the order a visitor actually asks things in: what is this, how
 * does it work, does it work, how do I engage. "Work With Us" mirrors the
 * eyebrow on the section it points at, so the label and the heading reinforce
 * each other. `Contact us` covers the final step.
 *
 * No item is hardcoded active — the underline is driven by scroll position, so
 * it means "you are here" rather than being permanently stuck on one item.
 */
export const navLinks = [
  { label: "What We Do", target: "services" },
  { label: "How It Works", target: "process" },
  { label: "Results", target: "case-studies" },
  { label: "Work With Us", target: "paths" },
]

/*
 * The UK pages do not carry the Development Path tiers — that section is not in
 * the approved design — so "Work With Us" has no #paths to reach there. The
 * design still shows all four labels, so the item stays and points at the
 * enquiry form instead, which is the next thing "work with us" can mean.
 *
 * Returning the list per region keeps the navbar's scroll-spy and its rendered
 * links reading from one source; a hardcoded list would leave one of them
 * watching a section that isn't on the page.
 */
export const getNavLinks = (region: string) =>
  region === "uk"
    ? navLinks.map((link) => (link.target === "paths" ? { ...link, target: "book" } : link))
    : navLinks

/*
 * Hero trust row (2518:10241) — the five major European leagues, in the order
 * the design lays them out (which is not the order the files arrived in).
 *
 * Dimensions are each file's native pixel size, scaled to a common 30px height
 * so the marks sit on one optical baseline despite differing aspect ratios;
 * the supplied artwork is 31-32px tall, so this is a slight down-scale rather
 * than an upscale.
 *
 * `src` stays optional: a badge without one renders as a provisional chip
 * rather than a broken image.
 */
export type LeagueBadge = {
  name: string
  src?: string
  width: number
  height: number
}

export const leagueLogos: LeagueBadge[] = [
  { name: "Premier League", src: "/images/leagues/premier-league.png", width: 23, height: 30 },
  { name: "LaLiga", src: "/images/leagues/laliga.png", width: 22, height: 30 },
  { name: "Serie A", src: "/images/leagues/serie-a.png", width: 26, height: 30 },
  { name: "Bundesliga", src: "/images/leagues/bundesliga.png", width: 39, height: 30 },
  { name: "Ligue 1", src: "/images/leagues/ligue-1.png", width: 24, height: 30 },
]

export type CoreService = {
  title: string
  /** Newlines are preserved — the Mental & Health card is two paragraphs. */
  description: string
  icon: { src: string; width: number; height: number }
  /** The Mental & Health card spans both columns (2518:10294). */
  wide?: boolean
}

/*
 * Core Services cards — five, per the approved design board, with the Mental &
 * Health Screening card spanning both columns.
 */
export const coreServices: CoreService[] = [
  {
    title: "Video Analysis",
    description: "Every key moment from your match footage, broken down and explained",
    icon: { src: "/images/figma/icon-video.svg", width: 20, height: 16 },
  },
  {
    /* Two lines in the design, so the break is explicit rather than left to
       the column width. Was "Tactical Intelligence"; the icon is unchanged. */
    title: "Individual\nPerformance Training",
    description: "Developing you Technically and Physically",
    icon: { src: "/images/figma/icon-tactical.svg", width: 19.06, height: 20 },
  },
  {
    title: "Performance Data",
    description: "The numbers behind your game, benchmarked against pros.",
    icon: { src: "/images/figma/icon-data.svg", width: 18, height: 18 },
  },
  {
    title: "Individual Development",
    description: "A programme built from what we find, not a template",
    icon: { src: "/images/figma/icon-individual.svg", width: 18, height: 21 },
  },
]

/*
 * Figma: See The Game Differently — Feature Grid (2518:10440).
 * Icon leaf sizes are the 0.876x-scaled render sizes from the frame.
 */
export const seeDifferentlyFeatures: CoreService[] = [
  {
    title: "Video Analysis",
    description: "Detailed breakdown of every important moment.",
    icon: { src: "/images/figma/icon-sgd-video.svg", width: 17.52, height: 14.01 },
  },
  {
    /* Renamed from "Tactical Intelligence"; the head glyph is unchanged, since
       the design still uses it on this card. */
    title: "Individual Performance Training",
    description: "Improve technically and physically",
    icon: { src: "/images/figma/icon-sgd-tactical.svg", width: 16.65, height: 17.52 },
  },
  {
    title: "Performance Insights",
    description: "Identify strengths, weaknesses and key improvement areas.",
    icon: { src: "/images/figma/icon-sgd-insights.svg", width: 15.77, height: 15.77 },
  },
  {
    title: "Mental & Health Support",
    description: "Assessing habits and testing ones behaviours.",
    icon: { src: "/images/figma/icon-sgd-insights.svg", width: 15.77, height: 15.77 },
  },
  {
    title: "Personal Development",
    description: "Every programme is tailored to the individual player.",
    icon: { src: "/images/figma/icon-sgd-personal.svg", width: 15.77, height: 15.77 },
    wide: true,
  },
]

export type ProcessVisual = "video" | "radar" | "bars" | "tactical"

export type ProcessStep = {
  step: string
  /** Newlines mirror the designed two-line card titles. */
  title: string
  description: string
  visual: ProcessVisual
}

/* Figma: Our Analysis Process — Workflow Journey Layout (2518:10332) */
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Match Analysis",
    description:
      "Every match is carefully reviewed to identify strengths, weaknesses and key moments.",
    visual: "video",
  },
  {
    step: "02",
    title: "Performance\nBreakdown",
    description:
      "Professional performance metrics reveal exactly where improvements can be made.",
    visual: "radar",
  },
  {
    step: "03",
    title: "Mental & Health\nScreening",
    description: "Powered by Performance 360\nStrong minds build stronger players.",
    visual: "bars",
  },
  {
    step: "04",
    title: "Personal\nDevelopment Plan",
    description:
      "Every player receives a personalised development programme based on their analysis.",
    visual: "tactical",
  },
  {
    step: "05",
    title: "Continuous\nTracking",
    description:
      "Progress is continuously monitored to ensure measurable improvement over time.",
    visual: "bars",
  },
]

/* Figma: Statistical Breakdown panel (2518:10508) — bar widths are as designed. */
export const statBreakdown = [
  { label: "Pass Accuracy", value: "88%", barWidth: "100%" },
  { label: "Progressive Runs", value: "12%", barWidth: "13%" },
  { label: "xG Contribution", value: "45%", barWidth: "50%" },
]

/* Figma: Built for Elite Analysis checklist (2518:10564) */
export const qualityPillars = [
  {
    title: "Statistical Breakdown",
    description: "Comprehensive data points mapped to match events.",
  },
  {
    title: "Video Analysis",
    description: "Visual evidence with professional tactical telestration.",
  },
  {
    title: "Tactical Performance Review",
    description: "Expert insights on positioning and decision making.",
  },
]


/* Figma: Trusted by Elite Players — hero card (2518:10611) */
export type ElitePlayer = {
  name: string
  position: string
  /** Omitted where the portrait hasn't been supplied yet. */
  image?: string
}

/*
 * "Trusted by Elite Players" — uniform 4x2 grid of eight players.
 * Replaces the earlier featured-card + small-cards + "+50 Pros" bento.
 */
export const elitePlayers: ElitePlayer[] = [
  { name: "Jeremy Monga", position: "Winger", image: "/images/figma/player-monga-v2.jpg" },
  { name: "Destiny Udogie", position: "Left Back", image: "/images/figma/player-udogie.jpg" },
  { name: "Noah Saviolo", position: "Winger", image: "/images/figma/player-saviolo-v2.jpg" },
  {
    name: "Ngal'ayel Mukau",
    position: "Central Midfielder",
    image: "/images/figma/player-mukau.jpg",
  },
  {
    name: "Rafik Belghali",
    position: "Right-back",
    image: "/images/figma/player-belghali.jpg",
  },
  { name: "Kevin Danso", position: "Centre Back", image: "/images/figma/player-danson.jpg" },
  {
    name: "Josh Abe",
    position: "Winger and Forward",
    image: "/images/figma/player-abe.jpg",
  },
  {
    name: "Ryan McAidoo",
    position: "Winger",
    image: "/images/figma/player-mcaidoo.jpg",
  },
]

/*
 * "Individual 1-to-1 Performance Training" — UK pages only, all three roles.
 * Two delivery modules alongside the EBT Triangle.
 */
export const trainingModules = [
  {
    number: "01",
    title: "On-Pitch Coaching",
    description:
      "Technical and tactical development through structured on-pitch sessions. Ball mastery, positional awareness, decision-making under pressure, and game-scenario drills — all designed from your analysis.",
    icon: "pitch" as const,
  },
  {
    number: "02",
    title: "In-Gym Conditioning",
    description:
      "Strength, speed, agility, and injury prevention programmes tailored to football demands. Built around your physical profile and matched to the physical benchmarks identified in your performance data.",
    icon: "gym" as const,
  },
]

/*
 * EBT Triangle tiers, bottom band first. `side` is the outcome label that sits
 * to the right of each band in the design.
 */
export const ebtTiers = [
  { tier: "Execution", side: "Build the action" },
  { tier: "Time", side: "Add pressure" },
  { tier: "Fatigue", side: "Maintain quality" },
]

/*
 * "Data Evaluation" — UK agency page only. Each card carries a different proof
 * device below its copy: plain metrics, labelled bars, or a trajectory line.
 */
export type AgencyEvalCard = {
  number: string
  title: string
  description: string
  icon: "chart" | "profile" | "database"
  metrics?: { label: string; value: string }[]
  bars?: { label: string; value: string; pct: number }[]
  trajectory?: { label: string; points: string }
}

export const agencyEvalCards: AgencyEvalCard[] = [
  {
    number: "01",
    title: "Objective Negotiation Data",
    description:
      "Arm yourself with concrete performance metrics, statistical benchmarks, and trend data that strengthen your position at the negotiation table. No opinions — just evidence.",
    icon: "chart",
    metrics: [
      { label: "Pass Accuracy", value: "87%" },
      { label: "Progressive Carries", value: "+12%" },
      { label: "Defensive Actions", value: "Top 15%" },
    ],
  },
  {
    number: "02",
    title: "Comprehensive Player Profiling",
    description:
      "Full technical, tactical, physical, and mental breakdowns for each player. A complete dossier that goes beyond surface-level stats to reveal the full picture of a player's capabilities.",
    icon: "profile",
    bars: [
      { label: "Technical", value: "85%", pct: 85 },
      { label: "Tactical", value: "78%", pct: 78 },
      { label: "Physical", value: "91%", pct: 91 },
      { label: "Mental", value: "74%", pct: 74 },
    ],
  },
  {
    number: "03",
    title: "Performance & Data Evaluation",
    description:
      "Detailed match-by-match and season-long evaluations. We track progression, identify strengths and development areas, and benchmark against league and positional averages.",
    icon: "database",
    trajectory: {
      label: "Performance Trajectory (YTD)",
      // Gently rising line, matching the shape drawn in the design.
      points: "0,58 42,54 84,55 126,40 168,30 210,22 252,16",
    },
  },
]

/* Figma: Who's Behind It — credential cards (2518:10739) */
export const credentials = [
  {
    title: "UEFA Qualified Coaches",
    description: "Expert guidance from coaches holding top-tier European certifications.",
    icon: { src: "/images/figma/icon-uefa.svg", width: 17.0, height: 17.0 },
  },
  {
    title: "Professional Analysis Experience",
    description: "Years of evaluating match footage for elite professional clubs.",
    icon: { src: "/images/figma/icon-experience.svg", width: 18.71, height: 14.45 },
  },
  {
    title: "Performance Specialists",
    description: "Dedicated to optimizing physical and tactical player output.",
    icon: { src: "/images/figma/icon-specialist.svg", width: 16.16, height: 17.0 },
  },
  {
    title: "Data-Driven Development",
    description: "Leveraging advanced metrics to build targeted improvement plans.",
    icon: { src: "/images/figma/icon-datadriven.svg", width: 15.3, height: 15.3 },
  },
]

/* Figma: Real Players. Real Progress. (2518:10800) */
export const journeySteps = [
  "Match Analysis",
  "Performance Report",
  "Personal Dev Plan",
  "Improved Performance",
]

const CHIP_A = { src: "/images/figma/icon-chip-a.svg", width: 11.67, height: 7 }
const CHIP_B = { src: "/images/figma/icon-chip-b.svg", width: 9.33, height: 11.67 }

export const caseStudies = [
  {
    name: "Frank Onyeka",
    role: "Central Midfielder | First Team",
    image: "/images/figma/case-onyeka.jpg",
    quote:
      "The tactical breakdown showed me exactly where my runs were failing. Seeing the spatial data changed my entire approach in the final third.",
    results: [
      { label: "+18% Conversion.", icon: CHIP_A },
      { label: "+12% Movement Eff.", icon: CHIP_B },
    ],
  },
  {
    name: "Jeremy Monga",
    role: "Winger | Elite Rising Talent",
    image: "/images/figma/player-monga-v2.jpg",
    quote:
      "The analysis helped me identify my crossing habits and improve my output in the final third.",
    results: [
      { label: "+22% Pass Comp.", icon: CHIP_A },
      { label: "+15 Crossing Acc.", icon: CHIP_B },
    ],
  },
  {
    name: "Aboubakary Koita",
    role: "Winger | First Team",
    image: "/images/figma/case-koita.jpg",
    quote:
      "SC team have been a great help. The analysis exposed my poor body orientation before receiving the ball & my output in the final third",
    results: [
      // "Conversation" is the spelling used in the Figma file.
      { label: "+30% Goal Conversation Rate.", icon: CHIP_A },
      { label: "+30 Match Rating", icon: CHIP_B },
    ],
  },
]

/* Figma: Book Your Analysis — benefits list (2518:10967) */
export const bookingBenefits = [
  {
    label: "Professional Match Analysis",
    icon: { src: "/images/figma/icon-benefit-1.svg", width: 12.67, height: 12.67 },
  },
  {
    label: "Personalised Development Plan",
    icon: { src: "/images/figma/icon-benefit-2.svg", width: 11.81, height: 12.67 },
  },
  {
    label: "Elite Football Performance Insights",
    icon: { src: "/images/figma/icon-benefit-3.svg", width: 14.33, height: 10.76 },
  },
]

/*
 * Select options. The Figma frame only shows the placeholder state, so these
 * lists are a sensible default rather than transcribed values.
 */
export type DevelopmentPath = {
  option: string
  title: string
  description: string
  features: string[]
  /** Only the recommended tier has an action in sprint 1. */
  cta?: { label: string; href: string }
  /** Option 02 is the highlighted tier: yellow border, glow, solid CTA. */
  recommended?: boolean
}

/*
 * "Choose the right development path" service tiers. Not in the Figma file —
 * built from supplied designs, styled with the established tokens.
 */
export const developmentPaths: DevelopmentPath[] = [
  {
    option: "Option 01",
    title: "Video Analysis",
    description:
      "Professional match-by-match video analysis designed to identify strengths, weaknesses and key improvement opportunities.",
    features: ["Match footage review", "Tactical observations", "Personal feedback"],
  },
  {
    option: "Option 02",
    title: "Complete Performance Analysis",
    description:
      "Our most comprehensive service combining video review, performance data and personalised recommendations.",
    features: [
      "Video analysis",
      "Performance metrics",
      "Personal development plan",
      "Follow-up review",
    ],
    cta: { label: "Book a call", href: "#book" },
    recommended: true,
  },
  {
    option: "Option 03",
    title: "Ongoing Player Development",
    description:
      "Long-term support for players committed to continuous improvement throughout the season.",
    features: ["Ongoing reviews", "Progress tracking", "Updated analysis", "Personal guidance"],
  },
]

/* Closing "Let's Talk" CTA. */
export const letsTalk = {
  badge: "Limited player development",
  lede: "We work with a limited number of players at any one time. If this looks like the right fit, let's have a conversation and find out.",
  cta: { label: "Start the conversation", href: "#book" },
  smallPrint:
    "No pressure. No obligation. Just an honest conversation about your game and where you want to go next.",
}

export const ageGroups = ["U12", "U14", "U16", "U18", "U21", "Senior"] as const

/*
 * Who is filling the form in. Mirrors the three onboarding routes: a player
 * acting for themselves, a parent/guardian, or an agent acting for a
 * professional or academy player.
 */
export const enquirerTypes = [
  { id: "player", label: "I'm the player (16 or over)" },
  { id: "guardian", label: "I'm a parent or guardian" },
  { id: "advisor", label: "I'm an agent or advisor" },
] as const

export type EnquirerType = (typeof enquirerTypes)[number]["id"]

/*
 * Age groups below the UK digital-consent age of 16 for our purposes. A player
 * in one of these cannot submit the form for themselves — an adult must. U18
 * is excluded because it contains 16- and 17-year-olds, who can act for
 * themselves.
 */
export const underSixteenAgeGroups: readonly string[] = ["U12", "U14", "U16"]

export const UNDER_SIXTEEN_MESSAGE =
  "Players under 16 can't submit this form themselves. A parent, guardian or agent needs to complete it on your behalf."

export const CONSENT_LABEL =
  "I have read the Privacy Policy and consent to Smart Coaching using these details to respond to my enquiry."

export const playingPositions = [
  "Goalkeeper",
  "Defender",
  "Midfielder",
  "Forward",
] as const

/*
 * "All Athletes" roster — the full list behind the disclosure on the Trusted by
 * Elite Players section, shared by every region and role.
 *
 * Portraits come from one sprite sheet rather than 23 separate files. The
 * supplied artwork was a single flattened export of the whole panel, so the
 * photographs only exist inside it; addressing each cell by position avoids
 * slicing 23 low-quality crops out of it and keeps the whole thing to one
 * request. SPRITE holds the geometry the component needs to place each cell.
 *
 * `position` is the design's own wording, kept verbatim — including its
 * inconsistent casing. Filtering normalises instead of rewriting the labels.
 */
export const ATHLETE_SPRITE = {
  src: "/images/athletes/roster.jpg",
  imageWidth: 1336,
  imageHeight: 2685,
  cellWidth: 275,
  cellHeight: 268,
} as const

export type Athlete = {
  name: string
  position: string
  /** Top-left of this athlete's cell within the sprite sheet. */
  x: number
  y: number
}

const ATHLETE_COLS = [87, 382, 677, 971]
const ATHLETE_ROWS = [255, 644, 1033, 1422, 1811, 2200]

const roster: [string, string][] = [
  ["Jun'ai Byfield", "Centre-Back"],
  ["Caleb Okoli", "centre-back"],
  ["James Abankwah", "Centre-Back"],
  ["Andre Garcia", "left-back and winger"],
  ["Charles Sagoe", "Left Winger"],
  ["Abouakary Koita", "Left Winger"],
  ["Chizaram Ezenwata", "Centre-Forward"],
  ["Chido Obi", "Centre-Forward"],
  ["Lucia Kendall", "Midfielder"],
  ["Vivienne Lia", "Winger"],
  ["Maya Le Tissier", "Centre-back"],
  ["Moses Sesay", "Central Midfield."],
  ["Harrison Miles", "Central Midfield"],
  ["Leon Scarlett", "Left Winger"],
  ["Kaden Braithwaite", "Centre-Back"],
  ["Archie Brown", "Left-Back"],
  ["Ola Aina", "full-back"],
  ["Alejandro Gomes", "Central Midfield"],
  ["Nikita Paris", "forward"],
  ["Emmanuel Fejokwu", "Centre-Back"],
  ["Josh Ogunnaike", "Left-Back"],
  ["Ibrahim Cissoko", "Left Winger"],
  ["Jayden Meghoma", "left-back"],
]

export const allAthletes: Athlete[] = roster.map(([name, position], i) => ({
  name,
  position,
  x: ATHLETE_COLS[i % 4],
  y: ATHLETE_ROWS[Math.floor(i / 4)],
}))

/*
 * Filter groups for the Position control. The source labels vary in case and
 * one carries a stray full stop, so they are folded to a single key per role
 * while the cards keep the original wording.
 */
export const athletePositionGroups = (() => {
  const seen = new Map<string, string>()
  for (const { position } of allAthletes) {
    const key = position.toLowerCase().replace(/\.$/, "").trim()
    if (!seen.has(key)) seen.set(key, position.replace(/\.$/, "").trim())
  }
  return [...seen.entries()]
    .map(([key, label]) => ({ key, label }))
    .sort((a, b) => a.label.localeCompare(b.label))
})()

export const normalisePosition = (value: string) =>
  value.toLowerCase().replace(/\.$/, "").trim()

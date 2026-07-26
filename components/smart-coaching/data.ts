import type { LucideIcon } from "lucide-react"
import { Video, Target, LineChart, HeartPulse, Activity, Gauge, Timer } from "lucide-react"

export const navLinks = [
  { label: "Performance", target: "features" },
  { label: "Scouting", target: "quality" },
  { label: "Tactics", target: "features" },
  { label: "Academy", target: "players" },
]

export const trustedLeagues = ["EPL", "Championship", "Bundesliga", "Serie A"]

export type Feature = {
  title: string
  description: string
  icon: LucideIcon
}

export const features: Feature[] = [
  {
    title: "Video Analysis",
    description: "Frame-by-frame breakdowns of every action, so nothing in your game goes unseen.",
    icon: Video,
  },
  {
    title: "Tactical Intelligence",
    description: "Positioning, movement and decision-making mapped against professional standards.",
    icon: Target,
  },
  {
    title: "Performance Insights",
    description: "Elite metrics turned into a clear, honest picture of where you stand.",
    icon: LineChart,
  },
  {
    title: "Mental & Health Support",
    description: "Powered by Performance 360 — strong minds and bodies build stronger players.",
    icon: HeartPulse,
  },
]

export type QualityStat = {
  label: string
  value: string
  icon: LucideIcon
  accent?: boolean
}

export const qualityStats: QualityStat[] = [
  { label: "Analyst Workspace", value: "v2.0", icon: Gauge, accent: true },
  { label: "Pass Accuracy", value: "94%", icon: Activity },
  { label: "Distance Covered", value: "11.2 km", icon: Timer },
]

export type Player = {
  name: string
  position: string
  image: string
  metric: string
  metricLabel: string
  cta: string
  challenge: string
  analysis: string
  result: string
}

export const players: Player[] = [
  {
    name: "Destiny Udogie",
    position: "Left Wing-Back",
    image: "/images/case-4.png",
    metric: "+14%",
    metricLabel: "Progressive Runs",
    cta: "View Player",
    challenge: "Attacking output from wide areas was inconsistent, with overlaps arriving too late to hurt defences.",
    analysis: "Positional mapping revealed hesitation in transition and predictable timing on forward runs.",
    result: "A 14% rise in progressive carries and sharper final-third involvement across the season.",
  },
  {
    name: "Frank Onyeka",
    position: "Central Midfielder",
    image: "/images/case-1.png",
    metric: "+18%",
    metricLabel: "Conversion",
    cta: "Read Case Study",
    challenge: "Struggled to influence the final third, with inconsistent positioning during transitions.",
    analysis: "Video review across six matches exposed late arrivals into the box and predictable passing lanes.",
    result: "An 18% rise in goal conversion and measurable improvement in movement efficiency.",
  },
  {
    name: "Jeremy Monga",
    position: "Right Winger",
    image: "/images/case-2.png",
    metric: "+22%",
    metricLabel: "Pass Completion",
    cta: "View Player",
    challenge: "End product did not match his raw pace, with crosses and final passes breaking down.",
    analysis: "Tactical mapping highlighted poor body orientation and rushed decisions on the touchline.",
    result: "Pass completion up 22% and crossing accuracy up 15%, turning runs into real chances.",
  },
  {
    name: "Aboubakary Koita",
    position: "Centre Forward",
    image: "/images/case-3.png",
    metric: "+30%",
    metricLabel: "Goal Conversion",
    cta: "Read Case Study",
    challenge: "Despite strong link-up play, finishing numbers were well below his chance volume.",
    analysis: "Shot-map analysis exposed low-value shooting zones and hesitation in one-on-ones.",
    result: "A 30% jump in goal conversion and a higher average match rating the following season.",
  },
]

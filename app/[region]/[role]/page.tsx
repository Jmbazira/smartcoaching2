import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Landing } from '@/components/smart-coaching/landing'
import {
  isRegionSlug,
  isRoleSlug,
  regionSlugs,
  roleSlugs,
} from '@/components/smart-coaching/data'

type Params = { region: string; role: string }

/* All six region × role combinations are prerendered at build time. */
export function generateStaticParams(): Params[] {
  return regionSlugs.flatMap((region) => roleSlugs.map((role) => ({ region, role })))
}

const ROLE_LABEL: Record<string, string> = {
  player: 'Players',
  pro: 'Professional Players',
  agency: 'Agencies',
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { role } = await params
  const label = ROLE_LABEL[role]
  return {
    title: label
      ? `Smart Coaching for ${label} — Analyse. Build. Perform.`
      : 'Smart Coaching — Analyse. Build. Perform.',
  }
}

// params is a Promise in Next 16 — synchronous access was removed.
export default async function Page({ params }: { params: Promise<Params> }) {
  const { region, role } = await params

  // Anything outside the known combinations is a 404 rather than a blank page.
  if (!isRegionSlug(region) || !isRoleSlug(role)) notFound()

  return <Landing basePath={`/${region}/${role}`} region={region} role={role} />
}

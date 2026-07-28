'use client'

import { useState } from 'react'
import { Onboarding } from '@/components/smart-coaching/onboarding'
import { Landing } from '@/components/smart-coaching/landing'

export default function Page() {
  const [onboarded, setOnboarded] = useState(false)

  if (!onboarded) {
    return <Onboarding onComplete={() => setOnboarded(true)} />
  }

  return <Landing />
}

'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { onboardingRegions, onboardingRoles } from './data'
import { Accent, SectionHeading } from './section-heading'

type Step = 'region' | 'role'

/*
 * Region → role gate shown before the landing page.
 * Not part of the Figma file, so it is styled from the design's own tokens
 * (Bebas Neue headings, warm type ramp, 8/12px radii) to sit alongside it.
 * The heading and cards share one screen; the staggered entrance animation is
 * what makes it read as a sequence.
 *
 * Picking a role navigates to /{region}/{role} rather than flipping local
 * state, so the choice survives a refresh and is linkable.
 */
export function Onboarding() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('region')
  const [region, setRegion] = useState<string | null>(null)
  const [role, setRole] = useState<string | null>(null)

  return (
    <div className="bg-grid relative min-h-svh overflow-hidden bg-background">
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-6 md:px-10">
        <Image
          src="/images/figma/logo-wordmark.svg"
          alt="Smart Coaching"
          width={253.77}
          height={21.27}
          priority
        />
        <div className="flex items-center gap-2" role="presentation">
          {(['region', 'role'] as Step[]).map((s) => (
            <span
              key={s}
              className={cn(
                'h-1 w-10 rounded-full transition-colors',
                step === s ? 'bg-primary' : 'bg-border-strong',
              )}
            />
          ))}
        </div>
      </header>

      <div className="sc-container relative z-[1] flex min-h-svh flex-col items-center justify-center py-24">
        {step === 'region' ? (
          <div className="w-full">
            <div className="animate-fade-up mb-10 text-center">
              <p className="sc-eyebrow uppercase text-primary">Step 01 / Region</p>
              <SectionHeading as="h1" align="center" className="mt-4">
                Welcome to <Accent>Smart Coaching</Accent>
              </SectionHeading>
              <p className="mx-auto mt-4 max-w-lg text-lg leading-[28.8px] text-muted-foreground">
                To provide the most relevant experience, please select your region.
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
              {onboardingRegions.map((r, i) => (
                <OptionCard
                  key={r.id}
                  selected={region === r.id}
                  animationDelay={i * 100}
                  onClick={() => {
                    setRegion(r.id)
                    setStep('role')
                  }}
                >
                  <div className="relative mb-8 h-80 w-full shrink-0 overflow-hidden rounded-lg bg-white/[0.03]">
                    <Image
                      src={r.image}
                      alt={`${r.title} map`}
                      fill
                      className={cn(
                        'object-contain p-6 transition-opacity',
                        region === r.id ? 'opacity-100' : 'opacity-60 group-hover:opacity-100',
                      )}
                    />
                  </div>
                  <h2 className="font-display text-[32px] uppercase leading-[38.4px] text-foreground">
                    {r.title}
                  </h2>
                  <p className="mt-3 max-w-sm text-base leading-6 text-muted-foreground">
                    {r.description}
                  </p>
                </OptionCard>
              ))}
            </div>
          </div>
        ) : (
          <div className="animate-fade-up w-full">
            <div className="mb-10 text-center">
              <p className="sc-eyebrow uppercase text-primary">Step 02 / Role</p>
              <SectionHeading as="h1" align="center" className="mt-3">
                Who <Accent>are you?</Accent>
              </SectionHeading>
              <p className="mx-auto mt-4 max-w-lg text-lg leading-[28.8px] text-muted-foreground">
                Choose the experience that best matches your role.
              </p>
            </div>

            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
              {onboardingRoles.map((r, i) => {
                const Icon = r.icon
                const selected = role === r.id
                return (
                  <OptionCard
                    key={r.id}
                    selected={selected}
                    animationDelay={i * 100}
                    onClick={() => {
                      setRole(r.id)
                      router.push(`/${region}/${r.id}`)
                    }}
                  >
                    <div className="relative mb-6 h-80 w-full shrink-0 overflow-hidden rounded-lg bg-white/[0.03]">
                      <Image
                        src={r.illustration}
                        alt={`${r.title} illustration`}
                        fill
                        className={cn(
                          'object-contain p-6 transition-opacity',
                          selected ? 'opacity-100' : 'opacity-70 group-hover:opacity-100',
                        )}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b1b] via-transparent to-transparent" />
                      <span
                        className={cn(
                          'absolute left-5 top-5 inline-flex size-11 items-center justify-center rounded-lg transition-colors',
                          selected
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-background/80 text-primary backdrop-blur-sm group-hover:bg-primary group-hover:text-primary-foreground',
                        )}
                      >
                        <Icon className="size-5" />
                      </span>
                    </div>
                    <h2 className="font-display text-[32px] uppercase leading-[38.4px] text-foreground">
                      {r.title}
                    </h2>
                    <p className="mt-3 text-base leading-6 text-muted-foreground">{r.description}</p>
                  </OptionCard>
                )
              })}
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setStep('region')}
                className="sc-eyebrow uppercase text-muted-foreground transition-colors hover:text-foreground"
              >
                Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function OptionCard({
  selected,
  animationDelay,
  onClick,
  children,
}: {
  selected: boolean
  animationDelay: number
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      style={{ animationDelay: `${animationDelay}ms` }}
      className={cn(
        'animate-card-up group relative flex w-full cursor-pointer flex-col rounded-xl border bg-[#1c1b1b] p-8 text-left transition-colors',
        selected ? 'border-primary' : 'border-border hover:border-primary',
      )}
    >
      <span
        className={cn(
          'absolute right-5 top-5 z-[2] inline-flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300',
          selected ? 'scale-100' : 'scale-0',
        )}
      >
        <Check className="size-4" strokeWidth={3} />
      </span>

      {children}

      <span
        className={cn(
          'mt-auto inline-flex size-10 items-center justify-center self-end rounded-full border transition-colors',
          selected
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-border text-muted-foreground group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground',
        )}
      >
        <ArrowRight className="size-4" />
      </span>
    </button>
  )
}

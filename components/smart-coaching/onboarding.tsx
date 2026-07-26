"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, Check, User, ClipboardList, Building2, type LucideIcon } from "lucide-react"

type Region = {
  id: string
  title: string
  description: string
  image: string
}

const regions: Region[] = [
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

type Role = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  illustration: string
}

const roles: Role[] = [
  {
    id: "player",
    title: "Player",
    description: "Improve your game through professional performance analysis and personalised development.",
    icon: User,
    illustration: "/images/role-player.png",
  },
  {
    id: "professional",
    title: "Professional Player",
    description: "Advanced tactical analysis and elite performance support for professional footballers.",
    icon: ClipboardList,
    illustration: "/images/role-pro.png",
  },
  {
    id: "agency",
    title: "Agency",
    description: "Player profiling, recruitment intelligence and performance reports for agencies.",
    icon: Building2,
    illustration: "/images/role-agency.png",
  },
]

type Step = "region" | "role"

function Logo() {
  return (
    <span className="inline-flex items-baseline font-display text-lg tracking-wider text-foreground">
      SMART<span className="text-primary">COACHING</span>
      <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
    </span>
  )
}

export function Onboarding({ onComplete }: { onComplete?: () => void }) {
  const [step, setStep] = useState<Step>("region")
  const [region, setRegion] = useState<string | null>(null)
  const [role, setRole] = useState<string | null>(null)

  const handleRegionClick = (id: string) => {
    setRegion(id)
    setStep("role")
  }

  const handleRoleClick = (id: string) => {
    setRole(id)
    if (typeof onComplete === "function") {
      onComplete()
    }
  }

  return (
    <div className="relative min-h-svh overflow-hidden bg-background bg-grid">
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-6 md:px-10">
        <Logo />
        <div className="flex items-center gap-2">
          {(["region", "role"] as Step[]).map((s) => (
            <span
              key={s}
              className={`h-1 w-10 rounded-full transition-colors ${step === s ? "bg-primary" : "bg-border"}`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-[1] mx-auto flex min-h-svh max-w-7xl flex-col items-center justify-center px-6 py-24">
        {step === "region" && (
          <div key="region" className="w-full">
            <div className="animate-fade-up mb-10 text-center">
              <span className="font-mono text-xs uppercase tracking-widest text-primary">Step 01 / Region</span>
              <h1 className="mt-4 font-display text-5xl uppercase leading-[0.9] text-balance text-white md:text-7xl">
                WELCOME TO SMART COACHING
              </h1>
              <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-[#E2DAA8]/70">
                To provide the most relevant experience, please select your region.
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
              {regions.map((r, i) => {
                const selected = region === r.id
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleRegionClick(r.id)}
                    style={{ animationDelay: `${i * 100}ms` }}
                    className={`group animate-card-up relative flex min-h-[520px] w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card p-10 text-left transition-all ${
                      selected
                        ? "border-primary shadow-[0_0_0_1px_var(--primary)]"
                        : "border-border hover:border-primary hover:shadow-[0_0_0_1px_var(--primary)]"
                    }`}
                  >
                    <span
                      className={`absolute left-1/2 top-5 z-[2] inline-flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 ${
                        selected ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    >
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <div className="pointer-events-none relative mb-8 h-80 w-full flex-shrink-0 overflow-hidden rounded-xl bg-secondary">
                      <Image
                        src={r.image || "/placeholder.svg"}
                        alt={`${r.title} map`}
                        fill
                        className={`object-contain p-6 transition-opacity ${
                          selected ? "opacity-100" : "opacity-60 group-hover:opacity-100"
                        }`}
                      />
                    </div>
                    <div className="pointer-events-none z-10 flex flex-col">
                      <h3 className="font-display text-3xl uppercase">{r.title}</h3>
                      <p className="mt-3 max-w-sm text-pretty text-base leading-relaxed text-[#E2DAA8]/70">
                        {r.description}
                      </p>
                    </div>
                    <span
                      className={`pointer-events-none absolute bottom-8 right-8 inline-flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                        selected
                          ? "border border-primary bg-primary text-primary-foreground"
                          : "border border-border text-muted-foreground group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === "role" && (
          <div key="role" className="animate-fade-up w-full">
            <div className="mb-10 text-center">
              <span className="font-mono text-xs uppercase tracking-widest text-primary">Step 02 / Role</span>
              <h1 className="mt-3 font-display text-4xl leading-[0.95] text-balance md:text-6xl">WHO ARE YOU?</h1>
              <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-[#E2DAA8]/70">
                Choose the experience that best matches your role.
              </p>
            </div>

            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
              {roles.map((r) => {
                const Icon = r.icon
                const selected = role === r.id
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleRoleClick(r.id)}
                    className={`group relative flex min-h-[560px] w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-card text-left transition-all hover:-translate-y-1 ${
                      selected
                        ? "border-primary shadow-[0_0_0_1px_var(--primary)]"
                        : "border-border hover:border-primary hover:shadow-[0_0_0_1px_var(--primary)]"
                    }`}
                  >
                    <div className="pointer-events-none relative h-80 w-full flex-shrink-0 overflow-hidden bg-secondary/40">
                      <Image
                        src={r.illustration || "/placeholder.svg"}
                        alt={`${r.title} illustration`}
                        fill
                        className={`object-contain p-6 transition-opacity ${
                          selected ? "opacity-100" : "opacity-70 group-hover:opacity-100"
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

                      <span
                        className={`absolute left-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-xl transition-all ${
                          selected
                            ? "bg-primary text-primary-foreground"
                            : "bg-background/80 text-primary backdrop-blur-sm group-hover:bg-primary group-hover:text-primary-foreground"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>

                      <span
                        className={`absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300 ${
                          selected ? "scale-100 opacity-100" : "scale-0 opacity-0"
                        }`}
                      >
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                    </div>

                    <div className="pointer-events-none z-10 flex flex-1 flex-col p-8 pt-6">
                      <h3 className="font-display text-3xl uppercase leading-tight">{r.title}</h3>
                      <p className="mt-3 text-pretty text-base leading-relaxed text-[#E2DAA8]/70">{r.description}</p>
                      <span
                        className={`mt-auto inline-flex h-10 w-10 items-center justify-center self-end rounded-full transition-all ${
                          selected
                            ? "border border-primary bg-primary text-primary-foreground"
                            : "border border-border text-muted-foreground group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                        }`}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="mt-10 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setStep("region")}
                className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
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
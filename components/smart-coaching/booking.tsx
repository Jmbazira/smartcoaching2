"use client"

import { useState } from "react"
import { ArrowRight, Check, Mail, Send, Globe, Play } from "lucide-react"

const positions = ["Goalkeeper", "Defender", "Midfielder", "Forward", "Coach / Staff"]

export function Booking() {
  const [submitted, setSubmitted] = useState(false)
  const [position, setPosition] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="book" className="relative border-t border-border bg-background py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary">Start now</span>
          <h2 className="mt-3 font-display text-4xl leading-[0.9] text-balance md:text-7xl">
            BOOK YOUR
            <br />
            <span className="text-primary">FIRST ANALYSIS</span>
          </h2>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Send us your details and one match. We&apos;ll return a professional breakdown and a clear
            plan for what to work on next.
          </p>

          <ul className="mt-8 flex flex-col gap-3">
            {["Professional video breakdown", "Performance data report", "Personalised development plan"].map(
              (item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          {submitted ? (
            <div className="flex h-full min-h-80 flex-col items-center justify-center text-center">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-8 w-8" />
              </span>
              <h3 className="mt-6 font-display text-3xl">REQUEST RECEIVED</h3>
              <p className="mt-2 max-w-sm text-muted-foreground">
                Thanks for reaching out. Our analysis team will be in touch within 48 hours to get your
                footage.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="First name" name="firstName" placeholder="Marcus" />
                <Field label="Last name" name="lastName" placeholder="Bello" />
              </div>
              <Field label="Email" name="email" type="email" placeholder="you@email.com" />

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Primary position
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {positions.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPosition(p)}
                      className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                        position === p
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="goals"
                  className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                >
                  What do you want to improve?
                </label>
                <textarea
                  id="goals"
                  name="goals"
                  rows={3}
                  placeholder="Tell us about your game and your goals..."
                  className="mt-2 w-full resize-none rounded-lg border border-input bg-secondary/40 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="group mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 font-mono text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                Submit Request
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label htmlFor={name} className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-input bg-secondary/40 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-14 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="font-display text-3xl tracking-wider">
              SMART<span className="text-primary">COACHING</span>
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Analyse. Build. Perform. Elite football performance analysis for the next generation.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {[Send, Globe, Play, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center md:flex-row md:text-left">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Smart Coaching. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Powered by Performance 360
          </p>
        </div>
      </div>
    </footer>
  )
}
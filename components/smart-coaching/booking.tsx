'use client'

import { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { bookingBenefits, ageGroups, playingPositions } from './data'
import { Accent, SectionHeading } from './section-heading'

/* Figma: Book Your Analysis (2518:10958) */
export function Booking() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="book" className="relative overflow-hidden bg-background px-16 py-32">
      {/* Ambient glow behind the form card (2518:11061) */}
      <div className="pointer-events-none absolute left-[29.44%] right-[8.06%] top-1/2 h-[800px] -translate-y-1/2 rounded-full bg-[rgba(255,212,0,0.05)] blur-[60px]" />

      <div className="sc-container relative grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left column: copy & value prop (2518:10960) */}
        <div className="flex flex-col gap-8 lg:col-span-5 lg:pr-12 lg:pt-20">
          <div className="flex flex-col gap-[22.8px]">
            <SectionHeading className="tracking-[-1.8px]">
              Ready to see your
              <br />
              <Accent>Game differently?</Accent>
            </SectionHeading>
            <p className="max-w-[448px] text-lg leading-[28.8px] text-muted-foreground">
              Every great performance begins with understanding the details. Book your first
              analysis and discover exactly what&apos;s holding your game back.
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-4">
            {bookingBenefits.map((benefit) => (
              <div key={benefit.label} className="flex items-center gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-[#201f1f]">
                  <Image
                    src={benefit.icon.src}
                    alt=""
                    aria-hidden
                    width={benefit.icon.width}
                    height={benefit.icon.height}
                  />
                </span>
                <span className="text-base leading-6 text-foreground">{benefit.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-border pt-[33px]">
            <Image
              src="/images/figma/icon-trust.svg"
              alt=""
              aria-hidden
              width={20.654}
              height={19.731}
            />
            <span className="text-xs font-bold uppercase leading-3 tracking-[1.2px] text-[#353534]">
              Trusted by professional and academy players.
            </span>
          </div>
        </div>

        {/* Right column: form card (2518:10992) */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-[#201f1f] p-[41px] shadow-[0px_0px_60px_0px_rgba(0,0,0,0.6)] lg:col-span-7">
          {/* Tech accent line (2518:11060) */}
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[rgba(255,212,0,0)] via-[rgba(255,212,0,0.5)] to-[rgba(255,212,0,0)]" />

          {submitted ? (
            <div className="flex min-h-[560px] flex-col items-center justify-center text-center">
              <h3 className="font-display text-[32px] uppercase leading-[38.4px] text-foreground">
                Request received
              </h3>
              <p className="mt-3 max-w-sm text-base leading-6 text-muted-foreground">
                Thanks for reaching out. Our analysis team will be in touch within 48 hours to
                collect your footage.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Field name="firstName" label="First name" placeholder="JOHN" />
                <Field name="lastName" label="Last name" placeholder="DOE" />
                <Field
                  name="email"
                  label="Email address"
                  type="email"
                  placeholder="PLAYER@CLUB.COM"
                />
                <Field name="phone" label="Phone number" type="tel" placeholder="+44 7000 000000" />
                <Field name="club" label="Current club" placeholder="E.G. ARSENAL ACADEMY" />
                <SelectField
                  name="ageGroup"
                  label="Age group"
                  placeholder="SELECT AGE GROUP"
                  options={ageGroups}
                />
                <SelectField
                  name="position"
                  label="Playing position"
                  placeholder="SELECT POSITION"
                  options={playingPositions}
                />
                <Field name="level" label="Playing level" placeholder="E.G. SEMI-PRO, ACADEMY" />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="goals">Goals / Message</Label>
                <textarea
                  id="goals"
                  name="goals"
                  rows={4}
                  placeholder="WHAT DO YOU WANT TO ACHIEVE?"
                  className="resize-none border border-border bg-background px-[17px] py-[13px] text-base leading-6 text-foreground outline-none transition-colors placeholder:text-[#353534] focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="mt-2 flex h-[70.39px] w-full items-center justify-center gap-3 rounded-lg bg-primary font-display text-[32px] uppercase leading-[38.4px] text-background transition-colors hover:bg-primary/90"
              >
                Book my analysis
                <Image
                  src="/images/figma/icon-arrow-cta.svg"
                  alt=""
                  aria-hidden
                  width={15}
                  height={15}
                />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-xs font-bold uppercase leading-3 tracking-[1.2px] text-muted-foreground"
    >
      {children}
    </label>
  )
}

/* Inputs are square-cornered in the design — no radius. */
const fieldClass =
  'w-full border border-border bg-background px-[17px] pb-[15px] pt-[14px] text-base text-foreground outline-none transition-colors placeholder:text-[#353534] focus:border-primary'

function Field({
  name,
  label,
  type = 'text',
  placeholder,
}: {
  name: string
  label: string
  type?: string
  placeholder: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      <input id={name} name={name} type={type} required placeholder={placeholder} className={fieldClass} />
    </div>
  )
}

function SelectField({
  name,
  label,
  placeholder,
  options,
}: {
  name: string
  label: string
  placeholder: string
  options: readonly string[]
}) {
  const [value, setValue] = useState('')
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      <div className="relative">
        <select
          id={name}
          name={name}
          required
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className={cn(
            fieldClass,
            'appearance-none pr-12',
            value === '' && 'text-[#353534]',
          )}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-foreground">
              {option}
            </option>
          ))}
        </select>
        <Image
          src="/images/figma/icon-chevron.svg"
          alt=""
          aria-hidden
          width={24}
          height={24}
          className="pointer-events-none absolute right-[9px] top-1/2 -translate-y-1/2"
        />
      </div>
    </div>
  )
}

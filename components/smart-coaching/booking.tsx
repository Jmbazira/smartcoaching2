'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/buttons'
import { formatEnquiry, validateEnquiry, type EnquiryPayload } from '@/lib/enquiry'
import {
  ageGroups,
  bookingBenefits,
  enquirerTypes,
  playingPositions,
  type EnquirerType,
  enquiryEmailFor,
} from './data'
import { Accent, SectionHeading } from './section-heading'

type Status = 'idle' | 'sending' | 'delivered' | 'mailto'

/*
 * On a phone the form is taller than the viewport, so a validation failure can
 * leave the offending field off-screen with no indication of where the problem
 * is. Scroll the first one into view and focus it.
 *
 * Errors are walked in DOM order rather than object order, so the user is taken
 * to the topmost problem. Keys without an input of their own (consent, _form)
 * fall through to their container.
 */
function focusFirstError(errors: Record<string, string>) {
  const keys = Object.keys(errors)
  if (!keys.length) return

  const candidates = keys
    .map((key) => document.getElementById(key) ?? document.getElementsByName(key)[0])
    .filter((el): el is HTMLElement => Boolean(el))
    // topmost on the page, not first in the errors object
    .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)

  const target = candidates[0]
  if (!target) return

  target.scrollIntoView({ behavior: 'smooth', block: 'center' })
  // preventScroll so focus doesn't fight the smooth scroll we just started
  target.focus({ preventScroll: true })
}

/* Figma: Book Your Analysis (2518:10958) */
export function Booking({ privacyHref, region }: { privacyHref: string; region: string }) {
  /*
   * UK enquiries go to Anthony, Global to Thomas. The server does the real
   * routing from env vars; this is the address the mailto fallback uses and
   * the one shown in "email us directly", so a Global visitor whose send
   * fails is never handed the UK inbox.
   */
  const enquiryEmail = enquiryEmailFor(region)
  const [enquirerType, setEnquirerType] = useState<EnquirerType | ''>('')
  const [ageGroup, setAgeGroup] = useState('')
  const [position, setPosition] = useState('')
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')

  const actingAdult = enquirerType === 'guardian' || enquirerType === 'advisor'

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const value = (key: string) => String(form.get(key) ?? '')

    const payload: EnquiryPayload = {
      region,
      enquirerType,
      adultName: value('adultName'),
      adultEmail: value('adultEmail'),
      adultPhone: value('adultPhone'),
      adultRelationship: value('adultRelationship'),
      firstName: value('firstName'),
      lastName: value('lastName'),
      email: value('email'),
      phone: value('phone'),
      club: value('club'),
      ageGroup,
      position,
      level: value('level'),
      goals: value('goals'),
      consent,
      botField: value('botField'),
    }

    const local = validateEnquiry(payload)
    if (!local.ok) {
      setErrors(local.errors)
      focusFirstError(local.errors)
      return
    }

    setErrors({})
    setStatus('sending')

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json()

      if (!response.ok || !result.ok) {
        setErrors(result.errors ?? { _form: 'Something went wrong. Please try again.' })
        setStatus('idle')
        return
      }

      if (result.delivered) {
        setStatus('delivered')
        return
      }

      // Online delivery isn't configured yet — hand off to the visitor's own
      // email client so the enquiry still reaches us.
      const subject = `Analysis enquiry — ${payload.firstName} ${payload.lastName} (${payload.ageGroup})`
      window.location.href = `mailto:${enquiryEmail}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(formatEnquiry(payload))}`
      setStatus('mailto')
    } catch {
      setErrors({ _form: 'Could not reach the server. Please try again.' })
      setStatus('idle')
    }
  }

  return (
    <section id="book" className="relative overflow-hidden bg-background py-14 sm:py-24">
      {/* Ambient glow behind the form card (2518:11061) */}
      <div className="pointer-events-none absolute left-[29.44%] right-[8.06%] top-1/2 h-[800px] -translate-y-1/2 rounded-full bg-[rgba(255,212,0,0.05)] blur-[60px]" />

      <div className="sc-container relative grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left column: copy & value prop (2518:10960) */}
        <div className="flex flex-col gap-8 lg:col-span-5 lg:pr-12 lg:pt-20">
          <div className="flex flex-col gap-[22.8px]">
            <SectionHeading className="tracking-[-0.025em]">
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
            <span className="text-xs font-bold uppercase leading-3 tracking-[1.2px] text-subtle">
              Trusted by 200+ Professional and Academy players.
            </span>
          </div>
        </div>

        {/* Right column: form card (2518:10992) */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-[#201f1f] p-5 sm:p-8 lg:p-[41px] shadow-[0px_0px_60px_0px_rgba(0,0,0,0.6)] lg:col-span-7">
          {/* Tech accent line (2518:11060) */}
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[rgba(255,212,0,0)] via-[rgba(255,212,0,0.5)] to-[rgba(255,212,0,0)]" />

          {status === 'delivered' || status === 'mailto' ? (
            <div className="flex min-h-[380px] lg:min-h-[560px] flex-col items-center justify-center text-center">
              <h3 className="sc-card-title uppercase text-foreground">
                {status === 'delivered' ? 'Request received' : 'Almost there'}
              </h3>
              <p className="mt-3 max-w-sm text-base leading-6 text-muted-foreground">
                {status === 'delivered' ? (
                  <>
                    Thanks for reaching out. Our analysis team will be in touch within 48 hours to
                    collect your footage.
                  </>
                ) : (
                  <>
                    We&apos;ve opened your email app with your enquiry ready to send. If nothing
                    happened, email us directly at{' '}
                    <a
                      href={`mailto:${enquiryEmail}`}
                      className="text-primary underline underline-offset-2"
                    >
                      {enquiryEmail}
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
              {/* Who is enquiring — drives which contact fields are collected */}
              <fieldset className="flex flex-col gap-3">
                <legend className="pb-1 text-xs font-bold uppercase leading-3 tracking-[1.2px] text-muted-foreground">
                  Who is completing this form?
                </legend>
                {enquirerTypes.map((option) => (
                  <label
                    key={option.id}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 border px-[17px] py-[13px] text-base transition-colors',
                      enquirerType === option.id
                        ? 'border-primary text-foreground'
                        : 'border-border text-muted-foreground hover:border-foreground/40',
                    )}
                  >
                    <input
                      type="radio"
                      name="enquirerType"
                      value={option.id}
                      checked={enquirerType === option.id}
                      onChange={() => {
                        setEnquirerType(option.id)
                        setErrors((prev) => ({ ...prev, enquirerType: '', ageGroup: '' }))
                      }}
                      className="size-4 accent-[#ffd400]"
                    />
                    {option.label}
                  </label>
                ))}
                <FieldError message={errors.enquirerType} />
              </fieldset>

              {/* Adult's own details — only when acting on a player's behalf */}
              {actingAdult && (
                <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2">
                  <Field autoComplete="name" name="adultName" label="Your name" placeholder="SARAH DOE" error={errors.adultName} />
                  <Field autoComplete="email" inputMode="email"
                    name="adultEmail"
                    label="Your email"
                    type="email"
                    placeholder="YOU@EXAMPLE.COM"
                    error={errors.adultEmail}
                  />
                  <Field autoComplete="tel" inputMode="tel"
                    name="adultPhone"
                    label="Your phone number"
                    type="tel"
                    placeholder="+44 7000 000000"
                    error={errors.adultPhone}
                  />
                  <Field
                    name="adultRelationship"
                    label="Relationship to player"
                    placeholder="E.G. PARENT, AGENT"
                    error={errors.adultRelationship}
                  />
                </div>
              )}

              <div
                className={cn(
                  'grid grid-cols-1 gap-6 sm:grid-cols-2',
                  actingAdult && 'border-t border-border pt-6',
                )}
              >
                {actingAdult && (
                  <p className="text-xs font-bold uppercase leading-3 tracking-[1.2px] text-muted-foreground sm:col-span-2">
                    Player details
                  </p>
                )}
                <Field autoComplete="given-name" name="firstName" label="First name" placeholder="JOHN" error={errors.firstName} />
                <Field autoComplete="family-name" name="lastName" label="Last name" placeholder="DOE" error={errors.lastName} />

                {/* Player's own contact details only when they're the enquirer */}
                {!actingAdult && (
                  <>
                    <Field autoComplete="email" inputMode="email"
                      name="email"
                      label="Email address"
                      type="email"
                      placeholder="PLAYER@CLUB.COM"
                      error={errors.email}
                    />
                    <Field autoComplete="tel" inputMode="tel"
                      name="phone"
                      label="Phone number"
                      type="tel"
                      placeholder="+44 7000 000000"
                      error={errors.phone}
                    />
                  </>
                )}

                <Field autoComplete="organization" name="club" label="Current club" placeholder="E.G. ARSENAL ACADEMY" error={errors.club} />
                <SelectField
                  name="ageGroup"
                  label="Age group"
                  placeholder="SELECT AGE GROUP"
                  options={ageGroups}
                  value={ageGroup}
                  onChange={(next) => {
                    setAgeGroup(next)
                    setErrors((prev) => ({ ...prev, ageGroup: '' }))
                  }}
                  error={errors.ageGroup}
                />
                <SelectField
                  name="position"
                  label="Playing position"
                  placeholder="SELECT POSITION"
                  options={playingPositions}
                  value={position}
                  onChange={(next) => {
                    setPosition(next)
                    setErrors((prev) => ({ ...prev, position: '' }))
                  }}
                  error={errors.position}
                />
                <Field name="level" label="Playing level" placeholder="E.G. SEMI-PRO, ACADEMY" error={errors.level} />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="goals">Goals / Message</Label>
                <textarea
                  id="goals"
                  name="goals"
                  rows={4}
                  placeholder="WHAT DO YOU WANT TO ACHIEVE?"
                  className="resize-none border border-border bg-background px-[17px] py-[13px] text-base leading-6 text-foreground outline-none transition-colors placeholder:text-subtle/70 focus:border-primary"
                />
              </div>

              {/* Spam trap — hidden from users and assistive tech */}
              <input
                type="text"
                name="botField"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] size-0 opacity-0"
              />

              <div className="flex flex-col gap-2">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => {
                      setConsent(event.target.checked)
                      setErrors((prev) => ({ ...prev, consent: '' }))
                    }}
                    className="mt-1 size-4 shrink-0 accent-[#ffd400]"
                  />
                  <span>
                    I have read the{' '}
                    <Link href={privacyHref} className="text-primary underline underline-offset-2">
                      Privacy Policy
                    </Link>{' '}
                    and consent to Smart Coaching using these details to respond to my enquiry.
                  </span>
                </label>
                <FieldError message={errors.consent} />
              </div>

              <FieldError message={errors._form} />

              <Button type="submit" block disabled={status === 'sending'} className="mt-2">
                {status === 'sending' ? 'Sending…' : 'Get a call back'}
                <Image
                  src="/images/figma/icon-arrow-cta.svg"
                  alt=""
                  aria-hidden
                  width={15}
                  height={15}
                />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function FieldError({ message, id }: { message?: string; id?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="text-sm leading-5 text-[#ff8a8a]">
      {message}
    </p>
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
  'w-full border border-border bg-background px-[17px] pb-[15px] pt-[14px] text-base text-foreground outline-none transition-colors placeholder:text-subtle/70 focus:border-primary'

function Field({
  name,
  label,
  type = 'text',
  placeholder,
  error,
  autoComplete,
  inputMode,
}: {
  name: string
  label: string
  type?: string
  placeholder: string
  error?: string
  /* Lets the phone offer a saved value instead of retyping. */
  autoComplete?: string
  /* Picks the on-screen keyboard: email gets @, tel gets a keypad. */
  inputMode?: 'text' | 'email' | 'tel' | 'numeric'
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(fieldClass, error && 'border-[#ff8a8a]')}
      />
      <FieldError message={error} id={`${name}-error`} />
    </div>
  )
}

function SelectField({
  name,
  label,
  placeholder,
  options,
  value,
  onChange,
  error,
}: {
  name: string
  label: string
  placeholder: string
  options: readonly string[]
  value: string
  onChange: (value: string) => void
  error?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name}>{label}</Label>
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          className={cn(
            fieldClass,
            'appearance-none pr-12',
            value === '' && 'text-subtle/70',
            error && 'border-[#ff8a8a]',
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
      <FieldError message={error} />
    </div>
  )
}

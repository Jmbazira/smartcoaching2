import {
  UNDER_SIXTEEN_MESSAGE,
  underSixteenAgeGroups,
  type EnquirerType,
} from '@/components/smart-coaching/data'

export type EnquiryPayload = {
  enquirerType: EnquirerType | ''
  /** Adult's details — only collected when an adult is acting for a player. */
  adultName?: string
  adultEmail?: string
  adultPhone?: string
  adultRelationship?: string
  firstName: string
  lastName: string
  email?: string
  phone?: string
  club: string
  ageGroup: string
  position: string
  level: string
  goals?: string
  consent: boolean
  /** Spam trap — must be empty. */
  botField?: string
}

export type ValidationResult = {
  ok: boolean
  /** Field name → message. `_form` holds errors not tied to one field. */
  errors: Record<string, string>
}

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)

const ADULT_TYPES: EnquirerType[] = ['guardian', 'advisor']

/*
 * Single source of truth for enquiry validation. Imported by the form for
 * inline feedback AND by the API route, so the age rule cannot be bypassed by
 * editing the client bundle.
 */
export function validateEnquiry(payload: EnquiryPayload): ValidationResult {
  const errors: Record<string, string> = {}
  const trim = (v?: string) => (v ?? '').trim()

  if (!payload.enquirerType) {
    errors.enquirerType = 'Please tell us who is completing this form.'
  }

  const actingAdult = ADULT_TYPES.includes(payload.enquirerType as EnquirerType)

  // The core rule: an under-16 cannot submit on their own behalf.
  if (
    payload.enquirerType === 'player' &&
    underSixteenAgeGroups.includes(payload.ageGroup)
  ) {
    errors.ageGroup = UNDER_SIXTEEN_MESSAGE
  }

  if (actingAdult) {
    if (!trim(payload.adultName)) errors.adultName = 'Please enter your name.'
    if (!isEmail(trim(payload.adultEmail))) {
      errors.adultEmail = 'Please enter a valid email address.'
    }
    if (!trim(payload.adultRelationship)) {
      errors.adultRelationship = 'Please tell us your relationship to the player.'
    }
  } else {
    if (!isEmail(trim(payload.email))) {
      errors.email = 'Please enter a valid email address.'
    }
  }

  if (!trim(payload.firstName)) errors.firstName = "Please enter the player's first name."
  if (!trim(payload.lastName)) errors.lastName = "Please enter the player's last name."
  if (!trim(payload.club)) errors.club = 'Please enter the current club.'
  if (!payload.ageGroup) errors.ageGroup = errors.ageGroup ?? 'Please select an age group.'
  if (!payload.position) errors.position = 'Please select a playing position.'
  if (!trim(payload.level)) errors.level = 'Please enter the playing level.'

  if (!payload.consent) {
    errors.consent = 'Please confirm you consent to us using these details.'
  }

  // Honeypot: a real user never fills a hidden field.
  if (trim(payload.botField)) errors._form = 'Submission rejected.'

  return { ok: Object.keys(errors).length === 0, errors }
}

/** Plain-text summary used for both the email body and the mailto fallback. */
export function formatEnquiry(payload: EnquiryPayload): string {
  const lines: string[] = []
  const actingAdult = ADULT_TYPES.includes(payload.enquirerType as EnquirerType)

  if (actingAdult) {
    lines.push(
      `Enquiry from: ${payload.adultName} (${
        payload.enquirerType === 'guardian' ? 'parent/guardian' : 'agent/advisor'
      })`,
      `Relationship: ${payload.adultRelationship}`,
      `Email: ${payload.adultEmail}`,
    )
    if (payload.adultPhone) lines.push(`Phone: ${payload.adultPhone}`)
    lines.push('', '--- Player ---')
  } else {
    lines.push('Enquiry from: the player', `Email: ${payload.email}`)
    if (payload.phone) lines.push(`Phone: ${payload.phone}`)
    lines.push('', '--- Player ---')
  }

  lines.push(
    `Name: ${payload.firstName} ${payload.lastName}`,
    `Age group: ${payload.ageGroup}`,
    `Position: ${payload.position}`,
    `Club: ${payload.club}`,
    `Level: ${payload.level}`,
  )

  if (payload.goals?.trim()) {
    lines.push('', '--- Goals ---', payload.goals.trim())
  }

  return lines.join('\n')
}

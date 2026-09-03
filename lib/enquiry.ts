import {
  UNDER_SIXTEEN_MESSAGE,
  underSixteenAgeGroups,
  type EnquirerType,
} from '@/components/smart-coaching/data'

export type EnquiryPayload = {
  /*
   * Which site the enquiry came from, so the route can pick the right inbox.
   * Optional: an older cached bundle posting without it still delivers, to the
   * single ENQUIRY_TO fallback rather than to nobody.
   */
  region?: string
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
/*
 * Which inbox an enquiry goes to. UK enquiries go to Anthony, Global to
 * Thomas, via ENQUIRY_TO_UK / ENQUIRY_TO_GLOBAL so the addresses can be
 * changed in the dashboard without a deploy.
 *
 * The region is client-supplied, so it is matched against the two known values
 * rather than used to build a variable name: a forged or missing region falls
 * back to ENQUIRY_TO and is still delivered. A region whose own variable is
 * unset does the same, which is what lets the routing be rolled out or rolled
 * back one region at a time.
 *
 * Lives here rather than in the route so it can be tested directly.
 */
export function pickEnquiryRecipient(
  region: string | undefined,
  env: Record<string, string | undefined>,
): { to: string | undefined; region: 'uk' | 'global' | null } {
  const key = region === 'uk' || region === 'global' ? region : null
  const routed =
    key === 'uk' ? env.ENQUIRY_TO_UK : key === 'global' ? env.ENQUIRY_TO_GLOBAL : undefined
  return { to: routed || env.ENQUIRY_TO, region: key }
}

export function formatEnquiry(payload: EnquiryPayload): string {
  const lines: string[] = []
  const actingAdult = ADULT_TYPES.includes(payload.enquirerType as EnquirerType)

  /*
   * Which site this came from, first line. Both inboxes can receive either
   * region if the routing is ever misconfigured, and the body is the only
   * place that would show it.
   */
  if (payload.region) {
    lines.push(`Enquiry source: ${payload.region === 'uk' ? 'UK' : 'Global'} site`, '')
  }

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

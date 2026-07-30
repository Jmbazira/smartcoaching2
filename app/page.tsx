import { Onboarding } from '@/components/smart-coaching/onboarding'

/*
 * The region/role picker. Choosing a role navigates to /{region}/{role}, so
 * the visitor's choice lives in the URL rather than component state.
 */
export default function Page() {
  return <Onboarding />
}

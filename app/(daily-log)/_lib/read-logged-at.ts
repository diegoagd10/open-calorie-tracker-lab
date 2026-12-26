import { invalidInput } from '../../_shared/_lib/private-route'
import type { CheckedTime } from './checked-time.model'
import { hasBegun } from './logged-at'

export const readLoggedAt = (text: string): CheckedTime => {
  const time = new Date(text)
  return hasBegun(time)
    ? { loggedAt: time }
    : { refusal: invalidInput([{ field: 'loggedAt', detail: 'Send a day that has begun' }]) }
}

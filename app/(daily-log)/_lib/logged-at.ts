import type { LoggedAt } from '../../_shared/_lib/logged-at.model'

const DAY_MS = 24 * 60 * 60 * 1000

export const hasBegun = (time: Date): time is LoggedAt => time.getTime() <= Date.now() + DAY_MS

export const toLoggedAt = (time: Date): LoggedAt => {
  if (!hasBegun(time))
    throw new Error('A meal or drink cannot be saved on a day that has not begun')
  return time
}

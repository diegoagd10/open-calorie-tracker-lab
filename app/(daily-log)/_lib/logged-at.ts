import type { LoggedAt } from '../../_shared/_lib/logged-at.model'

const LONGEST_DAY_MS = 25 * 60 * 60 * 1000

export const latestLoggedAt = (): number => Date.now() + LONGEST_DAY_MS

export const hasBegun = (time: Date): time is LoggedAt => time.getTime() <= latestLoggedAt()

export const toLoggedAt = (time: Date): LoggedAt => {
  if (!hasBegun(time))
    throw new Error('A meal or drink cannot be saved on a day that has not begun')
  return time
}

import type { LoggedAt } from '../../_shared/_lib/logged-at.model'
import type { Tap } from './api/models'
import { dayRange } from './day-range'
import { toLoggedAt } from './logged-at'

export const tapTime = ({ at, date, timeZone }: Tap): LoggedAt | undefined => {
  try {
    const now = Temporal.Instant.fromEpochMilliseconds(Date.now()).toZonedDateTimeISO(timeZone)
    const latest = now.toInstant().add({ hours: 24 }).epochMilliseconds
    const tomorrow = now.toPlainDate().add({ days: 1 })
    if (Temporal.PlainDate.compare(date, tomorrow) > 0) return undefined
    const { start, end } = dayRange({ date, timeZone })
    const time = Math.max(new Date(at).getTime(), start.getTime())
    return toLoggedAt(new Date(Math.min(time, end.getTime() - 1, latest)))
  } catch {
    return undefined
  }
}

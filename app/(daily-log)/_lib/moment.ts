import type { LoggedAt } from '../../_shared/_lib/logged-at.model'
import { ToolRefusal } from '../../_shared/_lib/tool-refusal'
import { dayRange } from './day-range'
import { toLoggedAt } from './logged-at'
import type { LocalMoment, Moment } from './moment.model'

const inZone = (at: Date, timeZone: string): Temporal.ZonedDateTime =>
  Temporal.Instant.fromEpochMilliseconds(at.getTime()).toZonedDateTimeISO(timeZone)

export const localMoment = (loggedAt: string, timeZone: string): LocalMoment => {
  const local = inZone(new Date(loggedAt), timeZone)
  return {
    date: local.toPlainDate().toString(),
    time: local.toPlainTime().toString({ smallestUnit: 'minute' }),
  }
}

export const momentOf = ({ timeZone, date, time }: Moment, before?: string): LoggedAt => {
  const now = new Date()
  const today = inZone(now, timeZone).toPlainDate()
  const local = inZone(before === undefined ? now : new Date(before), timeZone)
  const day = date === undefined ? local.toPlainDate() : Temporal.PlainDate.from(date)
  const moved = day.toZonedDateTime({ timeZone, plainTime: time ?? local.toPlainTime() })
  const at = new Date(moved.epochMilliseconds)
  if (time !== undefined && moved.toPlainTime().toString({ smallestUnit: 'minute' }) !== time)
    throw new ToolRefusal('The clocks skipped that time that day. Send another time.')
  if (Temporal.PlainDate.compare(day, today) > 0 || (time !== undefined && at > now))
    throw new ToolRefusal('This has not happened yet. Send a day and time in the past.')
  if (time !== undefined) return toLoggedAt(at)
  if (before !== undefined) return toLoggedAt(at > now ? now : at)
  return toLoggedAt(
    day.equals(today)
      ? now
      : new Date(dayRange({ date: day.toString(), timeZone }).end.getTime() - 1),
  )
}

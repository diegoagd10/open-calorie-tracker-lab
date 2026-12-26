import { Param, type SQL, and, gte, lt } from 'drizzle-orm'
import type { meal, waterEntry } from '../../_shared/_lib/schema'
import type { DayRange } from './day-range.model'

export const loggedIn = (
  column: typeof meal.loggedAt | typeof waterEntry.loggedAt,
  { start, end }: Partial<DayRange>,
): SQL | undefined =>
  and(start && gte(column, new Param(start, column)), end && lt(column, new Param(end, column)))

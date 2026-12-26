import type { LoggedAt } from '../../_shared/_lib/logged-at.model'
import type { MealEdit, MealGroup, WaterEntryEdit } from './api/models'

export type TimedMealEdit = Omit<MealEdit, 'loggedAt'> & { loggedAt?: LoggedAt }
export type TimedMealGroup = Omit<MealGroup, 'loggedAt'> & { loggedAt: LoggedAt }
export type TimedWaterEdit = Omit<WaterEntryEdit, 'loggedAt'> & { loggedAt?: LoggedAt }

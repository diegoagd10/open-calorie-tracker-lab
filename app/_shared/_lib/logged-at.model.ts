import { z } from 'zod'

const DAY_MS = 24 * 60 * 60 * 1000

export const LoggedAt = z
  .date()
  .refine((time) => time.getTime() <= Date.now() + DAY_MS, 'Send a day that has begun')
  .brand('LoggedAt')
export type LoggedAt = z.infer<typeof LoggedAt>

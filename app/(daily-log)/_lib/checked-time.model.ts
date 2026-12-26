import type { InvalidInputResponse } from '../../_shared/_lib/api/models'
import type { LoggedAt } from '../../_shared/_lib/logged-at.model'

export type CheckedTime =
  | { loggedAt: LoggedAt; refusal?: never }
  | { loggedAt?: never; refusal: { status: 400; data: InvalidInputResponse } }

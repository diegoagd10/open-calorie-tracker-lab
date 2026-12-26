import { LoggedAt } from '../../_shared/_lib/logged-at.model'
import { invalidInput } from '../../_shared/_lib/private-route'

export const readLoggedAt = (
  time: string,
):
  | { loggedAt: LoggedAt; refusal?: never }
  | { loggedAt?: never; refusal: ReturnType<typeof invalidInput> } => {
  const { data, error } = LoggedAt.safeParse(new Date(time))
  return error
    ? {
        refusal: invalidInput(
          error.issues.map(({ message }) => ({ field: 'loggedAt', detail: message })),
        ),
      }
    : { loggedAt: data }
}

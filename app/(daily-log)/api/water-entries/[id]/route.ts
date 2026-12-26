import type { NextRequest } from 'next/server'
import type { deleteWaterEntryResponse, updateWaterEntryResponse } from '../../../_lib/api/client'
import { WaterEntry, WaterEntryEdit } from '../../../_lib/api/models'
import {
  invalidInput,
  notFound,
  privateChange,
  readBody,
} from '../../../../_shared/_lib/private-route'
import { itemId } from '../../../_lib/item-id'
import { readLoggedAt } from '../../../_lib/read-logged-at'
import { removeWaterEntry, updateWaterEntry } from '../../../_lib/water-entries'

const NOT_FOUND = 'This entry or container does not exist'

const entryId = async ({ params }: RouteContext<'/api/water-entries/[id]'>): Promise<number> =>
  itemId((await params).id)

export async function PATCH(
  request: NextRequest,
  context: RouteContext<'/api/water-entries/[id]'>,
): Promise<Response> {
  return privateChange<updateWaterEntryResponse>(async (userId) => {
    const { input, refusal } = await readBody(request, WaterEntryEdit)
    if (refusal) return refusal
    if (Object.keys(input).length === 0)
      return invalidInput([{ field: 'body', detail: 'Send what changes' }])
    const { loggedAt: time, ...edit } = input
    const { loggedAt, refusal: notBegun } = time === undefined ? {} : readLoggedAt(time)
    if (notBegun) return notBegun
    const entry = await updateWaterEntry(userId, await entryId(context), {
      ...edit,
      ...(loggedAt && { loggedAt }),
    })
    return entry ? { status: 200, data: entry } : notFound(NOT_FOUND)
  }, WaterEntry)
}

export async function DELETE(
  _request: NextRequest,
  context: RouteContext<'/api/water-entries/[id]'>,
): Promise<Response> {
  return privateChange<deleteWaterEntryResponse>(async (userId) =>
    (await removeWaterEntry(userId, await entryId(context)))
      ? { status: 204, data: undefined }
      : notFound(NOT_FOUND),
  )
}

import type { NextRequest } from 'next/server'
import {
  invalidInput,
  notFound,
  privateChange,
  readBody,
} from '../../../../_shared/_lib/private-route'
import type { arrangeMealsResponse } from '../../../_lib/api/client'
import { MealArrangement, MealList } from '../../../_lib/api/models'
import { arrangeMeals } from '../../../_lib/meals'
import { readLoggedAt } from '../../../_lib/read-logged-at'

export async function PUT(request: NextRequest): Promise<Response> {
  return privateChange<arrangeMealsResponse>(async (userId) => {
    const { input, refusal } = await readBody(request, MealArrangement)
    if (refusal) return refusal
    const ids = input.meals.flatMap(({ ingredientIds }) => ingredientIds)
    if (new Set(ids).size < ids.length)
      return invalidInput([{ field: 'meals', detail: 'Put each ingredient in only one meal' }])
    const groups = []
    for (const { loggedAt: time, ...group } of input.meals) {
      const { loggedAt, refusal: notBegun } = readLoggedAt(time)
      if (notBegun) return notBegun
      groups.push({ ...group, loggedAt })
    }
    const meals = await arrangeMeals(userId, groups)
    return meals
      ? { status: 200, data: { meals } }
      : notFound('One of these ingredients does not exist')
  }, MealList)
}

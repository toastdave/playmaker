import { readGamePlanRequest, validateGamePlanRequest } from '$lib/game-plans'
import { generateGamePlan } from '$lib/server/game-plans'
import { getWorkspaceData } from '$lib/server/workspace'
import { defaultGamePlanRequest } from '$lib/types/game-plan'
import { fail } from '@sveltejs/kit'
import type { Actions, PageServerLoad } from './$types'

export const load: PageServerLoad = async () => ({
	workspace: await getWorkspaceData(),
	defaults: defaultGamePlanRequest,
})

export const actions: Actions = {
	default: async ({ locals, request }) => {
		const formData = await request.formData()
		const payload = readGamePlanRequest(formData)
		const errors = validateGamePlanRequest(payload)
		const workspace = await getWorkspaceData()

		if (Object.keys(errors).length > 0) {
			return fail(400, {
				errors,
				status: 'validation-error',
				values: payload,
				workspace,
			})
		}

		const generated = await generateGamePlan({
			organizationId: workspace.organizationId,
			request: payload,
			userId: locals.user?.id ?? null,
		})

		return {
			generatedPlan: generated.result,
			persisted: generated.persisted,
			status: 'success',
			values: payload,
			workspace,
		}
	},
}

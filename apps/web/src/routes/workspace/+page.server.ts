import { readGamePlanRequest, validateGamePlanRequest } from '$lib/game-plans'
import {
	generateGamePlan,
	getGamePlanByArtifactId,
	listRecentGamePlans,
} from '$lib/server/game-plans'
import { getWorkspaceData } from '$lib/server/workspace'
import { defaultGamePlanRequest } from '$lib/types/game-plan'
import { fail, redirect } from '@sveltejs/kit'
import type { Actions, PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url }) => {
	const workspace = await getWorkspaceData()
	const recentPlans = await listRecentGamePlans(workspace.organizationId)
	const requestedPlanId = url.searchParams.get('plan')
	const requestedPlan = requestedPlanId
		? ((await getGamePlanByArtifactId(workspace.organizationId, requestedPlanId)) ?? null)
		: null
	const activePlan = requestedPlan ?? recentPlans[0] ?? null

	return {
		workspace,
		defaults: activePlan?.request ?? defaultGamePlanRequest,
		generatedPlan: activePlan?.result ?? null,
		activePlanId: activePlan?.artifactId ?? null,
		recentPlans,
	}
}

export const actions: Actions = {
	default: async ({ locals, request }) => {
		const formData = await request.formData()
		const payload = readGamePlanRequest(formData)
		const errors = validateGamePlanRequest(payload)
		const workspace = await getWorkspaceData()
		const recentPlans = await listRecentGamePlans(workspace.organizationId)

		if (Object.keys(errors).length > 0) {
			return fail(400, {
				activePlanId: null,
				errors,
				recentPlans,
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

		if (generated.persisted.artifactId) {
			throw redirect(303, `/workspace?plan=${generated.persisted.artifactId}`)
		}

		return {
			activePlanId: null,
			generatedPlan: generated.result,
			persisted: generated.persisted,
			recentPlans,
			status: 'success',
			values: payload,
			workspace,
		}
	},
}

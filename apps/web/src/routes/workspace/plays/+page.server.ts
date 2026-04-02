import { readPlayLabRequest, validatePlayLabRequest } from '$lib/play-lab'
import {
	generatePlayConcept,
	getPlayConceptByArtifactId,
	listRecentPlayConcepts,
} from '$lib/server/play-lab'
import { getPlayLabWorkspaceData } from '$lib/server/play-lab-workspace'
import { defaultPlayLabRequest } from '$lib/types/play'
import { fail, redirect } from '@sveltejs/kit'
import type { Actions, PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ url }) => {
	const workspace = await getPlayLabWorkspaceData()
	const recentConcepts = await listRecentPlayConcepts(workspace.organizationId)
	const requestedConceptId = url.searchParams.get('play')
	const requestedConcept = requestedConceptId
		? ((await getPlayConceptByArtifactId(workspace.organizationId, requestedConceptId)) ?? null)
		: null
	const activeConcept = requestedConcept ?? recentConcepts[0] ?? null

	return {
		workspace,
		defaults: activeConcept?.request ?? defaultPlayLabRequest,
		generatedConcept: activeConcept?.result ?? null,
		activeConceptId: activeConcept?.artifactId ?? null,
		recentConcepts,
	}
}

export const actions: Actions = {
	default: async ({ locals, request }) => {
		const formData = await request.formData()
		const payload = readPlayLabRequest(formData)
		const errors = validatePlayLabRequest(payload)
		const workspace = await getPlayLabWorkspaceData()
		const recentConcepts = await listRecentPlayConcepts(workspace.organizationId)

		if (Object.keys(errors).length > 0) {
			return fail(400, {
				activeConceptId: null,
				errors,
				recentConcepts,
				status: 'validation-error',
				values: payload,
				workspace,
			})
		}

		const generated = await generatePlayConcept({
			organizationId: workspace.organizationId,
			request: payload,
			userId: locals.user?.id ?? null,
		})

		if (generated.persisted.artifactId) {
			throw redirect(303, `/workspace/plays?play=${generated.persisted.artifactId}`)
		}

		return {
			activeConceptId: null,
			generatedConcept: generated.result,
			persisted: generated.persisted,
			recentConcepts,
			status: 'success',
			values: payload,
			workspace,
		}
	},
}

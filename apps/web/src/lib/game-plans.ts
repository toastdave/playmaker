import type { GamePlanRequest } from '$lib/types/game-plan'

const requiredFields: Array<keyof GamePlanRequest> = [
	'ownTeamLabel',
	'opponentTeamLabel',
	'weekLabel',
	'offensiveIdentity',
	'defensiveIdentity',
	'priorityFocus',
	'knownTendencies',
	'redZoneFocus',
	'twoMinuteFocus',
	'personnelNotes',
]

function cleanValue(value: FormDataEntryValue | null) {
	return typeof value === 'string' ? value.trim() : ''
}

export function readGamePlanRequest(formData: FormData): GamePlanRequest {
	return {
		ownTeamLabel: cleanValue(formData.get('ownTeamLabel')),
		opponentTeamLabel: cleanValue(formData.get('opponentTeamLabel')),
		weekLabel: cleanValue(formData.get('weekLabel')),
		offensiveIdentity: cleanValue(formData.get('offensiveIdentity')),
		defensiveIdentity: cleanValue(formData.get('defensiveIdentity')),
		priorityFocus: cleanValue(formData.get('priorityFocus')),
		knownTendencies: cleanValue(formData.get('knownTendencies')),
		redZoneFocus: cleanValue(formData.get('redZoneFocus')),
		twoMinuteFocus: cleanValue(formData.get('twoMinuteFocus')),
		personnelNotes: cleanValue(formData.get('personnelNotes')),
		additionalNotes: cleanValue(formData.get('additionalNotes')),
	}
}

export function validateGamePlanRequest(request: GamePlanRequest) {
	const errors: Partial<Record<keyof GamePlanRequest, string>> = {}

	for (const field of requiredFields) {
		if (!request[field]) {
			errors[field] = 'This field is required.'
		}
	}

	return errors
}

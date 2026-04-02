import type { PlayLabRequest } from '$lib/types/play'

const requiredFields: Array<keyof PlayLabRequest> = [
	'playbookName',
	'conceptName',
	'unitPhase',
	'category',
	'formationFamily',
	'personnelLabel',
	'situationLabel',
	'objective',
	'protectionOrFront',
	'installNotes',
]

function cleanValue(value: FormDataEntryValue | null) {
	return typeof value === 'string' ? value.trim() : ''
}

export function readPlayLabRequest(formData: FormData): PlayLabRequest {
	return {
		playbookName: cleanValue(formData.get('playbookName')),
		conceptName: cleanValue(formData.get('conceptName')),
		unitPhase: (cleanValue(formData.get('unitPhase')) || 'offense') as PlayLabRequest['unitPhase'],
		category: (cleanValue(formData.get('category')) || 'pass') as PlayLabRequest['category'],
		formationFamily: (cleanValue(formData.get('formationFamily')) ||
			'gun') as PlayLabRequest['formationFamily'],
		personnelLabel: cleanValue(formData.get('personnelLabel')),
		situationLabel: cleanValue(formData.get('situationLabel')),
		objective: cleanValue(formData.get('objective')),
		motionOrShift: cleanValue(formData.get('motionOrShift')),
		protectionOrFront: cleanValue(formData.get('protectionOrFront')),
		sourcePlayReference: cleanValue(formData.get('sourcePlayReference')),
		installNotes: cleanValue(formData.get('installNotes')),
	}
}

export function validatePlayLabRequest(request: PlayLabRequest) {
	const errors: Partial<Record<keyof PlayLabRequest, string>> = {}

	for (const field of requiredFields) {
		if (!request[field]) {
			errors[field] = 'This field is required.'
		}
	}

	return errors
}

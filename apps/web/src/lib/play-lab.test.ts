import { describe, expect, test } from 'bun:test'
import { defaultPlayLabRequest } from '$lib/types/play'
import { readPlayLabRequest, validatePlayLabRequest } from './play-lab'

describe('play lab helpers', () => {
	test('reads and trims play lab fields', () => {
		const formData = new FormData()
		formData.set('playbookName', ' 2026 Base Install ')
		formData.set('conceptName', ' Trips Flood ')
		formData.set('unitPhase', 'offense')
		formData.set('category', 'pass')
		formData.set('formationFamily', 'gun')
		formData.set('personnelLabel', ' 11 ')
		formData.set('situationLabel', ' 2nd-and-6 ')
		formData.set('objective', ' Stress the sideline ')
		formData.set('motionOrShift', ' Jet motion ')
		formData.set('protectionOrFront', ' Half-slide ')
		formData.set('sourcePlayReference', ' Flood family ')
		formData.set('installNotes', ' Keep it clean ')

		const request = readPlayLabRequest(formData)

		expect(request.playbookName).toBe('2026 Base Install')
		expect(request.objective).toBe('Stress the sideline')
	})

	test('requires the core concept fields', () => {
		const errors = validatePlayLabRequest({
			...defaultPlayLabRequest,
			conceptName: '',
			objective: '',
		})

		expect(errors.conceptName).toBeDefined()
		expect(errors.objective).toBeDefined()
	})
})

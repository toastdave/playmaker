import { describe, expect, test } from 'bun:test'
import { readGamePlanRequest, validateGamePlanRequest } from '$lib/game-plans'
import { defaultGamePlanRequest } from '$lib/types/game-plan'

describe('game plan helpers', () => {
	test('reads and trims form fields', () => {
		const formData = new FormData()
		formData.set('ownTeamLabel', ' North Shore Sharks ')
		formData.set('opponentTeamLabel', ' Ridgeview Ravens ')
		formData.set('weekLabel', ' Week 4 ')
		formData.set('offensiveIdentity', ' Spread balance ')
		formData.set('defensiveIdentity', ' Odd front ')
		formData.set('priorityFocus', ' Stay ahead ')
		formData.set('knownTendencies', ' Spins safeties late ')
		formData.set('redZoneFocus', ' Condensed menu ')
		formData.set('twoMinuteFocus', ' Sideline access ')
		formData.set('personnelNotes', ' LT limited ')
		formData.set('additionalNotes', ' Staff reminder ')

		const request = readGamePlanRequest(formData)

		expect(request.ownTeamLabel).toBe('North Shore Sharks')
		expect(request.additionalNotes).toBe('Staff reminder')
	})

	test('requires the core football planning fields', () => {
		const errors = validateGamePlanRequest({
			...defaultGamePlanRequest,
			priorityFocus: '',
			weekLabel: '',
		})

		expect(errors.weekLabel).toBeDefined()
		expect(errors.priorityFocus).toBeDefined()
	})
})

import { describe, expect, test } from 'bun:test'
import { defaultPlayLabRequest } from '$lib/types/play'
import { buildPlayDiagramSpec } from './play-diagrams'

describe('play diagram builder', () => {
	test('returns a deterministic diagram shell with offense nodes and paths', () => {
		const spec = buildPlayDiagramSpec(defaultPlayLabRequest, defaultPlayLabRequest.conceptName)

		expect(spec.offenseNodes.length).toBeGreaterThan(0)
		expect(spec.paths.length).toBeGreaterThan(0)
		expect(spec.notes[0]).toContain('11 personnel')
	})

	test('adds a motion path when the request includes one', () => {
		const spec = buildPlayDiagramSpec(
			{
				...defaultPlayLabRequest,
				motionOrShift: 'Fast jet motion across the formation',
			},
			defaultPlayLabRequest.conceptName
		)

		expect(spec.paths.some((path) => path.variant === 'motion')).toBeTrue()
	})
})

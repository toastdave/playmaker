import { describe, expect, test } from 'bun:test'
import { siteConfig } from './site'

describe('siteConfig', () => {
	test('describes the football-first product posture', () => {
		expect(siteConfig.name).toBe('Playmaker')
		expect(siteConfig.description).toContain('football-first')
	})
})

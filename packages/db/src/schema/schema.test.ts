import { describe, expect, test } from 'bun:test'
import { analysisJobStatusEnum, sportFormatEnum } from './index'

describe('schema enums', () => {
	test('keeps football-first and job lifecycle values stable', () => {
		expect(sportFormatEnum.enumValues).toEqual(['11_man'])
		expect(analysisJobStatusEnum.enumValues).toEqual([
			'queued',
			'running',
			'succeeded',
			'failed',
			'cancelled',
		])
	})
})

import { drizzle } from 'drizzle-orm/postgres-js'
import { createDbClient } from './client'
import {
	externalSources,
	organizationMembers,
	organizations,
	playbooks,
	seasons,
	sports,
	teams,
	user,
} from './schema/index'

const client = createDbClient()
const db = drizzle(client)

try {
	await db
		.insert(sports)
		.values({
			id: 'football_11',
			code: 'football',
			name: '11-man American Football',
			format: '11_man',
		})
		.onConflictDoNothing()

	await db
		.insert(user)
		.values({
			id: 'seed-coach-001',
			name: 'Coach Riley Morgan',
			email: 'coach@example.com',
			emailVerified: true,
		})
		.onConflictDoNothing()

	await db
		.insert(organizations)
		.values({
			id: '11111111-1111-4111-8111-111111111111',
			name: 'North Shore Football Lab',
			slug: 'north-shore-football-lab',
			sportId: 'football_11',
		})
		.onConflictDoNothing()

	await db
		.insert(organizationMembers)
		.values({
			organizationId: '11111111-1111-4111-8111-111111111111',
			role: 'owner',
			userId: 'seed-coach-001',
		})
		.onConflictDoNothing()

	await db
		.insert(seasons)
		.values({
			id: '2026-football',
			label: '2026 Season',
			sportId: 'football_11',
			year: 2026,
		})
		.onConflictDoNothing()

	await db
		.insert(teams)
		.values([
			{
				id: '22222222-2222-4222-8222-222222222222',
				organizationId: '11111111-1111-4111-8111-111111111111',
				seasonId: '2026-football',
				slug: 'north-shore-sharks',
				name: 'North Shore Sharks',
				sportId: 'football_11',
				teamType: 'club',
			},
			{
				id: '33333333-3333-4333-8333-333333333333',
				organizationId: '11111111-1111-4111-8111-111111111111',
				seasonId: '2026-football',
				slug: 'ridgeview-ravens',
				name: 'Ridgeview Ravens',
				sportId: 'football_11',
				teamType: 'opponent',
			},
		])
		.onConflictDoNothing()

	await db
		.insert(playbooks)
		.values({
			id: '44444444-4444-4444-8444-444444444444',
			name: '2026 Base Install',
			organizationId: '11111111-1111-4111-8111-111111111111',
			sportId: 'football_11',
			description: 'Seed install for early generation and diagram experiments.',
		})
		.onConflictDoNothing()

	await db
		.insert(externalSources)
		.values([
			{ id: 'hudl-manual', name: 'hudl_manual', kind: 'video_library' },
			{ id: 'public-football', name: 'public_football', kind: 'public_web' },
		])
		.onConflictDoNothing()

	console.log('Seeded playmaker foundation data')
} finally {
	await client.end({ timeout: 1 })
}

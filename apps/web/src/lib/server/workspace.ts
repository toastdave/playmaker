import type { GamePlanWorkspaceData } from '$lib/types/game-plan'
import { organizations, playbooks, plays, scoutingReports, teams } from '@playmaker/db/schema'
import { asc, count } from 'drizzle-orm'
import { getAiRuntimeConfig } from './ai/config'
import { db } from './db'

const fallbackWorkspace: GamePlanWorkspaceData = {
	organizationId: null,
	organizationName: 'North Shore Football Lab',
	teamOptions: [{ label: 'North Shore Sharks', value: 'North Shore Sharks' }],
	opponentOptions: [{ label: 'Ridgeview Ravens', value: 'Ridgeview Ravens' }],
	stats: [
		{
			label: 'Playbooks',
			value: '1',
			help: 'Seed install ready for generated concepts and diagrams.',
		},
		{
			label: 'Reports',
			value: '0',
			help: 'Scouting persistence is scaffolded but not populated yet.',
		},
		{
			label: 'Play records',
			value: '0',
			help: 'Next phase turns generated concepts into saved play versions.',
		},
	],
	playbookNames: ['2026 Base Install'],
	aiSummary: {
		executionMode: 'local',
		preferredRoute: 'ollama-local',
		processingMode: 'inline',
	},
}

export async function getWorkspaceData(): Promise<GamePlanWorkspaceData> {
	const runtime = getAiRuntimeConfig()

	if (!process.env.DATABASE_URL) {
		return {
			...fallbackWorkspace,
			aiSummary: {
				executionMode: runtime.executionMode,
				preferredRoute: runtime.localRouteEnabled ? 'ollama-local' : 'gateway-gemini',
				processingMode: runtime.generationProcessingMode,
			},
		}
	}

	try {
		const [organization] = await db
			.select({ id: organizations.id, name: organizations.name })
			.from(organizations)
			.orderBy(asc(organizations.createdAt))
			.limit(1)

		const teamRows = await db
			.select({ name: teams.name, teamType: teams.teamType })
			.from(teams)
			.orderBy(asc(teams.name))

		const [playbookCountRow] = await db.select({ value: count() }).from(playbooks)
		const [reportCountRow] = await db.select({ value: count() }).from(scoutingReports)
		const [playCountRow] = await db.select({ value: count() }).from(plays)
		const playbookRows = await db
			.select({ name: playbooks.name })
			.from(playbooks)
			.orderBy(asc(playbooks.name))

		const ownTeams = teamRows.filter((team) => team.teamType === 'club')
		const opponents = teamRows.filter((team) => team.teamType !== 'club')

		return {
			organizationId: organization?.id ?? null,
			organizationName: organization?.name ?? fallbackWorkspace.organizationName,
			teamOptions:
				ownTeams.length > 0
					? ownTeams.map((team) => ({ label: team.name, value: team.name }))
					: fallbackWorkspace.teamOptions,
			opponentOptions:
				opponents.length > 0
					? opponents.map((team) => ({ label: team.name, value: team.name }))
					: fallbackWorkspace.opponentOptions,
			stats: [
				{
					label: 'Playbooks',
					value: String(playbookCountRow?.value ?? 0),
					help: 'Saved install containers available for generated concepts and diagrams.',
				},
				{
					label: 'Reports',
					value: String(reportCountRow?.value ?? 0),
					help: 'Structured scouting report rows ready for public-data and future film enrichment.',
				},
				{
					label: 'Play records',
					value: String(playCountRow?.value ?? 0),
					help: 'Persistent play and version rows available for the next play lab slice.',
				},
			],
			playbookNames: playbookRows.map((playbook) => playbook.name),
			aiSummary: {
				executionMode: runtime.executionMode,
				preferredRoute: runtime.localRouteEnabled ? 'ollama-local' : 'gateway-gemini',
				processingMode: runtime.generationProcessingMode,
			},
		}
	} catch {
		return {
			...fallbackWorkspace,
			aiSummary: {
				executionMode: runtime.executionMode,
				preferredRoute: runtime.localRouteEnabled ? 'ollama-local' : 'gateway-gemini',
				processingMode: runtime.generationProcessingMode,
			},
		}
	}
}

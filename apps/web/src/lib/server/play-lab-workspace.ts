import type { PlayLabWorkspaceData } from '$lib/types/play'
import { playbooks, plays } from '@playmaker/db/schema'
import { count, desc } from 'drizzle-orm'
import { getAiRuntimeConfig } from './ai/config'
import { db } from './db'
import { getWorkspaceData } from './workspace'

export async function getPlayLabWorkspaceData(): Promise<PlayLabWorkspaceData> {
	const runtime = getAiRuntimeConfig()
	const baseWorkspace = await getWorkspaceData()

	if (!process.env.DATABASE_URL) {
		return {
			organizationId: baseWorkspace.organizationId,
			organizationName: baseWorkspace.organizationName,
			playbookNames: baseWorkspace.playbookNames,
			aiSummary: baseWorkspace.aiSummary,
			stats: [
				{
					label: 'Playbooks',
					value: String(baseWorkspace.playbookNames.length),
					help: 'Generated concepts save into named install containers.',
				},
				{
					label: 'Concepts',
					value: '0',
					help: 'Start generating concepts to build remixable history.',
				},
				{
					label: 'Runtime',
					value: runtime.localRouteEnabled ? 'local' : 'hosted',
					help: 'The play lab uses the same shared provider boundary as the game plan studio.',
				},
			],
		}
	}

	try {
		const [playCountRow] = await db.select({ value: count() }).from(plays)
		const playbookRows = await db
			.select({ name: playbooks.name })
			.from(playbooks)
			.orderBy(desc(playbooks.updatedAt))

		return {
			organizationId: baseWorkspace.organizationId,
			organizationName: baseWorkspace.organizationName,
			playbookNames:
				playbookRows.length > 0
					? playbookRows.map((playbook) => playbook.name)
					: baseWorkspace.playbookNames,
			aiSummary: baseWorkspace.aiSummary,
			stats: [
				{
					label: 'Playbooks',
					value: String(playbookRows.length),
					help: 'Named install containers available for generated concepts and future diagram attachments.',
				},
				{
					label: 'Concepts',
					value: String(playCountRow?.value ?? 0),
					help: 'Persistent play rows created from saved play lab concepts.',
				},
				{
					label: 'Runtime',
					value: runtime.localRouteEnabled ? 'local' : 'hosted',
					help: 'Shared provider routing stays aligned with the rest of the coaching workspace.',
				},
			],
		}
	} catch {
		return {
			organizationId: baseWorkspace.organizationId,
			organizationName: baseWorkspace.organizationName,
			playbookNames: baseWorkspace.playbookNames,
			aiSummary: baseWorkspace.aiSummary,
			stats: [
				{
					label: 'Playbooks',
					value: String(baseWorkspace.playbookNames.length),
					help: 'Generated concepts save into named install containers.',
				},
				{
					label: 'Concepts',
					value: '0',
					help: 'Start generating concepts to build remixable history.',
				},
				{
					label: 'Runtime',
					value: runtime.localRouteEnabled ? 'local' : 'hosted',
					help: 'The play lab uses the same shared provider boundary as the game plan studio.',
				},
			],
		}
	}
}

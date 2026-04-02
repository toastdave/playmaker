import { buildPlayDiagramSpec } from '$lib/play-diagrams'
import type {
	PlayAssignment,
	PlayConceptHistoryItem,
	PlayConceptResult,
	PlayLabRequest,
} from '$lib/types/play'
import {
	analysisJobs,
	generatedArtifacts,
	playVersions,
	playbooks,
	plays,
} from '@playmaker/db/schema'
import { and, desc, eq } from 'drizzle-orm'
import { executeAi } from './ai'
import { getGenerationProcessingMode } from './ai/config'
import { db } from './db'

type PersistedPlayConcept = {
	artifactId: string | null
	jobId: string | null
	playId: string | null
	playVersionId: string | null
}

type GeneratePlayConceptInput = {
	organizationId: string | null
	request: PlayLabRequest
	userId: string | null
}

type StoredPlayConceptRow = {
	artifactId: string
	createdAt: Date
	jobId: string
	model: string
	payload: unknown
	providerRoute: 'gateway_gemini' | 'ollama_local'
	request: unknown
	title: string
}

function buildPrompt(request: PlayLabRequest) {
	return [
		`Playbook: ${request.playbookName}`,
		`Concept brief: ${request.conceptName}`,
		`Unit phase: ${request.unitPhase}`,
		`Category: ${request.category}`,
		`Formation family: ${request.formationFamily}`,
		`Personnel: ${request.personnelLabel}`,
		`Situation: ${request.situationLabel}`,
		`Objective: ${request.objective}`,
		`Motion or shift: ${request.motionOrShift || 'none'}`,
		`Protection or front: ${request.protectionOrFront}`,
		`Source play reference: ${request.sourcePlayReference || 'none'}`,
		`Install notes: ${request.installNotes}`,
		'Return only valid JSON with this exact shape:',
		JSON.stringify(
			{
				title: 'string',
				summary: 'string',
				coachingPoints: ['string'],
				whyItWorks: ['string'],
				tags: ['string'],
				assignments: [{ player: 'string', responsibility: 'string' }],
			},
			null,
			2
		),
		'Keep the concept concrete, coach-readable, and tied to football reasoning. Do not include markdown fences.',
	]
		.filter(Boolean)
		.join('\n\n')
}

function buildFallbackAssignments(request: PlayLabRequest): PlayAssignment[] {
	if (request.unitPhase === 'defense') {
		return [
			{
				player: 'Boundary edge',
				responsibility: 'Set the pressure entry and force the ball back inside.',
			},
			{
				player: 'MIKE',
				responsibility: 'Own the interior fit or hook drop based on the call picture.',
			},
			{
				player: 'Post safety',
				responsibility: 'Stay over the shot and erase the vertical answer.',
			},
		]
	}

	return [
		{
			player: 'QB',
			responsibility: 'Confirm the shell quickly and work the concept from leverage to outlet.',
		},
		{
			player: 'X',
			responsibility: 'Lift the corner and hold the weak-side safety with a vertical threat.',
		},
		{
			player: 'H/F',
			responsibility: 'Use motion or alignment stress to create the first clean conflict.',
		},
		{
			player: 'RB',
			responsibility: 'Scan protection first, then become the fast answer if the structure widens.',
		},
	]
}

function buildFallbackPlayConcept(request: PlayLabRequest): PlayConceptResult {
	const title = request.conceptName
	const diagramSpec = buildPlayDiagramSpec(request, title)

	return {
		title,
		summary: `${title} is built for ${request.situationLabel.toLowerCase()} so the offense can ${request.objective.toLowerCase()} without leaving the install menu bloated.`,
		coachingPoints: [
			`Open from ${request.formationFamily.replace('_', ' ')} to force the defense to declare structure before the snap.`,
			`Carry ${request.protectionOrFront.toLowerCase()} so the concept stays usable when the look changes late.`,
			request.motionOrShift
				? `Use ${request.motionOrShift.toLowerCase()} to widen the conflict defender and simplify the read.`
				: 'Keep the presentation clean so the QB and skill players can play fast.',
		],
		whyItWorks: [
			`The concept attacks ${request.objective.toLowerCase()} instead of relying on generic spacing.`,
			`It stays tied to ${request.personnelLabel} personnel, which keeps the staff inside a realistic install lane.`,
			request.sourcePlayReference
				? `It remixes ${request.sourcePlayReference} without losing the original family identity.`
				: 'It can stand alone as a clean addition to the current call sheet.',
		],
		tags: [
			request.category.replace('_', ' '),
			request.formationFamily.replace('_', ' '),
			request.situationLabel,
		],
		assignments: buildFallbackAssignments(request),
		structuredData: {
			unitPhase: request.unitPhase,
			category: request.category,
			formationFamily: request.formationFamily,
			personnelLabel: request.personnelLabel,
			situationLabel: request.situationLabel,
			objective: request.objective,
			motionOrShift: request.motionOrShift,
			protectionOrFront: request.protectionOrFront,
			sourcePlayReference: request.sourcePlayReference,
			installNotes: request.installNotes,
		},
		diagramSpec,
		provider: {
			mode: 'fallback',
			model: 'deterministic-template',
			route: 'fallback',
		},
		rawText: null,
	}
}

function isStringArray(value: unknown): value is string[] {
	return (
		Array.isArray(value) &&
		value.every((entry) => typeof entry === 'string' && entry.trim().length > 0)
	)
}

function normalizeAssignments(value: unknown) {
	if (!Array.isArray(value)) {
		return null
	}

	const assignments = value
		.map((entry) => {
			if (!entry || typeof entry !== 'object') {
				return null
			}

			const player =
				'player' in entry && typeof entry.player === 'string' ? entry.player.trim() : ''
			const responsibility =
				'responsibility' in entry && typeof entry.responsibility === 'string'
					? entry.responsibility.trim()
					: ''

			return player && responsibility ? { player, responsibility } : null
		})
		.filter((entry): entry is PlayAssignment => Boolean(entry))

	return assignments.length > 0 ? assignments : null
}

function extractJsonBlock(text: string) {
	const fencedMatch = text.match(/```json\s*([\s\S]*?)```/i)

	if (fencedMatch?.[1]) {
		return fencedMatch[1].trim()
	}

	const firstBrace = text.indexOf('{')
	const lastBrace = text.lastIndexOf('}')

	if (firstBrace >= 0 && lastBrace > firstBrace) {
		return text.slice(firstBrace, lastBrace + 1)
	}

	return text
}

function parsePlayConcept(
	text: string,
	model: string,
	route: string,
	request: PlayLabRequest
): PlayConceptResult | null {
	try {
		const payload = JSON.parse(extractJsonBlock(text)) as Record<string, unknown>
		const assignments = normalizeAssignments(payload.assignments)

		if (
			typeof payload.title !== 'string' ||
			typeof payload.summary !== 'string' ||
			!isStringArray(payload.coachingPoints) ||
			!isStringArray(payload.whyItWorks) ||
			!isStringArray(payload.tags) ||
			!assignments
		) {
			return null
		}

		return {
			title: payload.title,
			summary: payload.summary,
			coachingPoints: payload.coachingPoints,
			whyItWorks: payload.whyItWorks,
			tags: payload.tags,
			assignments,
			structuredData: {
				unitPhase: request.unitPhase,
				category: request.category,
				formationFamily: request.formationFamily,
				personnelLabel: request.personnelLabel,
				situationLabel: request.situationLabel,
				objective: request.objective,
				motionOrShift: request.motionOrShift,
				protectionOrFront: request.protectionOrFront,
				sourcePlayReference: request.sourcePlayReference,
				installNotes: request.installNotes,
			},
			diagramSpec: buildPlayDiagramSpec(request, payload.title),
			provider: {
				mode: 'ai',
				model,
				route,
			},
			rawText: text,
		}
	} catch {
		return null
	}
}

function slugify(value: string) {
	return value
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 160)
}

async function getOrCreatePlaybook(organizationId: string, playbookName: string) {
	const normalizedName = playbookName.trim() || 'Generated Concepts'

	const [existing] = await db
		.select({ id: playbooks.id })
		.from(playbooks)
		.where(and(eq(playbooks.organizationId, organizationId), eq(playbooks.name, normalizedName)))
		.limit(1)

	if (existing) {
		return existing.id
	}

	const [created] = await db
		.insert(playbooks)
		.values({
			organizationId,
			sportId: 'football_11',
			name: normalizedName,
			description: 'Generated concepts from the play lab.',
		})
		.returning({ id: playbooks.id })

	return created.id
}

async function persistGeneratedPlayConcept(
	input: GeneratePlayConceptInput,
	result: PlayConceptResult
): Promise<PersistedPlayConcept> {
	if (!input.organizationId || !process.env.DATABASE_URL) {
		return { artifactId: null, jobId: null, playId: null, playVersionId: null }
	}

	try {
		const playbookId = await getOrCreatePlaybook(input.organizationId, input.request.playbookName)
		const [play] = await db
			.insert(plays)
			.values({
				playbookId,
				name: result.title,
				slug: `${slugify(result.title)}-${crypto.randomUUID().slice(0, 8)}`,
				unitPhase: result.structuredData.unitPhase,
				category: result.structuredData.category,
				formationFamily: result.structuredData.formationFamily,
				personnelLabel: result.structuredData.personnelLabel,
				summary: result.summary,
				tagsJsonb: result.tags,
			})
			.returning({ id: plays.id })

		const [playVersion] = await db
			.insert(playVersions)
			.values({
				playId: play.id,
				versionNumber: 1,
				structuredData: result.structuredData,
				diagramSpec: result.diagramSpec,
				promptSnapshot: {
					request: input.request,
					provider: result.provider,
				},
				notes: input.request.installNotes,
			})
			.returning({ id: playVersions.id })

		const [job] = await db
			.insert(analysisJobs)
			.values({
				organizationId: input.organizationId,
				createdByUserId: input.userId,
				jobType: 'play_generation',
				status: 'succeeded',
				providerRoute:
					result.provider.route === 'gateway-gemini' ? 'gateway_gemini' : 'ollama_local',
				model: result.provider.model,
				inputJsonb: input.request,
				outputJsonb: result,
				requestMetadata: {
					processingMode: getGenerationProcessingMode(),
					playId: play.id,
					playVersionId: playVersion.id,
				},
				responseMetadata: {
					providerMode: result.provider.mode,
				},
				startedAt: new Date(),
				completedAt: new Date(),
			})
			.returning({ id: analysisJobs.id })

		const [artifact] = await db
			.insert(generatedArtifacts)
			.values({
				jobId: job.id,
				artifactType: 'play_concept',
				title: result.title,
				payloadJsonb: {
					...result,
					persistedRefs: {
						playId: play.id,
						playVersionId: playVersion.id,
					},
				},
			})
			.returning({ id: generatedArtifacts.id })

		return {
			artifactId: artifact.id,
			jobId: job.id,
			playId: play.id,
			playVersionId: playVersion.id,
		}
	} catch {
		return { artifactId: null, jobId: null, playId: null, playVersionId: null }
	}
}

function normalizePlayLabRequest(value: unknown): PlayLabRequest | null {
	if (!value || typeof value !== 'object') {
		return null
	}

	const record = value as Record<string, unknown>
	const request = {
		playbookName: typeof record.playbookName === 'string' ? record.playbookName : '',
		conceptName: typeof record.conceptName === 'string' ? record.conceptName : '',
		unitPhase: typeof record.unitPhase === 'string' ? record.unitPhase : 'offense',
		category: typeof record.category === 'string' ? record.category : 'pass',
		formationFamily: typeof record.formationFamily === 'string' ? record.formationFamily : 'gun',
		personnelLabel: typeof record.personnelLabel === 'string' ? record.personnelLabel : '',
		situationLabel: typeof record.situationLabel === 'string' ? record.situationLabel : '',
		objective: typeof record.objective === 'string' ? record.objective : '',
		motionOrShift: typeof record.motionOrShift === 'string' ? record.motionOrShift : '',
		protectionOrFront: typeof record.protectionOrFront === 'string' ? record.protectionOrFront : '',
		sourcePlayReference:
			typeof record.sourcePlayReference === 'string' ? record.sourcePlayReference : '',
		installNotes: typeof record.installNotes === 'string' ? record.installNotes : '',
	} as PlayLabRequest

	return request.playbookName && request.conceptName && request.personnelLabel ? request : null
}

function normalizeStoredPlayConceptResult(
	value: unknown,
	model: string,
	route: string,
	fallbackRequest: PlayLabRequest
): PlayConceptResult | null {
	if (!value || typeof value !== 'object') {
		return null
	}

	const record = value as Record<string, unknown>
	const assignments = normalizeAssignments(record.assignments)
	const tags = isStringArray(record.tags) ? record.tags : null
	const coachingPoints = isStringArray(record.coachingPoints) ? record.coachingPoints : null
	const whyItWorks = isStringArray(record.whyItWorks) ? record.whyItWorks : null
	const provider =
		record.provider && typeof record.provider === 'object'
			? (record.provider as Record<string, unknown>)
			: null
	const structuredData = normalizePlayLabRequest(record.structuredData)

	if (
		typeof record.title !== 'string' ||
		typeof record.summary !== 'string' ||
		!coachingPoints ||
		!whyItWorks ||
		!tags ||
		!assignments
	) {
		return null
	}

	const request = structuredData ?? fallbackRequest

	return {
		title: record.title,
		summary: record.summary,
		coachingPoints,
		whyItWorks,
		tags,
		assignments,
		structuredData: request,
		diagramSpec: buildPlayDiagramSpec(request, record.title),
		provider: {
			mode: provider?.mode === 'ai' ? 'ai' : 'fallback',
			model: typeof provider?.model === 'string' ? provider.model : model,
			route: typeof provider?.route === 'string' ? provider.route : route,
		},
		rawText: typeof record.rawText === 'string' ? record.rawText : null,
	}
}

function formatProviderLabel(result: PlayConceptResult) {
	return `${result.provider.mode} / ${result.provider.route}`
}

function formatCreatedAtLabel(date: Date) {
	return new Intl.DateTimeFormat('en-US', {
		dateStyle: 'medium',
		timeStyle: 'short',
	}).format(date)
}

function toHistoryItem(row: StoredPlayConceptRow): PlayConceptHistoryItem | null {
	const request = normalizePlayLabRequest(row.request)

	if (!request) {
		return null
	}

	const result = normalizeStoredPlayConceptResult(
		row.payload,
		row.model,
		row.providerRoute,
		request
	)

	if (!result) {
		return null
	}

	const payloadRecord =
		row.payload && typeof row.payload === 'object' ? (row.payload as Record<string, unknown>) : null
	const persistedRefs =
		payloadRecord?.persistedRefs && typeof payloadRecord.persistedRefs === 'object'
			? (payloadRecord.persistedRefs as Record<string, unknown>)
			: null

	return {
		artifactId: row.artifactId,
		jobId: row.jobId,
		playId: typeof persistedRefs?.playId === 'string' ? persistedRefs.playId : null,
		playVersionId:
			typeof persistedRefs?.playVersionId === 'string' ? persistedRefs.playVersionId : null,
		title: row.title,
		summary: result.summary,
		createdAt: row.createdAt.toISOString(),
		createdAtLabel: formatCreatedAtLabel(row.createdAt),
		providerLabel: formatProviderLabel(result),
		request,
		result,
	}
}

export async function generatePlayConcept(input: GeneratePlayConceptInput) {
	const fallback = buildFallbackPlayConcept(input.request)

	try {
		const execution = await executeAi({
			jobId: crypto.randomUUID(),
			userId: input.userId ?? 'anonymous',
			system:
				'You are a senior football play designer. Return compact, explainable football concept outputs as valid JSON only.',
			prompt: buildPrompt(input.request),
			metadata: {
				workflow: 'play-generation',
			},
		})

		const parsed = execution.text
			? parsePlayConcept(execution.text, execution.model, execution.providerRoute, input.request)
			: null

		const result = parsed ?? {
			...fallback,
			provider: {
				mode: 'fallback' as const,
				model: execution.model,
				route: execution.providerRoute,
			},
			rawText: execution.text,
		}

		const persisted = await persistGeneratedPlayConcept(input, result)

		return { persisted, result }
	} catch {
		const persisted = await persistGeneratedPlayConcept(input, fallback)

		return { persisted, result: fallback }
	}
}

export async function listRecentPlayConcepts(
	organizationId: string | null,
	limit = 8
): Promise<PlayConceptHistoryItem[]> {
	if (!organizationId || !process.env.DATABASE_URL) {
		return []
	}

	try {
		const rows = await db
			.select({
				artifactId: generatedArtifacts.id,
				createdAt: generatedArtifacts.createdAt,
				jobId: analysisJobs.id,
				model: analysisJobs.model,
				payload: generatedArtifacts.payloadJsonb,
				providerRoute: analysisJobs.providerRoute,
				request: analysisJobs.inputJsonb,
				title: generatedArtifacts.title,
			})
			.from(generatedArtifacts)
			.innerJoin(analysisJobs, eq(generatedArtifacts.jobId, analysisJobs.id))
			.where(
				and(
					eq(generatedArtifacts.artifactType, 'play_concept'),
					eq(analysisJobs.organizationId, organizationId)
				)
			)
			.orderBy(desc(generatedArtifacts.createdAt))
			.limit(limit)

		return rows
			.map((row) => toHistoryItem(row as StoredPlayConceptRow))
			.filter((entry): entry is PlayConceptHistoryItem => Boolean(entry))
	} catch {
		return []
	}
}

export async function getPlayConceptByArtifactId(
	organizationId: string | null,
	artifactId: string | null
): Promise<PlayConceptHistoryItem | null> {
	if (!organizationId || !artifactId || !process.env.DATABASE_URL) {
		return null
	}

	try {
		const [row] = await db
			.select({
				artifactId: generatedArtifacts.id,
				createdAt: generatedArtifacts.createdAt,
				jobId: analysisJobs.id,
				model: analysisJobs.model,
				payload: generatedArtifacts.payloadJsonb,
				providerRoute: analysisJobs.providerRoute,
				request: analysisJobs.inputJsonb,
				title: generatedArtifacts.title,
			})
			.from(generatedArtifacts)
			.innerJoin(analysisJobs, eq(generatedArtifacts.jobId, analysisJobs.id))
			.where(
				and(
					eq(generatedArtifacts.id, artifactId),
					eq(generatedArtifacts.artifactType, 'play_concept'),
					eq(analysisJobs.organizationId, organizationId)
				)
			)
			.limit(1)

		return row ? toHistoryItem(row as StoredPlayConceptRow) : null
	} catch {
		return null
	}
}

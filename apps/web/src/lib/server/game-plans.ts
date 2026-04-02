import type { GamePlanRequest, GamePlanResult } from '$lib/types/game-plan'
import { analysisJobs, generatedArtifacts } from '@playmaker/db/schema'
import { executeAi } from './ai'
import { getGenerationProcessingMode } from './ai/config'
import { db } from './db'

type GenerateGamePlanInput = {
	organizationId: string | null
	request: GamePlanRequest
	userId: string | null
}

type PersistedGamePlan = {
	artifactId: string | null
	jobId: string | null
}

function buildPrompt(request: GamePlanRequest) {
	return [
		`Own team: ${request.ownTeamLabel}`,
		`Opponent: ${request.opponentTeamLabel}`,
		`Planning window: ${request.weekLabel}`,
		`Offensive identity: ${request.offensiveIdentity}`,
		`Defensive identity: ${request.defensiveIdentity}`,
		`Priority focus: ${request.priorityFocus}`,
		`Known opponent tendencies: ${request.knownTendencies}`,
		`Red zone focus: ${request.redZoneFocus}`,
		`Two-minute focus: ${request.twoMinuteFocus}`,
		`Personnel notes: ${request.personnelNotes}`,
		request.additionalNotes ? `Additional notes: ${request.additionalNotes}` : null,
		'Return only valid JSON with this exact shape:',
		JSON.stringify(
			{
				title: 'string',
				summary: 'string',
				offensiveObjectives: ['string'],
				defensiveObjectives: ['string'],
				openingScript: ['string'],
				situationalCalls: [{ situation: 'string', plan: 'string' }],
				practicePriorities: ['string'],
				alerts: ['string'],
				explanation: ['string'],
			},
			null,
			2
		),
		'Keep every list concise, concrete, and football-specific. Do not include markdown fences.',
	]
		.filter(Boolean)
		.join('\n\n')
}

function buildFallbackGamePlan(request: GamePlanRequest): GamePlanResult {
	const opponentShort = request.opponentTeamLabel
	const ownShort = request.ownTeamLabel

	return {
		title: `${request.weekLabel} plan vs ${opponentShort}`,
		summary: `${ownShort} should lean into ${request.priorityFocus.toLowerCase()} while stressing ${opponentShort} with formation clarity, tempo variation, and clean situational answers.`,
		offensiveObjectives: [
			`Use ${request.offensiveIdentity.toLowerCase()} to force ${opponentShort} to declare coverage earlier than it wants.`,
			`Attack the tendency that ${request.knownTendencies.toLowerCase()}.`,
			`Protect the offense by honoring this personnel note: ${request.personnelNotes}.`,
		],
		defensiveObjectives: [
			`Let ${request.defensiveIdentity.toLowerCase()} shape the menu, but stay disciplined enough to avoid busts against tempo.`,
			`Build one clear pressure answer for the opponent's best third-down pattern and one safe change-up behind it.`,
			'Win first down so the game stays inside the plan instead of becoming a scramble series.',
		],
		openingScript: [
			'Start with motion and formation variation to force communication and reveal leverage.',
			'Carry one easy completion or efficiency run in every early sequence so the offense never starts behind schedule.',
			'Tag one vertical stressor off a reliable base look once the secondary starts over-rotating.',
		],
		situationalCalls: [
			{
				situation: 'Red zone',
				plan: request.redZoneFocus,
			},
			{
				situation: 'Two minute',
				plan: request.twoMinuteFocus,
			},
			{
				situation: 'Third down',
				plan: 'Package one pressure answer, one coverage-beater, and one protection-safe call so the QB gets fast answers without menu overload.',
			},
		],
		practicePriorities: [
			'Walk the staff through the opening script and the built-in counter after the first over-adjustment.',
			'Rep the red-zone and third-down communication rules at tempo, not only on the board.',
			'Install one compact alert package the team can carry confidently into Friday.',
		],
		alerts: [
			'Do not overload the call sheet if the line or protection plan needs a lighter menu this week.',
			'If the opponent changes its pressure picture early, move to the stable answers before expanding the script.',
			request.additionalNotes
				? `Staff note to keep visible: ${request.additionalNotes}`
				: 'Keep the sideline language tight so adjustments stay usable under stress.',
		],
		explanation: [
			'This fallback plan centers the user-provided opponent tendencies instead of pretending to have hidden data.',
			'It preserves the requested red-zone, two-minute, and personnel constraints so the output remains editable and practical.',
			'When AI routing is available, the same structured contract can be enriched without changing the workspace UI.',
		],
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

function normalizeSituationalCalls(value: unknown) {
	if (!Array.isArray(value)) {
		return null
	}

	const calls = value
		.map((entry) => {
			if (!entry || typeof entry !== 'object') {
				return null
			}

			const situation =
				'situation' in entry && typeof entry.situation === 'string' ? entry.situation.trim() : ''
			const plan = 'plan' in entry && typeof entry.plan === 'string' ? entry.plan.trim() : ''

			return situation && plan ? { situation, plan } : null
		})
		.filter((entry): entry is { situation: string; plan: string } => Boolean(entry))

	return calls.length > 0 ? calls : null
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

function parseGamePlan(text: string, model: string, route: string): GamePlanResult | null {
	try {
		const payload = JSON.parse(extractJsonBlock(text)) as Record<string, unknown>
		const situationalCalls = normalizeSituationalCalls(payload.situationalCalls)

		if (
			typeof payload.title !== 'string' ||
			typeof payload.summary !== 'string' ||
			!isStringArray(payload.offensiveObjectives) ||
			!isStringArray(payload.defensiveObjectives) ||
			!isStringArray(payload.openingScript) ||
			!situationalCalls ||
			!isStringArray(payload.practicePriorities) ||
			!isStringArray(payload.alerts) ||
			!isStringArray(payload.explanation)
		) {
			return null
		}

		return {
			title: payload.title,
			summary: payload.summary,
			offensiveObjectives: payload.offensiveObjectives,
			defensiveObjectives: payload.defensiveObjectives,
			openingScript: payload.openingScript,
			situationalCalls,
			practicePriorities: payload.practicePriorities,
			alerts: payload.alerts,
			explanation: payload.explanation,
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

async function persistGeneratedGamePlan(
	input: GenerateGamePlanInput,
	result: GamePlanResult
): Promise<PersistedGamePlan> {
	if (!input.organizationId || !process.env.DATABASE_URL) {
		return { artifactId: null, jobId: null }
	}

	try {
		const [job] = await db
			.insert(analysisJobs)
			.values({
				organizationId: input.organizationId,
				createdByUserId: input.userId,
				jobType: 'game_plan',
				status: 'succeeded',
				providerRoute:
					result.provider.route === 'gateway-gemini' ? 'gateway_gemini' : 'ollama_local',
				model: result.provider.model,
				inputJsonb: input.request,
				outputJsonb: result,
				requestMetadata: {
					processingMode: getGenerationProcessingMode(),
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
				artifactType: 'game_plan',
				title: result.title,
				payloadJsonb: result,
			})
			.returning({ id: generatedArtifacts.id })

		return { artifactId: artifact.id, jobId: job.id }
	} catch {
		return { artifactId: null, jobId: null }
	}
}

export async function generateGamePlan(input: GenerateGamePlanInput) {
	const fallback = buildFallbackGamePlan(input.request)

	try {
		const execution = await executeAi({
			jobId: crypto.randomUUID(),
			userId: input.userId ?? 'anonymous',
			system:
				'You are a senior football strategist. Return compact, explainable football plans as valid JSON only.',
			prompt: buildPrompt(input.request),
			metadata: {
				workflow: 'game-plan-generation',
			},
		})

		const parsed = execution.text
			? parseGamePlan(execution.text, execution.model, execution.providerRoute)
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

		const persisted = await persistGeneratedGamePlan(input, result)

		return {
			persisted,
			result,
		}
	} catch {
		const persisted = await persistGeneratedGamePlan(input, fallback)

		return {
			persisted,
			result: fallback,
		}
	}
}

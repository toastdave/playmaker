export type GamePlanRequest = {
	ownTeamLabel: string
	opponentTeamLabel: string
	weekLabel: string
	offensiveIdentity: string
	defensiveIdentity: string
	priorityFocus: string
	knownTendencies: string
	redZoneFocus: string
	twoMinuteFocus: string
	personnelNotes: string
	additionalNotes: string
}

export type GamePlanSituationalCall = {
	situation: string
	plan: string
}

export type GamePlanResult = {
	title: string
	summary: string
	offensiveObjectives: string[]
	defensiveObjectives: string[]
	openingScript: string[]
	situationalCalls: GamePlanSituationalCall[]
	practicePriorities: string[]
	alerts: string[]
	explanation: string[]
	provider: {
		mode: 'ai' | 'fallback'
		model: string
		route: string
	}
	rawText?: string | null
}

export type GamePlanWorkspaceData = {
	organizationId: string | null
	organizationName: string
	teamOptions: Array<{
		label: string
		value: string
	}>
	opponentOptions: Array<{
		label: string
		value: string
	}>
	stats: Array<{
		label: string
		value: string
		help: string
	}>
	playbookNames: string[]
	aiSummary: {
		executionMode: string
		preferredRoute: string
		processingMode: string
	}
}

export type GamePlanHistoryItem = {
	artifactId: string
	jobId: string
	title: string
	summary: string
	createdAt: string
	createdAtLabel: string
	providerLabel: string
	request: GamePlanRequest
	result: GamePlanResult
}

export const defaultGamePlanRequest: GamePlanRequest = {
	ownTeamLabel: 'North Shore Sharks',
	opponentTeamLabel: 'Ridgeview Ravens',
	weekLabel: 'Week 4',
	offensiveIdentity: 'Spread run-pass balance with tempo changeups and heavy motion tags.',
	defensiveIdentity: 'Odd front with simulated pressure menu and quarters match answers.',
	priorityFocus:
		'Stay ahead of the chains, punish over-rotation, and protect the QB on third down.',
	knownTendencies:
		'Opponent spins safeties late on medium downs, lives in boundary pressure on third-and-4 to third-and-7, and struggles with bunch motion into trips checks.',
	redZoneFocus:
		'Force condensed formations to declare coverage early and keep a QB keep alert inside the 10.',
	twoMinuteFocus:
		'Major in sideline access concepts with one field-alert shot versus soft quarters leverage.',
	personnelNotes:
		'Our slot is the best matchup winner. Left tackle is limited this week, so keep true long-set exposure manageable.',
	additionalNotes:
		'Need a composed opening script, clean red-zone menu, and one pressure answer series the staff can install fast.',
}

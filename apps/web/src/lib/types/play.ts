export type UnitPhase = 'offense' | 'defense' | 'special_teams'
export type PlayCategory =
	| 'run'
	| 'pass'
	| 'rpo'
	| 'play_action'
	| 'screen'
	| 'pressure'
	| 'coverage'
	| 'kick'
	| 'punt'
export type FormationFamily = 'gun' | 'under_center' | 'pistol' | 'empty' | 'goal_line' | 'special'

export type PlayLabRequest = {
	playbookName: string
	conceptName: string
	unitPhase: UnitPhase
	category: PlayCategory
	formationFamily: FormationFamily
	personnelLabel: string
	situationLabel: string
	objective: string
	motionOrShift: string
	protectionOrFront: string
	sourcePlayReference: string
	installNotes: string
}

export type PlayAssignment = {
	player: string
	responsibility: string
}

export type DiagramNode = {
	id: string
	label: string
	x: number
	y: number
	owner: 'offense' | 'defense'
	role: string
}

export type DiagramPath = {
	id: string
	label?: string
	owner: 'offense' | 'defense'
	variant: 'route' | 'motion' | 'run' | 'block' | 'fit' | 'coverage'
	points: Array<{
		x: number
		y: number
	}>
}

export type PlayDiagramSpec = {
	title: string
	lineOfScrimmageY: number
	notes: string[]
	offenseNodes: DiagramNode[]
	defenseNodes: DiagramNode[]
	paths: DiagramPath[]
}

export type PlayConceptResult = {
	title: string
	summary: string
	coachingPoints: string[]
	whyItWorks: string[]
	tags: string[]
	assignments: PlayAssignment[]
	structuredData: {
		unitPhase: UnitPhase
		category: PlayCategory
		formationFamily: FormationFamily
		personnelLabel: string
		situationLabel: string
		objective: string
		motionOrShift: string
		protectionOrFront: string
		sourcePlayReference: string
		installNotes: string
	}
	diagramSpec: PlayDiagramSpec
	provider: {
		mode: 'ai' | 'fallback'
		model: string
		route: string
	}
	rawText?: string | null
}

export type PlayConceptHistoryItem = {
	artifactId: string
	jobId: string
	playId: string | null
	playVersionId: string | null
	title: string
	summary: string
	createdAt: string
	createdAtLabel: string
	providerLabel: string
	request: PlayLabRequest
	result: PlayConceptResult
}

export type PlayLabWorkspaceData = {
	organizationId: string | null
	organizationName: string
	playbookNames: string[]
	aiSummary: {
		executionMode: string
		preferredRoute: string
		processingMode: string
	}
	stats: Array<{
		label: string
		value: string
		help: string
	}>
}

export const defaultPlayLabRequest: PlayLabRequest = {
	playbookName: '2026 Base Install',
	conceptName: 'Trips Rt F Motion Flood Switch',
	unitPhase: 'offense',
	category: 'pass',
	formationFamily: 'gun',
	personnelLabel: '11',
	situationLabel: '2nd-and-6 midfield',
	objective:
		'Stress late safety rotation and create a clean sideline throw with an inside-over answer.',
	motionOrShift: 'Fast jet motion by the F to force communication and widen the apex defender.',
	protectionOrFront: 'Half-slide protection with the back scanning weak to strong.',
	sourcePlayReference: '',
	installNotes: 'Need a version the staff can install fast and tag from our existing flood family.',
}

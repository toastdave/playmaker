import type { DiagramNode, DiagramPath, PlayDiagramSpec, PlayLabRequest } from '$lib/types/play'

function offenseShell(formationFamily: PlayLabRequest['formationFamily']) {
	const lineY = 62
	const quarterbackY = formationFamily === 'under_center' ? 72 : 76
	const runningBackY = formationFamily === 'pistol' ? 88 : 86

	const nodes: DiagramNode[] = [
		{ id: 'x', label: 'X', x: 12, y: lineY, owner: 'offense', role: 'receiver' },
		{ id: 'lt', label: 'LT', x: 32, y: lineY, owner: 'offense', role: 'line' },
		{ id: 'lg', label: 'LG', x: 41, y: lineY, owner: 'offense', role: 'line' },
		{ id: 'c', label: 'C', x: 50, y: lineY, owner: 'offense', role: 'line' },
		{ id: 'rg', label: 'RG', x: 59, y: lineY, owner: 'offense', role: 'line' },
		{ id: 'rt', label: 'RT', x: 68, y: lineY, owner: 'offense', role: 'line' },
		{ id: 'z', label: 'Z', x: 88, y: lineY, owner: 'offense', role: 'receiver' },
		{ id: 'qb', label: 'QB', x: 50, y: quarterbackY, owner: 'offense', role: 'quarterback' },
	]

	if (formationFamily === 'empty') {
		nodes.push(
			{ id: 'h', label: 'H', x: 28, y: 64, owner: 'offense', role: 'slot' },
			{ id: 'y', label: 'Y', x: 42, y: 64, owner: 'offense', role: 'tight_end' },
			{ id: 'f', label: 'F', x: 72, y: 64, owner: 'offense', role: 'slot' }
		)
	} else if (formationFamily === 'goal_line') {
		nodes.push(
			{ id: 'y', label: 'Y', x: 75, y: 62, owner: 'offense', role: 'tight_end' },
			{ id: 'h', label: 'H', x: 24, y: 66, owner: 'offense', role: 'wing' },
			{ id: 'rb', label: 'RB', x: 58, y: 84, owner: 'offense', role: 'back' }
		)
	} else {
		nodes.push(
			{ id: 'h', label: 'H', x: 27, y: 64, owner: 'offense', role: 'slot' },
			{ id: 'y', label: 'Y', x: 74, y: 64, owner: 'offense', role: 'tight_end' },
			{ id: 'rb', label: 'RB', x: 60, y: runningBackY, owner: 'offense', role: 'back' }
		)
	}

	return nodes
}

function defenseShell() {
	return [
		{ id: 'cb-l', label: 'CB', x: 15, y: 44, owner: 'defense', role: 'corner' },
		{ id: 'de-l', label: 'DE', x: 28, y: 52, owner: 'defense', role: 'edge' },
		{ id: 'dt-l', label: 'DT', x: 43, y: 52, owner: 'defense', role: 'interior' },
		{ id: 'nt', label: 'NT', x: 50, y: 52, owner: 'defense', role: 'interior' },
		{ id: 'dt-r', label: 'DT', x: 57, y: 52, owner: 'defense', role: 'interior' },
		{ id: 'de-r', label: 'DE', x: 72, y: 52, owner: 'defense', role: 'edge' },
		{ id: 'cb-r', label: 'CB', x: 85, y: 44, owner: 'defense', role: 'corner' },
		{ id: 'lb-m', label: 'MIKE', x: 50, y: 38, owner: 'defense', role: 'linebacker' },
		{ id: 's-l', label: 'S', x: 35, y: 26, owner: 'defense', role: 'safety' },
		{ id: 's-r', label: 'S', x: 65, y: 26, owner: 'defense', role: 'safety' },
	] satisfies DiagramNode[]
}

function offensePaths(request: PlayLabRequest): DiagramPath[] {
	const paths: DiagramPath[] = []

	switch (request.category) {
		case 'run':
			paths.push(
				{
					id: 'run-path',
					label: 'Run lane',
					owner: 'offense',
					variant: 'run',
					points: [
						{ x: 52, y: 74 },
						{ x: 58, y: 66 },
						{ x: 68, y: 42 },
					],
				},
				{
					id: 'block-down',
					owner: 'offense',
					variant: 'block',
					points: [
						{ x: 41, y: 62 },
						{ x: 37, y: 56 },
					],
				},
				{
					id: 'block-kickout',
					owner: 'offense',
					variant: 'block',
					points: [
						{ x: 68, y: 62 },
						{ x: 74, y: 56 },
					],
				}
			)
			break
		case 'screen':
			paths.push(
				{
					id: 'screen-path',
					label: 'Screen',
					owner: 'offense',
					variant: 'route',
					points: [
						{ x: 27, y: 64 },
						{ x: 20, y: 66 },
						{ x: 12, y: 58 },
					],
				},
				{
					id: 'release-lg',
					owner: 'offense',
					variant: 'block',
					points: [
						{ x: 41, y: 62 },
						{ x: 35, y: 50 },
					],
				},
				{
					id: 'release-c',
					owner: 'offense',
					variant: 'block',
					points: [
						{ x: 50, y: 62 },
						{ x: 44, y: 50 },
					],
				}
			)
			break
		case 'rpo':
			paths.push(
				{
					id: 'rpo-run',
					label: 'Mesh',
					owner: 'offense',
					variant: 'run',
					points: [
						{ x: 50, y: 74 },
						{ x: 56, y: 68 },
						{ x: 66, y: 46 },
					],
				},
				{
					id: 'glance',
					label: 'Glance',
					owner: 'offense',
					variant: 'route',
					points: [
						{ x: 88, y: 62 },
						{ x: 78, y: 42 },
						{ x: 68, y: 32 },
					],
				}
			)
			break
		case 'play_action':
			paths.push(
				{
					id: 'shot-post',
					label: 'Post',
					owner: 'offense',
					variant: 'route',
					points: [
						{ x: 12, y: 62 },
						{ x: 18, y: 42 },
						{ x: 42, y: 18 },
					],
				},
				{
					id: 'deep-over',
					label: 'Over',
					owner: 'offense',
					variant: 'route',
					points: [
						{ x: 74, y: 64 },
						{ x: 60, y: 40 },
						{ x: 28, y: 28 },
					],
				}
			)
			break
		default:
			paths.push(
				{
					id: 'x-clear',
					label: 'Clear',
					owner: 'offense',
					variant: 'route',
					points: [
						{ x: 12, y: 62 },
						{ x: 12, y: 18 },
					],
				},
				{
					id: 'h-over',
					label: 'Over',
					owner: 'offense',
					variant: 'route',
					points: [
						{ x: 27, y: 64 },
						{ x: 38, y: 42 },
						{ x: 68, y: 32 },
					],
				},
				{
					id: 'y-seam',
					label: 'Seam',
					owner: 'offense',
					variant: 'route',
					points: [
						{ x: 74, y: 64 },
						{ x: 74, y: 24 },
					],
				},
				{
					id: 'z-comeback',
					label: 'Comeback',
					owner: 'offense',
					variant: 'route',
					points: [
						{ x: 88, y: 62 },
						{ x: 88, y: 28 },
						{ x: 80, y: 34 },
					],
				}
			)
	}

	if (request.motionOrShift) {
		paths.push({
			id: 'motion',
			label: 'Motion',
			owner: 'offense',
			variant: 'motion',
			points: [
				{ x: 27, y: 64 },
				{ x: 40, y: 70 },
				{ x: 66, y: 70 },
			],
		})
	}

	return paths
}

function defensePaths(request: PlayLabRequest): DiagramPath[] {
	if (request.unitPhase === 'defense') {
		if (request.category === 'coverage') {
			return [
				{
					id: 'drop-lb',
					label: 'Hook',
					owner: 'defense',
					variant: 'coverage',
					points: [
						{ x: 50, y: 38 },
						{ x: 50, y: 26 },
					],
				},
				{
					id: 'buzz-safety',
					label: 'Buzz',
					owner: 'defense',
					variant: 'coverage',
					points: [
						{ x: 65, y: 26 },
						{ x: 72, y: 40 },
					],
				},
			]
		}

		return [
			{
				id: 'pressure-edge',
				label: 'Pressure',
				owner: 'defense',
				variant: 'fit',
				points: [
					{ x: 72, y: 52 },
					{ x: 66, y: 66 },
				],
			},
			{
				id: 'mike-fit',
				label: 'Fit',
				owner: 'defense',
				variant: 'fit',
				points: [
					{ x: 50, y: 38 },
					{ x: 50, y: 58 },
				],
			},
		]
	}

	return []
}

export function buildPlayDiagramSpec(request: PlayLabRequest, title: string): PlayDiagramSpec {
	return {
		title,
		lineOfScrimmageY: 62,
		notes: [
			`${request.personnelLabel} personnel`,
			`${request.formationFamily.replace('_', ' ')} / ${request.category.replace('_', ' ')}`,
			request.motionOrShift
				? `Motion: ${request.motionOrShift}`
				: 'Static presentation before the snap',
		],
		offenseNodes: offenseShell(request.formationFamily),
		defenseNodes: defenseShell(),
		paths: [...offensePaths(request), ...defensePaths(request)],
	}
}

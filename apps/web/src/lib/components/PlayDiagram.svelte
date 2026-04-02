<script lang="ts">
import type { DiagramNode, DiagramPath, PlayDiagramSpec } from '$lib/types/play'
import { cn } from '$lib/utils'

const { class: className, spec }: { class?: string; spec: PlayDiagramSpec } = $props()

const width = 720
const height = 440
const paddingX = 36
const paddingY = 30

function scaleX(value: number) {
	return paddingX + (value / 100) * (width - paddingX * 2)
}

function scaleY(value: number) {
	return paddingY + (value / 100) * (height - paddingY * 2)
}

function polyline(path: DiagramPath) {
	return path.points.map((point) => `${scaleX(point.x)},${scaleY(point.y)}`).join(' ')
}

function nodeFill(node: DiagramNode) {
	return node.owner === 'offense' ? '#fff8ea' : '#143c2c'
}

function nodeStroke(node: DiagramNode) {
	return node.owner === 'offense' ? '#d89d34' : '#f4d689'
}

function textColor(node: DiagramNode) {
	return node.owner === 'offense' ? '#133b2b' : '#fff8ea'
}

function stroke(path: DiagramPath) {
	if (path.variant === 'run') return '#f2a541'
	if (path.variant === 'motion') return '#dbeafe'
	if (path.variant === 'block') return '#ffe6a7'
	if (path.owner === 'defense') return '#fca5a5'
	return '#f8f3e8'
}

function strokeDasharray(path: DiagramPath) {
	if (path.variant === 'motion' || path.variant === 'coverage') return '10 8'
	if (path.variant === 'block') return '4 8'
	return undefined
}
</script>

<div class={cn('rounded-[1.6rem] border border-[var(--color-line)] bg-[var(--color-field-deep)] p-4 shadow-[0_12px_40px_rgba(18,59,43,0.18)]', className)}>
	<div class="mb-4 flex flex-wrap items-center justify-between gap-3 text-white">
		<div>
			<p class="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Deterministic diagram</p>
			<p class="mt-1 text-lg font-semibold">{spec.title}</p>
		</div>
		<div class="rounded-full border border-white/12 bg-white/8 px-3 py-2 text-xs uppercase tracking-[0.14em] text-white/70">
			Playbook ready
		</div>
	</div>

	<svg aria-label={spec.title} class="h-auto w-full overflow-hidden rounded-[1.25rem] border border-white/10 bg-[linear-gradient(180deg,#1f5c42_0%,#184535_100%)]" viewBox={`0 0 ${width} ${height}`}>
		<defs>
			<marker id="arrow-light" markerHeight="8" markerWidth="8" orient="auto" refX="7" refY="4">
				<path d="M0,0 L8,4 L0,8 Z" fill="#fff8ea" />
			</marker>
			<marker id="arrow-gold" markerHeight="8" markerWidth="8" orient="auto" refX="7" refY="4">
				<path d="M0,0 L8,4 L0,8 Z" fill="#f2a541" />
			</marker>
			<marker id="arrow-red" markerHeight="8" markerWidth="8" orient="auto" refX="7" refY="4">
				<path d="M0,0 L8,4 L0,8 Z" fill="#fca5a5" />
			</marker>
		</defs>

		<rect fill="rgba(255,255,255,0.03)" height={height - paddingY * 2} rx="22" width={width - paddingX * 2} x={paddingX} y={paddingY} />

		{#each Array.from({ length: 11 }) as _, index}
			{@const y = paddingY + ((height - paddingY * 2) / 10) * index}
			<line stroke="rgba(255,255,255,0.10)" stroke-width="2" x1={paddingX} x2={width - paddingX} y1={y} y2={y} />
		{/each}

		<line stroke="#f2a541" stroke-dasharray="10 10" stroke-width="3" x1={paddingX} x2={width - paddingX} y1={scaleY(spec.lineOfScrimmageY)} y2={scaleY(spec.lineOfScrimmageY)} />

		{#each spec.paths as path}
			<polyline fill="none" marker-end={path.owner === 'defense' ? 'url(#arrow-red)' : path.variant === 'run' ? 'url(#arrow-gold)' : 'url(#arrow-light)'} points={polyline(path)} stroke={stroke(path)} stroke-dasharray={strokeDasharray(path)} stroke-linecap="round" stroke-linejoin="round" stroke-width={path.variant === 'run' ? 5 : 4} />
		{/each}

		{#each [...spec.offenseNodes, ...spec.defenseNodes] as node}
			<g>
				<circle cx={scaleX(node.x)} cy={scaleY(node.y)} fill={nodeFill(node)} r="16" stroke={nodeStroke(node)} stroke-width="3" />
				<text fill={textColor(node)} font-size="11" font-weight="700" text-anchor="middle" x={scaleX(node.x)} y={scaleY(node.y) + 4}>{node.label}</text>
			</g>
		{/each}
	</svg>

	<div class="mt-4 flex flex-wrap gap-2 text-xs text-white/74">
		{#each spec.notes as note}
			<span class="rounded-full border border-white/12 bg-white/8 px-3 py-2">{note}</span>
		{/each}
	</div>
</div>

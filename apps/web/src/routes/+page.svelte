<script lang="ts">
const pillars = [
	{
		title: 'Game Plan Studio',
		description:
			'Generate structured weekly plans with opponent tendencies, situational calls, counter ideas, and editable coaching notes.',
	},
	{
		title: 'Play Lab',
		description:
			'Create new concepts, remix core calls, version play definitions, and keep every output diagram-ready.',
	},
	{
		title: 'Scouting Intelligence',
		description:
			'Start with public information, attach coach notes, and grow into film-backed team and player reports.',
	},
]

const roadmap = [
	'Text-first game plans, play generation, and scouting',
	'Deterministic play diagrams and exportable play images',
	'Async orchestration for heavier generation and uploads',
	'Near-term film upload and video analysis pipeline',
]
</script>

<section class="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
	<div class="overflow-hidden rounded-[2.25rem] border border-[var(--color-line)] bg-[var(--color-field-deep)] text-white shadow-[0_28px_100px_rgba(18,59,43,0.28)]">
		<div class="field-grid h-full px-6 py-8 sm:px-8 sm:py-10">
			<p class="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
				11-man football workspace
			</p>
			<h1 class="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
				Sharper prep for the next opponent, the next install, and the next scouting cycle.
			</h1>
			<p class="mt-5 max-w-2xl text-base leading-7 text-white/78 sm:text-lg">
				Playmaker is scaffolded around structured football data, explainable AI outputs, deterministic diagrams, and a fast path into video analysis.
			</p>

			<div class="mt-8 flex flex-wrap gap-3">
				<a class="rounded-full bg-[var(--color-sun)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-[#ffbe68]" href="/auth/sign-up">
					Start the scaffold
				</a>
				<a class="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10" href="/auth/sign-in">
					Review auth shell
				</a>
			</div>
		</div>
	</div>

	<div class="rounded-[2.25rem] border border-[var(--color-line)] bg-white/88 p-6 shadow-[0_24px_80px_rgba(18,59,43,0.08)] backdrop-blur sm:p-7">
		<p class="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-field)]">Near-term roadmap</p>
		<ul class="mt-4 space-y-4 text-sm leading-6 text-[var(--color-slate)]">
			{#each roadmap as item, index}
				<li class="flex gap-3">
					<span class="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-panel)] text-xs font-semibold text-[var(--color-field-deep)]">
						{index + 1}
					</span>
					<span>{item}</span>
				</li>
			{/each}
		</ul>

		<div class="mt-6 rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-4 text-sm text-[var(--color-slate)]">
			<p class="font-semibold text-[var(--color-ink)]">Repo posture</p>
			<p class="mt-2">
				This scaffold follows the same Bun, mise, Docker, Tailscale, and AI runtime patterns used in sibling repos while reserving a dedicated <code>14xx</code> port block.
			</p>
		</div>
	</div>
</section>

<section class="mt-6 grid gap-6 lg:grid-cols-3">
	{#each pillars as pillar}
		<article class="rounded-[2rem] border border-[var(--color-line)] bg-white/82 p-6 shadow-[0_16px_60px_rgba(18,59,43,0.06)] backdrop-blur">
			<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Core loop</p>
			<h2 class="mt-3 text-2xl font-semibold text-[var(--color-ink)]">{pillar.title}</h2>
			<p class="mt-3 text-sm leading-7 text-[var(--color-slate)]">{pillar.description}</p>
		</article>
	{/each}
</section>

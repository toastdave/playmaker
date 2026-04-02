<script lang="ts">
import PlayDiagram from '$lib/components/PlayDiagram.svelte'
import type { PageProps } from './$types'

const { data, form }: PageProps = $props()

const workspace = $derived(form?.workspace ?? data.workspace)
const values = $derived(form?.values ?? data.defaults)
const generatedConcept = $derived(form?.generatedConcept ?? data.generatedConcept)
const recentConcepts = $derived(form?.recentConcepts ?? data.recentConcepts)
const activeConceptId = $derived(form?.activeConceptId ?? data.activeConceptId)
const errors = $derived(form?.errors ?? {})
const isSuccess = $derived(form?.status === 'success')

const unitPhaseOptions = ['offense', 'defense', 'special_teams'] as const
const categoryOptions = [
	'pass',
	'run',
	'rpo',
	'play_action',
	'screen',
	'pressure',
	'coverage',
	'kick',
	'punt',
] as const
const formationOptions = ['gun', 'under_center', 'pistol', 'empty', 'goal_line', 'special'] as const
</script>

<svelte:head>
	<title>Play Lab - Playmaker</title>
</svelte:head>

<section class="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
	<div class="space-y-6">
		<div class="rounded-[2rem] border border-[var(--color-line)] bg-[var(--color-field-deep)] p-6 text-white shadow-[0_22px_80px_rgba(18,59,43,0.22)] sm:p-7">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Play design workspace</p>
					<h1 class="mt-3 text-3xl font-semibold sm:text-4xl">Play lab</h1>
					<p class="mt-4 max-w-2xl text-sm leading-7 text-white/78 sm:text-base">
						Generate and remix play concepts, persist them into playbooks, and render a deterministic diagram from structured data instead of hoping an image model guesses the football correctly.
					</p>
				</div>
				<a class="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/72 transition hover:bg-white/12" href="/workspace">
					Back to game plans
				</a>
			</div>

			<div class="mt-6 grid gap-3 sm:grid-cols-3">
				{#each workspace.stats as stat}
					<div class="rounded-[1.4rem] border border-white/10 bg-white/8 p-4">
						<p class="text-xs uppercase tracking-[0.18em] text-white/60">{stat.label}</p>
						<p class="mt-2 text-2xl font-semibold">{stat.value}</p>
						<p class="mt-2 text-xs leading-5 text-white/68">{stat.help}</p>
					</div>
				{/each}
			</div>
		</div>

		<form class="rounded-[2rem] border border-[var(--color-line)] bg-white/88 p-6 shadow-[0_16px_60px_rgba(18,59,43,0.08)] backdrop-blur sm:p-7" method="POST">
			<div class="flex items-start justify-between gap-4">
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-field)]">Structured concept brief</p>
					<h2 class="mt-2 text-2xl font-semibold text-[var(--color-ink)]">Generate or remix a play</h2>
				</div>
				<div class="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-field-deep)]">
					{workspace.aiSummary.executionMode} / {workspace.aiSummary.preferredRoute}
				</div>
			</div>

			<div class="mt-6 grid gap-4 sm:grid-cols-2">
				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Playbook</span>
					<input class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" list="playbook-options" name="playbookName" value={values.playbookName} />
					{#if errors.playbookName}<p class="mt-2 text-xs font-medium text-red-700">{errors.playbookName}</p>{/if}
				</label>

				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Concept name</span>
					<input class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="conceptName" value={values.conceptName} />
					{#if errors.conceptName}<p class="mt-2 text-xs font-medium text-red-700">{errors.conceptName}</p>{/if}
				</label>

				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Unit phase</span>
					<select class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="unitPhase" value={values.unitPhase}>
						{#each unitPhaseOptions as option}
							<option value={option}>{option.replace('_', ' ')}</option>
						{/each}
					</select>
					{#if errors.unitPhase}<p class="mt-2 text-xs font-medium text-red-700">{errors.unitPhase}</p>{/if}
				</label>

				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Category</span>
					<select class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="category" value={values.category}>
						{#each categoryOptions as option}
							<option value={option}>{option.replace('_', ' ')}</option>
						{/each}
					</select>
					{#if errors.category}<p class="mt-2 text-xs font-medium text-red-700">{errors.category}</p>{/if}
				</label>

				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Formation family</span>
					<select class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="formationFamily" value={values.formationFamily}>
						{#each formationOptions as option}
							<option value={option}>{option.replace('_', ' ')}</option>
						{/each}
					</select>
					{#if errors.formationFamily}<p class="mt-2 text-xs font-medium text-red-700">{errors.formationFamily}</p>{/if}
				</label>

				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Personnel</span>
					<input class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="personnelLabel" value={values.personnelLabel} />
					{#if errors.personnelLabel}<p class="mt-2 text-xs font-medium text-red-700">{errors.personnelLabel}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Situation</span>
					<input class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="situationLabel" value={values.situationLabel} />
					{#if errors.situationLabel}<p class="mt-2 text-xs font-medium text-red-700">{errors.situationLabel}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Objective</span>
					<textarea class="min-h-24 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="objective">{values.objective}</textarea>
					{#if errors.objective}<p class="mt-2 text-xs font-medium text-red-700">{errors.objective}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Motion or shift</span>
					<textarea class="min-h-20 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="motionOrShift">{values.motionOrShift}</textarea>
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Protection or front rule</span>
					<textarea class="min-h-20 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="protectionOrFront">{values.protectionOrFront}</textarea>
					{#if errors.protectionOrFront}<p class="mt-2 text-xs font-medium text-red-700">{errors.protectionOrFront}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Source play reference</span>
					<input class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="sourcePlayReference" value={values.sourcePlayReference} />
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Install notes</span>
					<textarea class="min-h-24 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="installNotes">{values.installNotes}</textarea>
					{#if errors.installNotes}<p class="mt-2 text-xs font-medium text-red-700">{errors.installNotes}</p>{/if}
				</label>
			</div>

			<div class="mt-6 flex flex-wrap items-center justify-between gap-3">
				<p class="max-w-xl text-sm leading-6 text-[var(--color-slate)]">
					The deterministic diagram is built locally from the same structured play contract that gets persisted into play versions, so the visual output stays stable across refreshes and future exports.
				</p>
				<div class="flex flex-wrap items-center gap-3">
					<a class="rounded-full border border-[var(--color-line)] px-4 py-3 text-sm font-semibold text-[var(--color-field-deep)] transition hover:border-[var(--color-field)] hover:bg-[var(--color-panel)]" href="/workspace/plays">
						Start new concept
					</a>
					<button class="rounded-full bg-[var(--color-field)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-field-deep)]" type="submit">
						Generate play concept
					</button>
				</div>
			</div>

			<datalist id="playbook-options">
				{#each workspace.playbookNames as playbookName}
					<option value={playbookName}>{playbookName}</option>
				{/each}
			</datalist>
		</form>
	</div>

	<div class="space-y-6">
		<div class="rounded-[2rem] border border-[var(--color-line)] bg-white/88 p-6 shadow-[0_16px_60px_rgba(18,59,43,0.08)] backdrop-blur sm:p-7">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-field)]">Recent concepts</p>
					<h2 class="mt-2 text-2xl font-semibold text-[var(--color-ink)]">Play history</h2>
				</div>
				<div class="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-field-deep)]">
					{recentConcepts.length} saved
				</div>
			</div>

			{#if recentConcepts.length > 0}
				<div class="mt-5 space-y-3">
					{#each recentConcepts as concept}
						<a class={`block rounded-[1.4rem] border px-4 py-4 transition ${activeConceptId === concept.artifactId ? 'border-[var(--color-field)] bg-[var(--color-panel)] shadow-[0_8px_24px_rgba(18,59,43,0.08)]' : 'border-[var(--color-line)] bg-white hover:border-[var(--color-field)] hover:bg-[var(--color-panel)]'}`} href={`/workspace/plays?play=${concept.artifactId}`}>
							<div class="flex flex-wrap items-center justify-between gap-3">
								<div>
									<p class="text-sm font-semibold text-[var(--color-ink)]">{concept.title}</p>
									<p class="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--color-slate)]">{concept.request.formationFamily.replace('_', ' ')} / {concept.request.category.replace('_', ' ')}</p>
								</div>
								<div class="text-right text-xs text-[var(--color-slate)]">
									<p>{concept.providerLabel}</p>
									<p class="mt-1">{concept.createdAtLabel}</p>
								</div>
							</div>
							<p class="mt-3 text-sm leading-6 text-[var(--color-slate)]">{concept.summary}</p>
						</a>
					{/each}
				</div>
			{:else}
				<p class="mt-5 text-sm leading-7 text-[var(--color-slate)]">
					No saved play concepts yet. Generate the first concept while the database is running and it will appear here as a remixable diagram-backed artifact.
				</p>
			{/if}
		</div>

		<div class="rounded-[2rem] border border-[var(--color-line)] bg-white/88 p-6 shadow-[0_16px_60px_rgba(18,59,43,0.08)] backdrop-blur sm:p-7">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-field)]">Concept output</p>
					<h2 class="mt-2 text-2xl font-semibold text-[var(--color-ink)]">
						{generatedConcept ? generatedConcept.title : 'Waiting for the first generated concept'}
					</h2>
				</div>
				{#if generatedConcept}
					<div class="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-field-deep)]">
						{generatedConcept.provider.mode} / {generatedConcept.provider.route}
					</div>
				{/if}
			</div>

			{#if generatedConcept}
				<p class="mt-4 text-sm leading-7 text-[var(--color-slate)]">{generatedConcept.summary}</p>

				{#if isSuccess}
					<div class="mt-4 rounded-[1.3rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
						Generated successfully. {#if form?.persisted?.artifactId}Saved concept <code>{form.persisted.artifactId}</code> and persisted a play row for the playbook library.{:else}Persistence is optional when the database is unavailable, but the deterministic diagram and structured contract still render locally.{/if}
					</div>
				{:else if activeConceptId}
					<div class="mt-4 rounded-[1.3rem] border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-3 text-sm text-[var(--color-slate)]">
						Viewing saved concept <code>{activeConceptId}</code>. The form is prefilled from this artifact so you can remix it into the next variation.
					</div>
				{/if}

				<div class="mt-6 grid gap-4 lg:grid-cols-2">
					<div class="rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-4">
						<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Coaching points</p>
						<ul class="mt-3 space-y-3 text-sm leading-6 text-[var(--color-slate)]">
							{#each generatedConcept.coachingPoints as item}
								<li>{item}</li>
							{/each}
						</ul>
					</div>

					<div class="rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-4">
						<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Why it works</p>
						<ul class="mt-3 space-y-3 text-sm leading-6 text-[var(--color-slate)]">
							{#each generatedConcept.whyItWorks as item}
								<li>{item}</li>
							{/each}
						</ul>
					</div>
				</div>

				<div class="mt-6 rounded-[1.5rem] border border-[var(--color-line)] bg-white p-4">
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Assignments</p>
					<div class="mt-3 grid gap-3 md:grid-cols-2">
						{#each generatedConcept.assignments as assignment}
							<div class="rounded-[1.2rem] border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-3">
								<p class="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-field-deep)]">{assignment.player}</p>
								<p class="mt-2 text-sm leading-6 text-[var(--color-slate)]">{assignment.responsibility}</p>
							</div>
						{/each}
					</div>
				</div>

				<div class="mt-6 flex flex-wrap gap-2">
					{#each generatedConcept.tags as tag}
						<span class="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-2 text-xs font-semibold text-[var(--color-field-deep)]">{tag}</span>
					{/each}
				</div>

				<PlayDiagram class="mt-6" spec={generatedConcept.diagramSpec} />
			{:else}
				<p class="mt-4 text-sm leading-7 text-[var(--color-slate)]">
					Describe the concept, constraints, and install intent to generate the first play concept. The output will save into the playbook layer and render through the deterministic diagram contract instead of a generic illustration prompt.
				</p>
			{/if}
		</div>
	</div>
</section>

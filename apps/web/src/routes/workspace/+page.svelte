<script lang="ts">
import type { PageProps } from './$types'

const { data, form }: PageProps = $props()

const workspace = $derived(form?.workspace ?? data.workspace)
const values = $derived(form?.values ?? data.defaults)
const generatedPlan = $derived(form?.generatedPlan ?? data.generatedPlan)
const recentPlans = $derived(form?.recentPlans ?? data.recentPlans)
const activePlanId = $derived(form?.activePlanId ?? data.activePlanId)
const errors = $derived(form?.errors ?? {})
const isSuccess = $derived(form?.status === 'success')
</script>

<svelte:head>
	<title>Workspace - Playmaker</title>
</svelte:head>

<section class="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
	<div class="space-y-6">
		<div class="rounded-[2rem] border border-[var(--color-line)] bg-[var(--color-field-deep)] p-6 text-white shadow-[0_22px_80px_rgba(18,59,43,0.22)] sm:p-7">
			<p class="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Football workspace</p>
			<h1 class="mt-3 text-3xl font-semibold sm:text-4xl">Game plan studio</h1>
			<p class="mt-4 max-w-2xl text-sm leading-7 text-white/78 sm:text-base">
				Start with a structured planning brief, generate a coach-readable plan, and keep the output aligned to the same schema that will later support persistence, diagrams, and film enrichment.
			</p>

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
					<p class="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-field)]">Structured brief</p>
					<h2 class="mt-2 text-2xl font-semibold text-[var(--color-ink)]">Weekly planning request</h2>
				</div>
				<div class="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-field-deep)]">
					{workspace.aiSummary.executionMode} / {workspace.aiSummary.preferredRoute}
				</div>
			</div>

			<div class="mt-6 grid gap-4 sm:grid-cols-2">
				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Own team</span>
					<input class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" list="team-options" name="ownTeamLabel" value={values.ownTeamLabel} />
					{#if errors.ownTeamLabel}<p class="mt-2 text-xs font-medium text-red-700">{errors.ownTeamLabel}</p>{/if}
				</label>

				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Opponent</span>
					<input class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" list="opponent-options" name="opponentTeamLabel" value={values.opponentTeamLabel} />
					{#if errors.opponentTeamLabel}<p class="mt-2 text-xs font-medium text-red-700">{errors.opponentTeamLabel}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Planning window</span>
					<input class="w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="weekLabel" placeholder="Week 4" value={values.weekLabel} />
					{#if errors.weekLabel}<p class="mt-2 text-xs font-medium text-red-700">{errors.weekLabel}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Offensive identity</span>
					<textarea class="min-h-28 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="offensiveIdentity">{values.offensiveIdentity}</textarea>
					{#if errors.offensiveIdentity}<p class="mt-2 text-xs font-medium text-red-700">{errors.offensiveIdentity}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Defensive identity</span>
					<textarea class="min-h-24 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="defensiveIdentity">{values.defensiveIdentity}</textarea>
					{#if errors.defensiveIdentity}<p class="mt-2 text-xs font-medium text-red-700">{errors.defensiveIdentity}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Priority focus</span>
					<textarea class="min-h-24 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="priorityFocus">{values.priorityFocus}</textarea>
					{#if errors.priorityFocus}<p class="mt-2 text-xs font-medium text-red-700">{errors.priorityFocus}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Known tendencies to attack or protect against</span>
					<textarea class="min-h-28 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="knownTendencies">{values.knownTendencies}</textarea>
					{#if errors.knownTendencies}<p class="mt-2 text-xs font-medium text-red-700">{errors.knownTendencies}</p>{/if}
				</label>

				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Red zone focus</span>
					<textarea class="min-h-24 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="redZoneFocus">{values.redZoneFocus}</textarea>
					{#if errors.redZoneFocus}<p class="mt-2 text-xs font-medium text-red-700">{errors.redZoneFocus}</p>{/if}
				</label>

				<label class="block">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Two-minute focus</span>
					<textarea class="min-h-24 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="twoMinuteFocus">{values.twoMinuteFocus}</textarea>
					{#if errors.twoMinuteFocus}<p class="mt-2 text-xs font-medium text-red-700">{errors.twoMinuteFocus}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Personnel notes</span>
					<textarea class="min-h-24 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="personnelNotes">{values.personnelNotes}</textarea>
					{#if errors.personnelNotes}<p class="mt-2 text-xs font-medium text-red-700">{errors.personnelNotes}</p>{/if}
				</label>

				<label class="block sm:col-span-2">
					<span class="mb-2 block text-sm font-semibold text-[var(--color-ink)]">Additional notes</span>
					<textarea class="min-h-24 w-full rounded-[1rem] border border-[var(--color-line)] bg-white px-4 py-3 text-sm" name="additionalNotes">{values.additionalNotes}</textarea>
				</label>
			</div>

			<div class="mt-6 flex flex-wrap items-center justify-between gap-3">
				<p class="max-w-xl text-sm leading-6 text-[var(--color-slate)]">
					This flow now reloads from durable history when the database is running, so the workspace can reopen recent plans instead of only showing one-off output.
				</p>
				<div class="flex flex-wrap items-center gap-3">
					<a class="rounded-full border border-[var(--color-line)] px-4 py-3 text-sm font-semibold text-[var(--color-field-deep)] transition hover:border-[var(--color-field)] hover:bg-[var(--color-panel)]" href="/workspace/plays">
						Open play lab
					</a>
					<a class="rounded-full border border-[var(--color-line)] px-4 py-3 text-sm font-semibold text-[var(--color-field-deep)] transition hover:border-[var(--color-field)] hover:bg-[var(--color-panel)]" href="/workspace">
						Start new brief
					</a>
					<button class="rounded-full bg-[var(--color-field)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-field-deep)]" type="submit">
						Generate game plan
					</button>
				</div>
			</div>

			<datalist id="team-options">
				{#each workspace.teamOptions as option}
					<option value={option.value}>{option.label}</option>
				{/each}
			</datalist>

			<datalist id="opponent-options">
				{#each workspace.opponentOptions as option}
					<option value={option.value}>{option.label}</option>
				{/each}
			</datalist>
		</form>
	</div>

	<div class="space-y-6">
		<div class="rounded-[2rem] border border-[var(--color-line)] bg-white/88 p-6 shadow-[0_16px_60px_rgba(18,59,43,0.08)] backdrop-blur sm:p-7">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-field)]">Recent plans</p>
					<h2 class="mt-2 text-2xl font-semibold text-[var(--color-ink)]">Workspace history</h2>
				</div>
				<div class="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-field-deep)]">
					{recentPlans.length} saved
				</div>
			</div>

			{#if recentPlans.length > 0}
				<div class="mt-5 space-y-3">
					{#each recentPlans as plan}
						<a class={`block rounded-[1.4rem] border px-4 py-4 transition ${activePlanId === plan.artifactId ? 'border-[var(--color-field)] bg-[var(--color-panel)] shadow-[0_8px_24px_rgba(18,59,43,0.08)]' : 'border-[var(--color-line)] bg-white hover:border-[var(--color-field)] hover:bg-[var(--color-panel)]'}`} href={`/workspace?plan=${plan.artifactId}`}>
							<div class="flex flex-wrap items-center justify-between gap-3">
								<div>
									<p class="text-sm font-semibold text-[var(--color-ink)]">{plan.title}</p>
									<p class="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--color-slate)]">{plan.request.ownTeamLabel} vs {plan.request.opponentTeamLabel}</p>
								</div>
								<div class="text-right text-xs text-[var(--color-slate)]">
									<p>{plan.providerLabel}</p>
									<p class="mt-1">{plan.createdAtLabel}</p>
								</div>
							</div>
							<p class="mt-3 text-sm leading-6 text-[var(--color-slate)]">{plan.summary}</p>
						</a>
					{/each}
				</div>
			{:else}
				<p class="mt-5 text-sm leading-7 text-[var(--color-slate)]">
					No saved game plans yet. Generate the first plan while the local database is running and it will appear here for reopen and comparison flows.
				</p>
			{/if}
		</div>

		<div class="rounded-[2rem] border border-[var(--color-line)] bg-white/88 p-6 shadow-[0_16px_60px_rgba(18,59,43,0.08)] backdrop-blur sm:p-7">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p class="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-field)]">Plan output</p>
					<h2 class="mt-2 text-2xl font-semibold text-[var(--color-ink)]">
						{generatedPlan ? generatedPlan.title : 'Waiting for the first generated plan'}
					</h2>
				</div>
				{#if generatedPlan}
					<div class="rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-field-deep)]">
						{generatedPlan.provider.mode} / {generatedPlan.provider.route}
					</div>
				{/if}
			</div>

			{#if generatedPlan}
				<p class="mt-4 text-sm leading-7 text-[var(--color-slate)]">{generatedPlan.summary}</p>

				{#if isSuccess}
					<div class="mt-4 rounded-[1.3rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
						Generated successfully. {#if form?.persisted?.artifactId}Saved artifact <code>{form.persisted.artifactId}</code>.{:else}Database persistence is optional in this slice, so the plan may be workspace-only if the database is not running.{/if}
					</div>
				{:else if activePlanId}
					<div class="mt-4 rounded-[1.3rem] border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-3 text-sm text-[var(--color-slate)]">
						Viewing saved plan <code>{activePlanId}</code>. The request form is prefilled from this history item so you can iterate from the same brief.
					</div>
				{/if}

				<div class="mt-6 grid gap-4 lg:grid-cols-2">
					<div class="rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-4">
						<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Offensive objectives</p>
						<ul class="mt-3 space-y-3 text-sm leading-6 text-[var(--color-slate)]">
							{#each generatedPlan.offensiveObjectives as item}
								<li>{item}</li>
							{/each}
						</ul>
					</div>

					<div class="rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-4">
						<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Defensive objectives</p>
						<ul class="mt-3 space-y-3 text-sm leading-6 text-[var(--color-slate)]">
							{#each generatedPlan.defensiveObjectives as item}
								<li>{item}</li>
							{/each}
						</ul>
					</div>

					<div class="rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-4 lg:col-span-2">
						<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Opening script posture</p>
						<ul class="mt-3 space-y-3 text-sm leading-6 text-[var(--color-slate)]">
							{#each generatedPlan.openingScript as item}
								<li>{item}</li>
							{/each}
						</ul>
					</div>
				</div>

				<div class="mt-6 rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-4">
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Situational plan</p>
					<div class="mt-3 grid gap-3 md:grid-cols-3">
						{#each generatedPlan.situationalCalls as item}
							<div class="rounded-[1.2rem] border border-[var(--color-line)] bg-white px-4 py-3">
								<p class="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-field-deep)]">{item.situation}</p>
								<p class="mt-2 text-sm leading-6 text-[var(--color-slate)]">{item.plan}</p>
							</div>
						{/each}
					</div>
				</div>

				<div class="mt-6 grid gap-4 lg:grid-cols-2">
					<div class="rounded-[1.5rem] border border-[var(--color-line)] bg-white p-4">
						<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Practice priorities</p>
						<ul class="mt-3 space-y-3 text-sm leading-6 text-[var(--color-slate)]">
							{#each generatedPlan.practicePriorities as item}
								<li>{item}</li>
							{/each}
						</ul>
					</div>

					<div class="rounded-[1.5rem] border border-[var(--color-line)] bg-white p-4">
						<p class="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-field)]">Alerts</p>
						<ul class="mt-3 space-y-3 text-sm leading-6 text-[var(--color-slate)]">
							{#each generatedPlan.alerts as item}
								<li>{item}</li>
							{/each}
						</ul>
					</div>
				</div>

				<div class="mt-6 rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-field-deep)] p-4 text-white">
					<p class="text-xs font-semibold uppercase tracking-[0.18em] text-white/65">Why this plan looks like this</p>
					<ul class="mt-3 space-y-3 text-sm leading-6 text-white/78">
						{#each generatedPlan.explanation as item}
							<li>{item}</li>
						{/each}
					</ul>
				</div>
			{:else}
				<p class="mt-4 text-sm leading-7 text-[var(--color-slate)]">
					Submit the weekly planning brief to generate the first structured football plan. The output contract is already shaped for later persistence, report linking, and diagram-aware play recommendations.
				</p>

				<div class="mt-6 grid gap-4 sm:grid-cols-2">
					<div class="rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-4 text-sm leading-6 text-[var(--color-slate)]">
						<p class="font-semibold text-[var(--color-ink)]">Available playbooks</p>
						<ul class="mt-3 space-y-2">
							{#each workspace.playbookNames as playbookName}
								<li>{playbookName}</li>
							{/each}
						</ul>
					</div>

					<div class="rounded-[1.5rem] border border-[var(--color-line)] bg-[var(--color-panel)] p-4 text-sm leading-6 text-[var(--color-slate)]">
						<p class="font-semibold text-[var(--color-ink)]">Runtime posture</p>
						<p class="mt-3">Execution mode: {workspace.aiSummary.executionMode}</p>
						<p>Preferred route: {workspace.aiSummary.preferredRoute}</p>
						<p>Processing mode: {workspace.aiSummary.processingMode}</p>
					</div>
				</div>
			{/if}
		</div>
	</div>
</section>

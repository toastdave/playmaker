<script lang="ts">
import { siteConfig } from '$lib/config/site'
import type { LayoutData } from './$types'

const { data, children }: { data: LayoutData; children: import('svelte').Snippet } = $props()
</script>

<svelte:head>
	<title>{siteConfig.name}</title>
	<meta content={siteConfig.description} name="description" />
</svelte:head>

<div class="min-h-screen text-[var(--color-ink)]">
	<div class="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
		<header class="mb-8 rounded-[2rem] border border-[var(--color-line)] bg-white/80 px-5 py-4 shadow-[0_24px_80px_rgba(18,59,43,0.08)] backdrop-blur sm:px-6">
			<div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<div>
					<a class="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-field-deep)]" href="/">
						<span class="inline-flex size-9 items-center justify-center rounded-full bg-[var(--color-field)] text-xs text-white">PM</span>
						{siteConfig.name}
					</a>
					<p class="mt-3 max-w-2xl text-sm text-[var(--color-slate)] sm:text-base">
						{siteConfig.tagline}
					</p>
				</div>

				<nav class="flex flex-wrap items-center gap-3 text-sm font-medium text-[var(--color-field-deep)]">
					<a class="rounded-full border border-[var(--color-line)] px-4 py-2 transition hover:border-[var(--color-field)] hover:bg-[var(--color-panel)]" href="/">Overview</a>
					<a class="rounded-full border border-[var(--color-line)] px-4 py-2 transition hover:border-[var(--color-field)] hover:bg-[var(--color-panel)]" href="/workspace">Workspace</a>
					<a class="rounded-full border border-[var(--color-line)] px-4 py-2 transition hover:border-[var(--color-field)] hover:bg-[var(--color-panel)]" href="/workspace/plays">Play Lab</a>
					<a class="rounded-full border border-[var(--color-line)] px-4 py-2 transition hover:border-[var(--color-field)] hover:bg-[var(--color-panel)]" href="/auth/sign-in">Sign in</a>
					<a class="rounded-full bg-[var(--color-field)] px-4 py-2 text-white transition hover:bg-[var(--color-field-deep)]" href="/auth/sign-up">Start workspace</a>
				</nav>
			</div>
		</header>

		<main class="flex-1">
			{@render children()}
		</main>

		<footer class="mt-8 border-t border-black/10 py-6 text-sm text-[var(--color-slate)]">
			<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
				<p>Football-first. Text-first. Diagram-ready. Video-ready.</p>
				<p>
					Local app port: <code>1701</code>
					{#if data.user}
						<span class="ml-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[var(--color-field-deep)]">
							Signed in as {data.user.email}
						</span>
					{/if}
				</p>
			</div>
		</footer>
	</div>
</div>

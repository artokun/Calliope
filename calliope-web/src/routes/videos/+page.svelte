<script lang="ts">
	import { createQuery } from '@tanstack/svelte-query';
	import AppHeader from '$lib/components/AppHeader.svelte';
	import VideoCard from '$lib/components/VideoCard.svelte';
	import { channelVideos, CREATOR_LINKS } from '$lib/creator';
	import { t } from '$lib/i18n.svelte';

	const query = createQuery(channelVideos);
	const FILTERS = ['all', 'full', 'shorts'] as const;

	let filter = $state<(typeof FILTERS)[number]>('all');
	let playing = $state<string | null>(null);

	const hasShorts = $derived(($query.data ?? []).some((v) => v.short));
	const videos = $derived(
		($query.data ?? []).filter((v) => filter === 'all' || v.short === (filter === 'shorts')),
	);
</script>

<svelte:head><title>{t('nav.videos')} · Calliope</title></svelte:head>

<AppHeader active="videos" />

<main>
	<div class="bar">
		{#if hasShorts}
			<div class="filters">
				{#each FILTERS as name (name)}
					<button type="button" aria-pressed={filter === name} onclick={() => (filter = name)}>
						{t(`videos.${name}`)}
					</button>
				{/each}
			</div>
		{/if}
		{#if $query.data}<span>{t('videos.count', { count: videos.length })}</span>{/if}
		<a href={CREATOR_LINKS[0].url} target="_blank" rel="noopener">{t('videos.onYoutube')}</a>
	</div>

	{#if $query.isLoading}
		<p>{t('common.loading')}</p>
	{:else if $query.isError}
		<p role="alert">{t('videos.failed')}</p>
	{:else}
		<div class="grid">
			{#each videos as video (video.id)}
				<VideoCard {video} playing={playing === video.id} onplay={() => (playing = video.id)} />
			{/each}
		</div>
	{/if}
</main>

<style>
	main {
		max-width: 1400px;
		margin: 0 auto;
		padding: var(--space-lg);
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-md);
		margin-bottom: var(--space-lg);
		color: var(--text-muted);
		font-size: 13px;
	}
	.bar a {
		margin-left: auto;
		color: var(--text-secondary);
	}
	.filters {
		display: flex;
		gap: 4px;
	}
	.filters button {
		min-height: 32px;
		padding: 4px 14px;
		border: 1px solid var(--border);
		border-radius: 999px;
		background: none;
		color: var(--text-secondary);
		font: inherit;
		cursor: pointer;
	}
	.filters button[aria-pressed='true'] {
		border-color: var(--accent);
		background: var(--bg-elevated);
		color: var(--text-primary);
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
		gap: var(--space-lg) var(--space-md);
	}
</style>

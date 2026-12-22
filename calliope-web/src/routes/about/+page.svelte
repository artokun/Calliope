<script lang="ts">
	import { createQuery } from '@tanstack/svelte-query';
	import AppHeader from '$lib/components/AppHeader.svelte';
	import VideoCard from '$lib/components/VideoCard.svelte';
	import { channelVideos, CREATOR_LINKS } from '$lib/creator';
	import { t } from '$lib/i18n.svelte';

	const query = createQuery(channelVideos);
	const latest = $derived($query.data?.find((v) => !v.short));
	let playing = $state(false);
</script>

<svelte:head><title>{t('nav.about')} · Calliope</title></svelte:head>

<AppHeader active="about" />

<main>
	<section>
		<h1>{t('about.title')}</h1>
		<p>{t('about.body')}</p>
		<ul>
			{#each CREATOR_LINKS as link (link.name)}
				<li>
					<a href={link.url} target="_blank" rel="noopener">
						<strong>{link.name}</strong>
						<span class="handle">{link.handle}</span>
						<span>{t(link.about)}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
	{#if latest}
		<section>
			<div class="latest">
				<h2>{t('about.latest')}</h2>
				<a href="/videos">{t('about.seeAll')}</a>
			</div>
			<VideoCard video={latest} {playing} onplay={() => (playing = true)} />
		</section>
	{/if}
</main>

<style>
	main {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr));
		align-items: start;
		gap: 40px;
		max-width: 1100px;
		margin: 0 auto;
		padding: 40px var(--space-lg);
	}
	h1 {
		margin: 0 0 var(--space-sm);
		font-size: 24px;
	}
	h2 {
		margin: 0;
		font-size: 16px;
	}
	p {
		margin: 0 0 var(--space-lg);
		color: var(--text-secondary);
		line-height: 1.6;
	}
	ul {
		display: grid;
		gap: var(--space-sm);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li a {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 2px var(--space-md);
		padding: 12px 16px;
		border: 1px solid var(--border);
		border-radius: var(--radius-md);
		background: var(--bg-surface);
		color: var(--text-secondary);
		font-size: 13px;
		text-decoration: none;
	}
	li a:hover,
	li a:focus-visible {
		border-color: var(--accent);
	}
	li strong {
		color: var(--text-primary);
		font-size: 15px;
	}
	li span:last-child {
		grid-column: 1 / -1;
	}
	.handle {
		color: var(--text-muted);
	}
	.latest {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		margin-bottom: var(--space-md);
	}
	.latest a {
		color: var(--text-secondary);
		font-size: 13px;
	}
</style>

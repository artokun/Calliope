<script lang="ts">
	/** A YouTube video: its thumbnail until played, so a long list stays light. */
	import type { ChannelVideo } from '$lib/creator';
	import { t } from '$lib/i18n.svelte';

	interface Props {
		video: ChannelVideo;
		playing: boolean;
		onplay: () => void;
	}

	let { video, playing, onplay }: Props = $props();
</script>

<article class="video">
	<div class="frame">
		{#if playing}
			<iframe
				src="https://www.youtube-nocookie.com/embed/{video.id}?autoplay=1"
				title={video.title}
				allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
				referrerpolicy="strict-origin-when-cross-origin"
			></iframe>
		{:else}
			<button type="button" onclick={onplay} aria-label={t('videos.play', { title: video.title })}>
				<img src="https://i.ytimg.com/vi/{video.id}/mqdefault.jpg" alt="" loading="lazy" />
				<svg viewBox="0 0 68 48" width="52" aria-hidden="true">
					<rect width="68" height="48" rx="12" />
					<path d="M27 14v20l18-10z" />
				</svg>
			</button>
		{/if}
	</div>
	<a
		href="https://www.youtube.com/watch?v={video.id}"
		target="_blank"
		rel="noopener"
		title={t('videos.onYoutube')}>{video.title}</a
	>
</article>

<style>
	.video {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		min-width: 0;
	}
	.frame {
		position: relative;
		aspect-ratio: 16 / 9;
		overflow: hidden;
		border: 1px solid var(--border);
		border-radius: var(--radius-md);
		background: #000;
	}
	.frame > * {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
	}
	button {
		background: none;
		cursor: pointer;
	}
	button:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: -2px;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	svg {
		position: absolute;
		inset: 0;
		margin: auto;
	}
	rect {
		fill: rgba(0, 0, 0, 0.7);
		transition: fill 0.15s;
	}
	button:hover rect,
	button:focus-visible rect {
		fill: #f00;
	}
	path {
		fill: #fff;
	}
	a {
		color: var(--text-primary);
		font-size: 14px;
		font-weight: 500;
		line-height: 1.4;
		text-decoration: none;
		overflow-wrap: anywhere;
	}
	a:hover {
		text-decoration: underline;
	}
</style>

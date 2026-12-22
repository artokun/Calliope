<script lang="ts">
	/**
	 * The page side of embed mode (see $lib/embed). Mounted once in the root layout.
	 * Takes the host's theme and navigation, and shows its agent's render requests
	 * for the user to approve: nothing queues until they press Generate here.
	 */
	import { onMount } from 'svelte';
	import { useQueryClient } from '@tanstack/svelte-query';
	import { afterNavigate, beforeNavigate, goto } from '$app/navigation';
	import { assetUrl } from '$lib/api';
	import { AGENT_TASK_PROMPTS, isAgentTaskKind } from '$lib/agentTasks';
	import { askHost, embedContext, embedded, embedHost, postToHost } from '$lib/embed';
	import { t } from '$lib/i18n.svelte';
	import { toast } from '$lib/toast';
	import Button from '$lib/components/ui/Button.svelte';

	type ReviewItem = {
		id: number;
		entity: string;
		name: string;
		prompt: string;
		images?: string[];
		audios?: string[];
		videos?: string[];
	};
	type Review = {
		kind: 'image' | 'video' | 'canvas';
		items: ReviewItem[];
		project_id: number | null;
		session_id: number | null;
	};

	const queries = useQueryClient();
	let review = $state<Review | null>(null);
	let busy = $state(false);
	let error = $state('');
	let dialog = $state<HTMLDialogElement | null>(null);

	$effect(() => {
		if (review) dialog?.showModal();
	});

	// The stage buttons link to Calliope's agent page; the host's agent takes those.
	beforeNavigate((nav) => {
		const task = nav.to?.url.pathname === '/agents' ? nav.to.url.searchParams.get('task') : null;
		if (embedded && isAgentTaskKind(task)) {
			nav.cancel();
			askHost(AGENT_TASK_PROMPTS[task]);
		}
	});
	afterNavigate(() => postToHost('context', { context: embedContext() }));

	onMount(() => {
		if (!embedded) return;
		document.documentElement.dataset.embed = '';
		const onMessage = (event: MessageEvent) => {
			if (event.source !== window.parent || event.origin !== embedHost) return;
			const msg = event.data;
			if (msg?.type === 'calliope:theme') {
				for (const [name, value] of Object.entries(msg.vars ?? {})) {
					if (/^--[a-z-]+$/.test(name)) {
						document.documentElement.style.setProperty(name, String(value));
					}
				}
			} else if (msg?.type === 'calliope:navigate') {
				const url = new URL(String(msg.path), location.origin);
				if (url.origin === location.origin) void goto(url.pathname + url.search);
			} else if (msg?.type === 'calliope:refresh') {
				// The editor keeps its own copy and would save it over the agent's change.
				if (/^\/project\/\d+\/editor/.test(location.pathname)) location.reload();
				else void queries.invalidateQueries();
			} else if (msg?.type === 'calliope:review' && Array.isArray(msg.review?.items)) {
				error = '';
				review = msg.review as Review;
			}
		};
		window.addEventListener('message', onMessage);
		postToHost('ready', { context: embedContext() });
		return () => window.removeEventListener('message', onMessage);
	});

	async function generate() {
		if (!review || busy) return;
		busy = true;
		error = '';
		try {
			const { kind, items, project_id, session_id } = review;
			const res = await fetch('/api/host/review', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					kind,
					project_id,
					session_id,
					items: items.map(({ id, entity, prompt }) => ({ id, entity, prompt: prompt.trim() })),
				}),
			});
			if (!res.ok) {
				const detail = (await res.json().catch(() => null))?.detail;
				throw new Error(typeof detail === 'string' ? detail : t('canvas.regenFailed'));
			}
			toast.success(t('canvas.runQueued'));
			dialog?.close();
		} catch (err) {
			error = err instanceof Error ? err.message : t('canvas.regenFailed');
		} finally {
			busy = false;
		}
	}
</script>

{#if review}
	<dialog
		bind:this={dialog}
		class="embed-review"
		aria-label={t('agentChat.reviewHint')}
		onclose={() => (review = null)}
	>
		<!-- Takes the first focus, or the first prompt would open scrolled to its end. -->
		<!-- svelte-ignore a11y_autofocus -->
		<p class="hint" tabindex="-1" autofocus>{t('agentChat.reviewHint')}</p>
		<div class="items">
			{#each review.items as item (`${item.entity}:${item.id}`)}
				<section>
					<label for="embed-review-{item.entity}-{item.id}">{item.name}</label>
					<textarea id="embed-review-{item.entity}-{item.id}" rows="5" bind:value={item.prompt}
					></textarea>
					<div class="media">
						{#each item.images ?? [] as path (path)}
							<img src={assetUrl(path)} alt={item.name} />
						{/each}
						{#each item.videos ?? [] as path (path)}
							<!-- svelte-ignore a11y_media_has_caption -->
							<video controls src={assetUrl(path)}></video>
						{/each}
						{#each item.audios ?? [] as path (path)}
							<audio controls src={assetUrl(path)}></audio>
						{/each}
					</div>
				</section>
			{/each}
		</div>
		{#if error}<p class="error" role="alert">{error}</p>{/if}
		<div class="actions">
			<Button variant="ghost" onclick={() => dialog?.close()}>{t('common.cancel')}</Button>
			<Button variant="primary" loading={busy} onclick={generate}>{t('agentChat.generateNow')}</Button>
		</div>
	</dialog>
{/if}

<style>
	/* The host's chat replaces Calliope's, along with its list of chats. */
	:global(html[data-embed] .chat-panel),
	:global(html[data-embed] .chat-splitter),
	:global(html[data-embed] .chat-expand),
	:global(html[data-embed] .otv-d3d-prompt-bar),
	:global(html[data-embed] .canvas-root .sidebar) {
		display: none !important;
	}
	/* Room for the host's close button. */
	:global(html[data-embed] header.header) {
		padding-block: 6px;
		padding-right: 60px;
	}
	.embed-review {
		width: min(640px, calc(100vw - 32px));
		max-height: calc(100vh - 48px);
		padding: var(--space-lg);
		border: 1px solid var(--border);
		border-radius: var(--radius-md);
		background: var(--bg-surface);
		color: var(--text-primary);
	}
	.embed-review[open] {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		margin: auto;
	}
	.embed-review::backdrop {
		background: rgba(0, 0, 0, 0.6);
	}
	.hint,
	.error {
		margin: 0;
	}
	.hint {
		outline: none;
	}
	.error {
		color: var(--error);
	}
	.items {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		overflow-y: auto;
		padding: 3px;
	}
	label {
		display: block;
		margin-bottom: var(--space-xs);
		font-weight: 600;
	}
	textarea {
		width: 100%;
		box-sizing: border-box;
		padding: var(--space-sm);
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--bg-primary);
		color: inherit;
		font: inherit;
		resize: vertical;
	}
	.media {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
	}
	.media :is(img, video) {
		max-height: 140px;
		max-width: 100%;
		border-radius: var(--radius-sm);
	}
	.actions {
		display: flex;
		justify-content: flex-end;
		gap: var(--space-sm);
	}
</style>

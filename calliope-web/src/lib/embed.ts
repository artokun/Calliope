/**
 * Embed mode: Calliope runs inside another app that brings its own agent.
 *
 * The host opens Calliope in a frame with `?embed=<host origin>`. Calliope then
 * hides its own chat and hands requests for an agent to the host. Messages go only
 * to that origin, and only messages from it are accepted. In a normal tab
 * everything here does nothing.
 */

const KEY = 'calliope.embed.host';

function readHost(): string | null {
	if (typeof window === 'undefined' || window.parent === window) return null;
	try {
		const given = new URLSearchParams(location.search).get('embed');
		if (given) sessionStorage.setItem(KEY, new URL(given).origin);
		return sessionStorage.getItem(KEY);
	} catch {
		return null;
	}
}

export const embedHost = readHost();
export const embedded = embedHost !== null;

export type EmbedContext = {
	path: string;
	projectId?: number | null;
	canvasId?: number | null;
	sessionId?: number | null;
};

let reported: EmbedContext | null = null;

/** Where the user is. A page adds what its address doesn't show. */
export function embedContext(): EmbedContext {
	const project = /^\/project\/(\d+)/.exec(location.pathname);
	return {
		...(project ? { projectId: Number(project[1]) } : {}),
		...(reported?.path === location.pathname ? reported : {}),
		path: location.pathname + location.search,
	};
}

export function postToHost(type: string, data: Record<string, unknown> = {}): void {
	if (embedHost) window.parent.postMessage({ type: `calliope:${type}`, ...data }, embedHost);
}

export function reportContext(extra: Omit<EmbedContext, 'path'>): void {
	if (!embedded) return;
	reported = { ...extra, path: location.pathname };
	postToHost('context', { context: embedContext() });
}

/**
 * Hand a request to the host's agent. Returns false outside embed mode, so the
 * caller carries on with Calliope's own agent. `draft` lets the user edit it first.
 */
export function askHost(text: string, { draft = false } = {}): boolean {
	if (!embedded) return false;
	postToHost('ask', { text, draft, context: embedContext() });
	return true;
}

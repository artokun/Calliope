/** Calliope's creator: his links, and his YouTube uploads, newest first. */

export type ChannelVideo = { id: string; title: string; short: boolean };

export const CREATOR_LINKS: { name: string; handle: string; url: string; about: string }[] = [
	{ name: 'YouTube', handle: '@benjisaiplayground', url: 'https://www.youtube.com/@benjisaiplayground', about: 'about.youtube' },
	{ name: 'Discord', handle: 'discord.gg/YRCc45sewA', url: 'https://discord.gg/YRCc45sewA', about: 'about.discord' },
	{ name: 'X', handle: '@AIfutureBenji', url: 'https://x.com/AIfutureBenji', about: 'about.x' },
	{ name: 'GitHub', handle: 'benjiyaya/Calliope', url: 'https://github.com/benjiyaya/Calliope', about: 'about.github' },
];

export const channelVideos = {
	queryKey: ['channel-videos'],
	queryFn: async (): Promise<ChannelVideo[]> => {
		const res = await fetch('/api/channel/videos');
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		return res.json();
	},
	staleTime: 3_600_000,
};

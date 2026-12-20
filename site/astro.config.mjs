// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// The public origin of the site. Set SITE_URL on Render (see ../render.yaml), or change the fallback.
const site = process.env.SITE_URL ?? 'https://ai.willnovus.com';

export default defineConfig({
	site,
	trailingSlash: 'ignore',
	integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
	// Typography from the creative direction: Instrument Serif (editorial), Inter (body, UI),
	// JetBrains Mono (roles, tags, metrics). Self-hosted at build time, so no third-party requests.
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Inter',
			cssVariable: '--font-sans',
			weights: ['100 900'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'JetBrains Mono',
			cssVariable: '--font-mono',
			weights: ['100 800'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Instrument Serif',
			cssVariable: '--font-serif',
			weights: [400],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['ui-serif', 'Georgia', 'serif'],
		},
	],
});

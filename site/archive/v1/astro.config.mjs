// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// The public origin of the site. Change the fallback (or set SITE_URL on Render)
// if you pick a different sub-domain than ai.willnovus.com.
const site = process.env.SITE_URL ?? 'https://ai.willnovus.com';

export default defineConfig({
	site,
	trailingSlash: 'ignore',
	integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/404') })],
	markdown: {
		shikiConfig: {
			// Monochrome code blocks to match the black & white theme.
			themes: { light: 'github-light', dark: 'github-dark-high-contrast' },
		},
	},
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Geist',
			cssVariable: '--font-sans',
			weights: ['100 900'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Geist Mono',
			cssVariable: '--font-mono',
			weights: ['100 900'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'SFMono-Regular', 'monospace'],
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

import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { posts } from '../lib/content';
import { SITE } from '../site.config';

export async function GET(context: APIContext) {
	const items = (await posts()).filter((p) => !p.data.draft);
	return rss({
		title: `${SITE.name}: Writing`,
		description: SITE.description,
		site: context.site ?? SITE.domain,
		items: items.map((p) => ({
			title: p.data.title,
			description: p.data.description,
			pubDate: p.data.pubDate,
			categories: p.data.tags,
			link: `/writing/${p.id}/`,
		})),
	});
}

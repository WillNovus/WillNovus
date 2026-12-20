import { type CollectionEntry, type CollectionKey, getCollection } from 'astro:content';

/** Drafts render in `astro dev` (with a badge) and are dropped from production builds. */
export const isVisible = (entry: { data: { draft?: boolean } }) =>
	import.meta.env.DEV || !entry.data.draft;

export async function visible<C extends CollectionKey>(collection: C): Promise<CollectionEntry<C>[]> {
	return (await getCollection(collection)).filter(isVisible) as CollectionEntry<C>[];
}

export async function posts() {
	return (await visible('writing')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function work() {
	return (await visible('work')).sort((a, b) => a.data.order - b.data.order);
}

export async function library() {
	return visible('library');
}

export async function frontiers() {
	return (await visible('frontiers')).sort((a, b) => a.data.order - b.data.order);
}

export async function problems() {
	return (await visible('problems')).sort((a, b) => a.data.order - b.data.order);
}

type Sections = { writing: boolean; library: boolean; thinking: boolean };
let cached: Promise<Sections> | undefined;

/** Which optional sections have content, so empty ones stay out of the nav. */
export function sections(): Promise<Sections> {
	const compute = async () => {
		const [p, l, f, pr] = await Promise.all([posts(), library(), frontiers(), problems()]);
		return { writing: p.length > 0, library: l.length > 0, thinking: f.length + pr.length > 0 };
	};
	// Header and footer ask on every page. Compute once per production build;
	// always recompute in dev so new content shows up in the nav immediately.
	if (import.meta.env.DEV) return compute();
	return (cached ??= compute());
}

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 230));

/** Small deterministic hash used to seed generative artwork. */
export function hash(str: string) {
	let h = 2166136261;
	for (let i = 0; i < str.length; i++) {
		h ^= str.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}

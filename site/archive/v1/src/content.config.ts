import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse as parseYaml } from 'yaml';

// Files starting with "_" (e.g. _template.md) are ignored, so templates can live beside content.
const pattern = '**/[^_]*.{md,mdx}';

const writing = defineCollection({
	loader: glob({ base: './src/content/writing', pattern }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

const work = defineCollection({
	loader: glob({ base: './src/content/work', pattern }),
	schema: z.object({
		title: z.string(),
		org: z.string(),
		role: z.string(),
		period: z.string().optional(),
		summary: z.string(),
		// client = built for someone else, product = my own company, lab = independent build/research
		kind: z.enum(['client', 'product', 'lab']),
		stack: z.array(z.string()),
		highlights: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
		links: z
			.object({ live: z.url().optional(), repo: z.url().optional() })
			.default({}),
		featured: z.boolean().default(false),
		order: z.number().default(100),
		draft: z.boolean().default(false),
	}),
});

// Books, papers and essays. One YAML map keyed by a short id, see src/content/library.yaml.
const library = defineCollection({
	// The custom parser lets the file be empty (or comments only) without breaking the build.
	loader: file('src/content/library.yaml', { parser: (text) => parseYaml(text) ?? {} }),
	schema: z.object({
		kind: z.enum(['book', 'paper', 'essay', 'talk']),
		title: z.string(),
		authors: z.string(),
		year: z.number().optional(),
		url: z.url().optional(),
		status: z.enum(['read', 'reading', 'queued']).default('read'),
		note: z.string().optional(),
		tags: z.array(z.string()).default([]),
		favorite: z.boolean().default(false),
		draft: z.boolean().default(false),
	}),
});

const frontiers = defineCollection({
	loader: glob({ base: './src/content/frontiers', pattern }),
	schema: z.object({
		title: z.string(),
		take: z.string(),
		stance: z.enum(['bullish', 'skeptical', 'watching', 'building']),
		updated: z.coerce.date(),
		order: z.number().default(100),
		draft: z.boolean().default(false),
	}),
});

const problems = defineCollection({
	loader: glob({ base: './src/content/problems', pattern }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		status: z.enum(['exploring', 'building', 'seeking-collaborators']),
		order: z.number().default(100),
		draft: z.boolean().default(false),
	}),
});

export const collections = { writing, work, library, frontiers, problems };

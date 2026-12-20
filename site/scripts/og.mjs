/**
 * Renders the social card and the home-screen icon with the site's own fonts:
 *   scripts/og.html              -> public/og.png (1200×630)
 *   scripts/apple-touch-icon.html -> public/apple-touch-icon.png (180×180)
 *
 * The fonts are taken from the built site (dist/index.html and dist/_astro/fonts) and inlined,
 * so this needs no network. Build first, then: npm run og
 * Uses Google Chrome; set CHROME to another Chromium binary if needed.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');

let html;
try {
	html = readFileSync(join(dist, 'index.html'), 'utf8');
} catch {
	throw new Error('dist/index.html not found. Run `npm run build` first.');
}

// @font-face rules from the built page, with each font file inlined as a data URL.
const faces = (html.match(/@font-face\{[^}]*\}/g) ?? []).map((face) =>
	face.replace(/url\("?(\/_astro\/fonts\/[^")]+)"?\)/g, (_, path) => {
		const data = readFileSync(join(dist, path)).toString('base64');
		return `url(data:font/woff2;base64,${data})`;
	}),
);
const vars = [...new Set(html.match(/--font-(?:sans|serif|mono):[^;}]+/g) ?? [])];
if (!faces.length || vars.length < 3) throw new Error('No fonts found in dist/index.html. Run `npm run build` first.');
const fonts = `${faces.join('\n')}\n:root { ${vars.join('; ')}; }`;

const chrome = process.env.CHROME ?? 'google-chrome';
const work = mkdtempSync(join(tmpdir(), 'og-'));
const jobs = [
	{ page: 'og.html', out: 'og.png', w: 1200, h: 630 },
	{ page: 'apple-touch-icon.html', out: 'apple-touch-icon.png', w: 180, h: 180 },
];

try {
	for (const { page, out, w, h } of jobs) {
		const file = join(work, page);
		writeFileSync(file, readFileSync(join(root, 'scripts', page), 'utf8').replace('/* FONTS */', fonts));
		execFileSync(
			chrome,
			[
				'--headless=new',
				'--hide-scrollbars',
				'--force-device-scale-factor=1',
				'--virtual-time-budget=4000',
				`--user-data-dir=${join(work, 'profile')}`,
				`--window-size=${w},${h}`,
				`--screenshot=${join(root, 'public', out)}`,
				`file://${file}`,
			],
			{ stdio: 'ignore' },
		);
		console.log(`public/${out}`);
	}
} finally {
	rmSync(work, { recursive: true, force: true });
}

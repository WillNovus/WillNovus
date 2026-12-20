/**
 * Grades the source photos in ./photos into the site palette and writes them to src/assets.
 *
 *   npm run photos
 *
 * portrait.jpeg  → src/assets/portrait.jpg   Natural skin tones, 25% less saturation, and only the
 *                                             highlights (the white studio backdrop) pulled to Warm Ivory.
 * workbench.jpeg → src/assets/workbench.jpg  Tritone: Obsidian shadows, Slate mid-tones, Ivory highlights,
 *                                             with a trace of the original colour. Removes the RGB glow.
 *
 * Replace a file in ./photos and re-run to regrade it. Astro then generates AVIF/WebP sizes at build time.
 */
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const IVORY = [0xd9, 0xd5, 0xca];

const luminance = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const smoothstep = (a, b, x) => {
	const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
	return t * t * (3 - 2 * t);
};
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** Piecewise-linear colour ramp over luminance. */
function ramp(stops) {
	const s = stops.map(([p, c]) => [p, hex(c)]);
	return (x) => {
		for (let i = 1; i < s.length; i++) {
			if (x <= s[i][0]) {
				const [p0, c0] = s[i - 1];
				const [p1, c1] = s[i];
				const t = (x - p0) / (p1 - p0);
				return c0.map((v, k) => v + (c1[k] - v) * t);
			}
		}
		return s[s.length - 1][1];
	};
}

async function grade(input, output, perPixel, quality) {
	const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
	for (let i = 0; i < data.length; i += 3) {
		const [r, g, b] = perPixel(data[i], data[i + 1], data[i + 2]);
		data[i] = r;
		data[i + 1] = g;
		data[i + 2] = b;
	}
	await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } })
		.jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:4:4' })
		.toFile(output);
	console.log(`✓ ${output} (${info.width}×${info.height})`);
}

const portrait = (r, g, b) => {
	const L = luminance(r, g, b);
	const gray = L * 255;
	const desat = [r, g, b].map((c) => c * 0.75 + gray * 0.25);
	const t = smoothstep(0.62, 0.98, L); // 0 on skin and hair, 1 on the backdrop and collar
	return desat.map((c, k) => c * (1 - t) + ((c * IVORY[k]) / 255) * t);
};

const nightRamp = ramp([
	[0, '#0d0f13'],
	[0.18, '#1b2029'],
	[0.45, '#55616f'],
	[0.75, '#a9b3bc'],
	[1, '#ece8de'],
]);
const workbench = (r, g, b) => {
	const L = Math.min(1, 1.1 * Math.pow(luminance(r, g, b), 0.85));
	const toned = nightRamp(L);
	return toned.map((c, k) => c * 0.88 + [r, g, b][k] * 0.12);
};

await mkdir('src/assets', { recursive: true });
await grade('photos/portrait.jpeg', 'src/assets/portrait.jpg', portrait, 92);
await grade('photos/workbench.jpeg', 'src/assets/workbench.jpg', workbench, 90);

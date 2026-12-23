/**
 * Everything the chess board needs that isn't DOM: replay frames, the Chess.com lookup and labels.
 * Shared by the build (which renders the fallback game) and the browser. chess.js is imported only
 * as a type here, so the browser can load it on demand.
 */
import type { Move } from 'chess.js';

export type Colour = 'w' | 'b';

/** A piece keeps its id for the whole game, so the board can slide it from square to square. */
export interface Piece {
	id: number;
	/** Colour and type, e.g. "wk". Changes on promotion. */
	kind: string;
	/** e.g. "e4", or null once captured. */
	square: string | null;
}

export interface Game {
	pgn: string;
	url: string;
	/** Unix seconds. */
	endTime: number;
	timeClass: string;
	timeControl: string;
	white: { name: string; rating: number };
	black: { name: string; rating: number };
	/** The side Will played. */
	side: Colour;
	/** How the opponent lost, in Chess.com's words: checkmated, resigned, timeout… */
	ending: string;
}

export interface Ratings {
	bullet?: number;
	blitz?: number;
	rapid?: number;
}

const BACK_RANK = 'rnbqkbnr';
const FILES = 'abcdefgh';

/** Frame 0 is the starting position; frame n is the position after ply n. */
export function buildFrames(moves: Move[]): Piece[][] {
	let id = 0;
	let now: Piece[] = [];
	for (const [colour, back, pawns] of [
		['w', 1, 2],
		['b', 8, 7],
	] as const) {
		[...FILES].forEach((file, i) => {
			now.push({ id: id++, kind: colour + BACK_RANK[i], square: `${file}${back}` });
			now.push({ id: id++, kind: `${colour}p`, square: `${file}${pawns}` });
		});
	}

	const frames = [now];
	for (const move of moves) {
		const rank = move.from[1];
		const taken = move.isEnPassant() ? move.to[0] + rank : move.captured ? move.to : null;
		const rook = move.isKingsideCastle()
			? { from: `h${rank}`, to: `f${rank}` }
			: move.isQueensideCastle()
				? { from: `a${rank}`, to: `d${rank}` }
				: null;
		now = now.map((p) => {
			if (p.square === move.from) return { ...p, square: move.to, kind: move.color + (move.promotion ?? p.kind[1]) };
			if (taken && p.square === taken) return { ...p, square: null };
			if (rook && p.square === rook.from) return { ...p, square: rook.to };
			return p;
		});
		frames.push(now);
	}
	return frames;
}

/** Column and row on screen, counted from the top left, with `side` at the bottom. */
export function place(square: string, side: Colour) {
	const file = FILES.indexOf(square[0]);
	const rank = Number(square[1]) - 1;
	return side === 'w' ? { x: file, y: 7 - rank } : { x: 7 - file, y: rank };
}

/* Labels ------------------------------------------------------------------- */

const ENDINGS: Record<string, string> = {
	checkmated: 'by checkmate',
	resigned: 'by resignation',
	timeout: 'on time',
	abandoned: 'by abandonment',
};

/** "60" → "1 min", "180+2" → "3 + 2", "1/86400" → "1 day per move". */
export function clock(control: string) {
	if (control.includes('/')) {
		const days = Math.round(Number(control.split('/')[1]) / 86400);
		return `${days} day${days === 1 ? '' : 's'} per move`;
	}
	const [base, increment] = control.split('+').map(Number);
	const start = base % 60 === 0 ? String(base / 60) : `${base}s`;
	if (increment) return `${start} + ${increment}`;
	return base % 60 === 0 ? `${start} min` : start;
}

export function summary(game: Game) {
	const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
	return [
		`Won ${ENDINGS[game.ending] ?? ''}`.trim(),
		`${game.timeClass}, ${clock(game.timeControl)}`,
		date.format(game.endTime * 1000),
	].join(' · ');
}

/* Chess.com ---------------------------------------------------------------- */

const API = 'https://api.chess.com/pub/player/';
const CACHE_FOR = 30 * 60 * 1000;
/** How many monthly archives to look through for a win before giving up. */
const MONTHS = 3;

interface ApiPlayer {
	username: string;
	rating: number;
	result: string;
}

interface ApiGame {
	url: string;
	pgn?: string;
	end_time: number;
	time_class: string;
	time_control: string;
	rules: string;
	white: ApiPlayer;
	black: ApiPlayer;
}

async function getJson<T>(url: string): Promise<T> {
	const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
	if (!response.ok) throw new Error(`Chess.com answered ${response.status}`);
	return response.json();
}

export function pickLatestWin(games: ApiGame[], username: string): Game | null {
	const me = username.toLowerCase();
	const newestFirst = [...games].sort((a, b) => b.end_time - a.end_time);
	for (const g of newestFirst) {
		if (g.rules !== 'chess' || !g.pgn) continue;
		const side: Colour = g.white.username.toLowerCase() === me ? 'w' : 'b';
		const [mine, theirs] = side === 'w' ? [g.white, g.black] : [g.black, g.white];
		if (mine.result !== 'win') continue;
		return {
			pgn: g.pgn,
			url: g.url,
			endTime: g.end_time,
			timeClass: g.time_class,
			timeControl: g.time_control,
			white: { name: g.white.username, rating: g.white.rating },
			black: { name: g.black.username, rating: g.black.rating },
			side,
			ending: theirs.result,
		};
	}
	return null;
}

async function fetchLatestWin(username: string) {
	const { archives } = await getJson<{ archives: string[] }>(`${API}${username}/games/archives`);
	for (const month of archives.slice(-MONTHS).reverse()) {
		const { games } = await getJson<{ games: ApiGame[] }>(month);
		const win = pickLatestWin(games, username);
		if (win) return win;
	}
	return null;
}

async function fetchRatings(username: string): Promise<Ratings> {
	type Entry = { last?: { rating: number } };
	const stats = await getJson<Record<string, Entry | undefined>>(`${API}${username}/stats`);
	return {
		bullet: stats.chess_bullet?.last?.rating,
		blitz: stats.chess_blitz?.last?.rating,
		rapid: stats.chess_rapid?.last?.rating,
	};
}

export interface Live {
	game: Game | null;
	ratings: Ratings | null;
}

/** Never rejects: whatever Chess.com doesn't return comes back as null. */
export async function loadLive(username: string): Promise<Live> {
	const key = `chess:v1:${username}`;
	try {
		const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
		if (saved && Date.now() - saved.at < CACHE_FOR) return saved.live;
	} catch {
		// Storage blocked or unreadable: fetch instead.
	}
	const [game, ratings] = await Promise.all([
		fetchLatestWin(username).catch(() => null),
		fetchRatings(username).catch(() => null),
	]);
	const live = { game, ratings };
	if (game && ratings) {
		try {
			localStorage.setItem(key, JSON.stringify({ at: Date.now(), live }));
		} catch {
			// Storage full or blocked: the next visit fetches again.
		}
	}
	return live;
}

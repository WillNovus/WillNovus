/**
 * Single source of truth for identity, contact and positioning copy.
 * Most "please confirm" items from CONTENT_REQUEST.md land here.
 */
export const SITE = {
	name: 'Will Gabriel',
	shortName: 'WG',
	role: 'AI Engineer',
	title: 'Will Gabriel: AI Engineering',
	description:
		'Will Gabriel designs and ships production AI systems: multi-agent architectures, retrieval and memory layers, recommendation engines, and the backends that serve them.',
	// Mirrors astro.config.mjs; used for display only.
	domain: 'ai.willnovus.com',
	email: 'gabrielwill666@gmail.com',
	// e.g. 'https://cal.com/willnovus/intro'. Empty = the "Book a call" button falls back to email.
	bookingUrl: '',
	availability: {
		open: true,
		label: 'Taking on select engagements',
	},
	location: 'Remote, working worldwide',
	// Optional privacy-friendly analytics. Set to the domain registered in Plausible to enable.
	plausibleDomain: '',
	socials: [
		{ label: 'GitHub', handle: 'WillNovus', href: 'https://github.com/WillNovus' },
		{ label: 'LinkedIn', handle: 'will-gabriel', href: 'https://www.linkedin.com/in/will-gabriel-591341182/' },
		{ label: 'X', handle: '@WillNovus', href: 'https://x.com/WillNovus' },
		{ label: 'Chess.com', handle: 'will_novus', href: 'https://www.chess.com/member/will_novus' },
	],
} as const;

export const mailto = (subject = 'Project enquiry') =>
	`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

export const bookingHref = () => SITE.bookingUrl || mailto('Intro call');

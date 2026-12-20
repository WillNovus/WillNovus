/**
 * Identity, contact details and the few facts that are easiest to change in one place.
 * Page copy lives in src/sections/*.astro, one file per section of the homepage.
 */
// WhatsApp in international format, no spaces. The wa.me link is built from it.
const WHATSAPP = '+2348186664800';

export const SITE = {
	name: 'Will Gabriel',
	role: 'AI Engineer',
	tagline: 'AI engineer, trained as a chemist.',
	title: 'Will Gabriel — AI engineer, trained as a chemist',
	description:
		'I build production multi-agent systems, most recently a research platform that writes cited literature reviews for about $0.35. Next, I’m pointing that work at chemistry, materials, and energy.',
	// Mirrors astro.config.mjs; display only.
	domain: 'ai.willnovus.com',
	email: 'gabrielwill666@gmail.com',
	whatsapp: { number: WHATSAPP, display: '+234 818 666 4800' },
	// Your FIDE rating, e.g. '1850'. Empty shows "I'm a FIDE-rated player." with no number.
	fideRating: '',
	// Optional privacy-friendly analytics: set to the domain registered in Plausible.
	plausibleDomain: '',
	links: {
		github: 'https://github.com/WillNovus',
		linkedin: 'https://www.linkedin.com/in/will-gabriel-591341182/',
		x: 'https://x.com/WillNovus',
		chess: 'https://www.chess.com/member/will_novus',
		whatsapp: `https://wa.me/${WHATSAPP.replace(/\D/g, '')}`,
	},
} as const;

export const socials = [
	{ label: 'GitHub', href: SITE.links.github },
	{ label: 'LinkedIn', href: SITE.links.linkedin },
	{ label: 'X', href: SITE.links.x },
	{ label: 'Chess.com', href: SITE.links.chess },
] as const;

export const mailto = (subject = 'Hello Will') => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

import type { Game } from './chess';

/**
 * One of Will's own wins, rendered at build time. It stays on the board when Chess.com can't be
 * reached, or when there is no recent win to show.
 */
export const fallbackGame: Game = {
	pgn: '1. d4 e5 2. e3 Nc6 3. dxe5 Nxe5 4. Nf3 Ng6 5. Be2 Nf6 6. O-O Bc5 7. c4 d6 8. Nbd2 a6 9. Qc2 O-O 10. b3 Bd7 11. Bb2 Qc8 12. Rad1 Bf5 13. Bd3 Bxd3 14. Qxd3 Qg4 15. h3 Qe6 16. Qc3 Rae8 17. Rfe1 Qf5 18. Nf1 Re7 19. Ng3 Qd7 20. h4 Ng4 21. Qxg7# 1-0',
	url: 'https://www.chess.com/game/live/188774881128',
	endTime: 1796463298,
	timeClass: 'bullet',
	timeControl: '60',
	white: { name: 'will_novus', rating: 2122 },
	black: { name: 'jeFF-1104', rating: 2085 },
	side: 'w',
	ending: 'checkmated',
};

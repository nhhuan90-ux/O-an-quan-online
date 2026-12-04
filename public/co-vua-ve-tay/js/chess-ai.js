import { PIECE_VALUES, getAllLegalMoves, makeMove } from './chess-engine.js';

const PST_PAWN = [
  [0,  0,  0,  0,  0,  0,  0,  0],
  [50, 50, 50, 50, 50, 50, 50, 50],
  [10, 10, 20, 30, 30, 20, 10, 10],
  [5,  5, 10, 25, 25, 10,  5,  5],
  [0,  0,  0, 20, 20,  0,  0,  0],
  [5, -5,-10,  0,  0,-10, -5,  5],
  [5, 10, 10,-20,-20, 10, 10,  5],
  [0,  0,  0,  0,  0,  0,  0,  0],
];

const PST_KNIGHT = [
  [-50,-40,-30,-30,-30,-30,-40,-50],
  [-40,-20,  0,  0,  0,  0,-20,-40],
  [-30,  0, 10, 15, 15, 10,  0,-30],
  [-30,  5, 15, 20, 20, 15,  5,-30],
  [-30,  0, 15, 20, 20, 15,  0,-30],
  [-30,  5, 10, 15, 15, 10,  5,-30],
  [-40,-20,  0,  5,  5,  0,-20,-40],
  [-50,-40,-30,-30,-30,-30,-40,-50],
];

const PST_BISHOP = [
  [-20,-10,-10,-10,-10,-10,-10,-20],
  [-10,  0,  0,  0,  0,  0,  0,-10],
  [-10,  0,  5, 10, 10,  5,  0,-10],
  [-10,  5,  5, 10, 10,  5,  5,-10],
  [-10,  0, 10, 10, 10, 10,  0,-10],
  [-10, 10, 10, 10, 10, 10, 10,-10],
  [-10,  5,  0,  0,  0,  0,  5,-10],
  [-20,-10,-10,-10,-10,-10,-10,-20],
];

function evaluateBoard(state) {
  if (state.status === 'checkmate') {
    return state.winner === 'w' ? 999999 : -999999;
  }
  if (state.status === 'stalemate' || state.status === 'draw') return 0;

  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = state.board[r][c];
      if (!p) continue;
      const color = p[0];
      const type = p[1];
      const val = PIECE_VALUES[type];
      const row = color === 'w' ? r : 7 - r;
      let pst = 0;
      if (type === 'P') pst = PST_PAWN[row][c];
      else if (type === 'N') pst = PST_KNIGHT[row][c];
      else if (type === 'B') pst = PST_BISHOP[row][c];

      score += (color === 'w' ? 1 : -1) * (val + pst);
    }
  }
  return score;
}

function orderMoves(state, moves) {
  return moves.sort((a, b) => {
    const capA = state.board[a.toR][a.toC] ? 10 : 0;
    const capB = state.board[b.toR][b.toC] ? 10 : 0;
    const promoA = a.promo ? 8 : 0;
    const promoB = b.promo ? 8 : 0;
    return capB + promoB - (capA + promoA);
  });
}

function alphabeta(state, depth, alpha, beta, maximizing) {
  if (depth === 0 || state.status !== 'playing') {
    return evaluateBoard(state);
  }
  const moves = orderMoves(state, getAllLegalMoves(state));
  if (maximizing) {
    let maxEval = -Infinity;
    for (const m of moves) {
      const next = makeMove(state, m);
      const ev = alphabeta(next, depth - 1, alpha, beta, false);
      if (ev > maxEval) maxEval = ev;
      if (ev > alpha) alpha = ev;
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const m of moves) {
      const next = makeMove(state, m);
      const ev = alphabeta(next, depth - 1, alpha, beta, true);
      if (ev < minEval) minEval = ev;
      if (ev < beta) beta = ev;
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

export function chooseChessAIMove(state, difficulty = 'medium') {
  const moves = orderMoves(state, getAllLegalMoves(state));
  if (moves.length === 0) return null;

  if (difficulty === 'easy') {
    // Mix of random & shallow capture preference
    const pool = moves.slice(0, Math.min(6, moves.length));
    return pool[Math.floor(Math.random() * pool.length)];
  }

  const depth = difficulty === 'hard' ? 3 : 2;
  const maximizing = state.turn === 'w';
  let bestMove = moves[0];
  let bestScore = maximizing ? -Infinity : Infinity;

  for (const m of moves) {
    const next = makeMove(state, m);
    const score = alphabeta(next, depth - 1, -Infinity, Infinity, !maximizing) + (Math.random() - 0.5) * 3;
    if (maximizing ? score > bestScore : score < bestScore) {
      bestScore = score;
      bestMove = m;
    }
  }
  return bestMove;
}

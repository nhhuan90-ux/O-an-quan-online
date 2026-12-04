// Complete Standard Chess Rules Engine

export const PIECE_VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };

export function createInitialChessState() {
  const back = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
  const board = Array.from({ length: 8 }, () => Array(8).fill(null));
  for (let c = 0; c < 8; c++) {
    board[0][c] = 'b' + back[c];
    board[1][c] = 'bP';
    board[6][c] = 'wP';
    board[7][c] = 'w' + back[c];
  }
  return {
    board,
    turn: 'w',
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    ep: null, // { r, c }
    halfMove: 0,
    fullMove: 1,
    history: [],
    captured: { w: [], b: [] },
    status: 'playing', // 'playing' | 'checkmate' | 'stalemate' | 'draw'
    winner: null,
  };
}

export function cloneState(s) {
  return {
    board: s.board.map((row) => row.slice()),
    turn: s.turn,
    castling: { ...s.castling },
    ep: s.ep ? { ...s.ep } : null,
    halfMove: s.halfMove,
    fullMove: s.fullMove,
    history: s.history.slice(),
    captured: { w: s.captured.w.slice(), b: s.captured.b.slice() },
    status: s.status,
    winner: s.winner,
  };
}

function inBounds(r, c) {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

export function isSquareAttacked(board, r, c, byColor) {
  const enemy = byColor;
  // Pawns
  const pDir = enemy === 'w' ? 1 : -1;
  for (const dc of [-1, 1]) {
    const pr = r + pDir;
    const pc = c + dc;
    if (inBounds(pr, pc) && board[pr][pc] === enemy + 'P') return true;
  }
  // Knights
  const knightOffsets = [
    [-2, -1], [-2, 1], [-1, -2], [-1, 2],
    [1, -2], [1, 2], [2, -1], [2, 1],
  ];
  for (const [dr, dc] of knightOffsets) {
    const nr = r + dr, nc = c + dc;
    if (inBounds(nr, nc) && board[nr][nc] === enemy + 'N') return true;
  }
  // King
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const kr = r + dr, kc = c + dc;
      if (inBounds(kr, kc) && board[kr][kc] === enemy + 'K') return true;
    }
  }
  // Straight (Rook / Queen)
  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    let nr = r + dr, nc = c + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) {
        if (p[0] === enemy && (p[1] === 'R' || p[1] === 'Q')) return true;
        break;
      }
      nr += dr; nc += dc;
    }
  }
  // Diagonal (Bishop / Queen)
  for (const [dr, dc] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    let nr = r + dr, nc = c + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) {
        if (p[0] === enemy && (p[1] === 'B' || p[1] === 'Q')) return true;
        break;
      }
      nr += dr; nc += dc;
    }
  }
  return false;
}

export function findKing(board, color) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === color + 'K') return { r, c };
    }
  }
  return null;
}

export function isInCheck(board, color) {
  const k = findKing(board, color);
  if (!k) return false;
  return isSquareAttacked(board, k.r, k.c, color === 'w' ? 'b' : 'w');
}

function getPseudoMoves(state, r, c) {
  const p = state.board[r][c];
  if (!p) return [];
  const color = p[0];
  const type = p[1];
  const enemy = color === 'w' ? 'b' : 'w';
  const moves = [];

  if (type === 'P') {
    const dir = color === 'w' ? -1 : 1;
    const startRow = color === 'w' ? 6 : 1;
    const promoRow = color === 'w' ? 0 : 7;

    if (inBounds(r + dir, c) && !state.board[r + dir][c]) {
      if (r + dir === promoRow) {
        for (const pr of ['Q', 'R', 'B', 'N']) moves.push({ fromR: r, fromC: c, toR: r + dir, toC: c, promo: pr });
      } else {
        moves.push({ fromR: r, fromC: c, toR: r + dir, toC: c });
        if (r === startRow && !state.board[r + 2 * dir][c]) {
          moves.push({ fromR: r, fromC: c, toR: r + 2 * dir, toC: c, doublePawn: true });
        }
      }
    }
    for (const dc of [-1, 1]) {
      const nr = r + dir, nc = c + dc;
      if (!inBounds(nr, nc)) continue;
      const target = state.board[nr][nc];
      if (target && target[0] === enemy) {
        if (nr === promoRow) {
          for (const pr of ['Q', 'R', 'B', 'N']) moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, promo: pr });
        } else {
          moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
        }
      } else if (state.ep && state.ep.r === nr && state.ep.c === nc) {
        moves.push({ fromR: r, fromC: c, toR: nr, toC: nc, epCapture: true });
      }
    }
  } else if (type === 'N') {
    for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
      const nr = r + dr, nc = c + dc;
      if (inBounds(nr, nc) && (!state.board[nr][nc] || state.board[nr][nc][0] === enemy)) {
        moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
      }
    }
  } else if (type === 'K') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr, nc = c + dc;
        if (inBounds(nr, nc) && (!state.board[nr][nc] || state.board[nr][nc][0] === enemy)) {
          moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
        }
      }
    }
    // Castling
    const homeRow = color === 'w' ? 7 : 0;
    if (r === homeRow && c === 4 && !isInCheck(state.board, color)) {
      if (state.castling[color + 'K'] && !state.board[homeRow][5] && !state.board[homeRow][6] &&
          state.board[homeRow][7] === color + 'R' &&
          !isSquareAttacked(state.board, homeRow, 5, enemy) &&
          !isSquareAttacked(state.board, homeRow, 6, enemy)) {
        moves.push({ fromR: r, fromC: c, toR: homeRow, toC: 6, castle: 'K' });
      }
      if (state.castling[color + 'Q'] && !state.board[homeRow][3] && !state.board[homeRow][2] && !state.board[homeRow][1] &&
          state.board[homeRow][0] === color + 'R' &&
          !isSquareAttacked(state.board, homeRow, 3, enemy) &&
          !isSquareAttacked(state.board, homeRow, 2, enemy)) {
        moves.push({ fromR: r, fromC: c, toR: homeRow, toC: 2, castle: 'Q' });
      }
    }
  } else {
    const dirs =
      type === 'R'
        ? [[1, 0], [-1, 0], [0, 1], [0, -1]]
        : type === 'B'
        ? [[1, 1], [1, -1], [-1, 1], [-1, -1]]
        : [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    for (const [dr, dc] of dirs) {
      let nr = r + dr, nc = c + dc;
      while (inBounds(nr, nc)) {
        const target = state.board[nr][nc];
        if (!target) {
          moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
        } else {
          if (target[0] === enemy) moves.push({ fromR: r, fromC: c, toR: nr, toC: nc });
          break;
        }
        nr += dr; nc += dc;
      }
    }
  }
  return moves;
}

export function getLegalMovesForSquare(state, r, c) {
  const p = state.board[r][c];
  if (!p || p[0] !== state.turn) return [];
  const pseudo = getPseudoMoves(state, r, c);
  return pseudo.filter((m) => {
    const next = applyMoveRaw(state, m);
    return !isInCheck(next.board, p[0]);
  });
}

export function getAllLegalMoves(state) {
  const all = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (state.board[r][c] && state.board[r][c][0] === state.turn) {
        all.push(...getLegalMovesForSquare(state, r, c));
      }
    }
  }
  return all;
}

function applyMoveRaw(state, move) {
  const next = cloneState(state);
  const b = next.board;
  const piece = b[move.fromR][move.fromC];
  const color = piece[0];
  let captured = b[move.toR][move.toC];

  b[move.fromR][move.fromC] = null;
  if (move.epCapture) {
    const capRow = color === 'w' ? move.toR + 1 : move.toR - 1;
    captured = b[capRow][move.toC];
    b[capRow][move.toC] = null;
  }

  b[move.toR][move.toC] = move.promo ? color + move.promo : piece;

  if (move.castle === 'K') {
    b[move.toR][5] = b[move.toR][7];
    b[move.toR][7] = null;
  } else if (move.castle === 'Q') {
    b[move.toR][3] = b[move.toR][0];
    b[move.toR][0] = null;
  }

  // Castling rights update
  if (piece === 'wK') { next.castling.wK = false; next.castling.wQ = false; }
  if (piece === 'bK') { next.castling.bK = false; next.castling.bQ = false; }
  if (move.fromR === 7 && move.fromC === 0) next.castling.wQ = false;
  if (move.fromR === 7 && move.fromC === 7) next.castling.wK = false;
  if (move.fromR === 0 && move.fromC === 0) next.castling.bQ = false;
  if (move.fromR === 0 && move.fromC === 7) next.castling.bK = false;
  if (move.toR === 7 && move.toC === 0) next.castling.wQ = false;
  if (move.toR === 7 && move.toC === 7) next.castling.wK = false;
  if (move.toR === 0 && move.toC === 0) next.castling.bQ = false;
  if (move.toR === 0 && move.toC === 7) next.castling.bK = false;

  next.ep = move.doublePawn
    ? { r: (move.fromR + move.toR) / 2, c: move.fromC }
    : null;

  if (captured) {
    next.captured[color].push(captured);
  }
  next.turn = color === 'w' ? 'b' : 'w';
  if (color === 'b') next.fullMove++;
  next.halfMove = (piece[1] === 'P' || captured) ? 0 : next.halfMove + 1;

  return { ...next, lastCaptured: captured, movedPiece: piece };
}

function toAlgebraic(stateBefore, move, stateAfter, inCheckAfter, isMateAfter) {
  if (move.castle === 'K') return isMateAfter ? 'O-O#' : inCheckAfter ? 'O-O+' : 'O-O';
  if (move.castle === 'Q') return isMateAfter ? 'O-O-O#' : inCheckAfter ? 'O-O-O+' : 'O-O-O';
  const files = 'abcdefgh';
  const ranks = '87654321';
  const piece = stateBefore.board[move.fromR][move.fromC];
  const pChar = piece[1] === 'P' ? '' : piece[1];
  const cap = stateAfter.lastCaptured ? 'x' : '';
  const fromFile = piece[1] === 'P' && cap ? files[move.fromC] : '';
  const dest = files[move.toC] + ranks[move.toR];
  const promo = move.promo ? '=' + move.promo : '';
  const suffix = isMateAfter ? '#' : inCheckAfter ? '+' : '';
  return `${pChar}${fromFile}${cap}${dest}${promo}${suffix}`;
}

export function makeMove(state, move) {
  const next = applyMoveRaw(state, move);
  const legalAfter = getAllLegalMoves(next);
  const inChk = isInCheck(next.board, next.turn);

  if (legalAfter.length === 0) {
    if (inChk) {
      next.status = 'checkmate';
      next.winner = state.turn;
    } else {
      next.status = 'stalemate';
      next.winner = null;
    }
  } else if (next.halfMove >= 100) {
    next.status = 'draw';
    next.winner = null;
  }

  const san = toAlgebraic(state, move, next, inChk, next.status === 'checkmate');
  next.history.push({ ...move, san, captured: next.lastCaptured, piece: next.movedPiece });
  return next;
}

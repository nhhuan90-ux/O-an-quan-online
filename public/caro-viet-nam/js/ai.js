import { DIRECTIONS, cellKey, checkWin } from './rules.js';

function getCandidates(board, moves, originCol, originRow) {
  if (moves.length === 0) {
    return [{ col: originCol, row: originRow }];
  }

  const candidateSet = new Set();
  const candidates = [];

  for (const m of moves) {
    for (let dx = -2; dx <= 2; dx++) {
      for (let dy = -2; dy <= 2; dy++) {
        if (dx === 0 && dy === 0) continue;
        const c = m.col + dx;
        const r = m.row + dy;
        const k = cellKey(c, r);
        if (!board.has(k) && !candidateSet.has(k)) {
          candidateSet.add(k);
          candidates.push({ col: c, row: r });
        }
      }
    }
  }
  return candidates;
}

function evaluateLineAt(board, col, row, dx, dy, player) {
  const opponent = player === 'X' ? 'O' : 'X';

  // Count contiguous pieces in both directions
  let count = 1;
  let c1 = col - dx;
  let r1 = row - dy;
  while (board.get(cellKey(c1, r1)) === player) {
    count++;
    c1 -= dx;
    r1 -= dy;
  }
  const end1 = board.get(cellKey(c1, r1));
  const blocked1 = end1 === opponent;

  let c2 = col + dx;
  let r2 = row + dy;
  while (board.get(cellKey(c2, r2)) === player) {
    count++;
    c2 += dx;
    r2 += dy;
  }
  const end2 = board.get(cellKey(c2, r2));
  const blocked2 = end2 === opponent;

  const blocked = (blocked1 ? 1 : 0) + (blocked2 ? 1 : 0);

  // Check for 1-cell gap extension (e.g. XX_X -> XXXX)
  let gapBonus = 0;
  if (!blocked1 && end1 === undefined) {
    let g1 = 0;
    let gc = c1 - dx;
    let gr = r1 - dy;
    while (board.get(cellKey(gc, gr)) === player) {
      g1++;
      gc -= dx;
      gr -= dy;
    }
    if (g1 > 0) {
      const gBlocked = board.get(cellKey(gc, gr)) === opponent ? 1 : 0;
      if (count + g1 >= 3 && gBlocked + (blocked2 ? 1 : 0) === 0) {
        gapBonus += 2500;
      } else if (count + g1 >= 4 && gBlocked + (blocked2 ? 1 : 0) <= 1) {
        gapBonus += 1800;
      } else {
        gapBonus += g1 * 120;
      }
    }
  }
  if (!blocked2 && end2 === undefined) {
    let g2 = 0;
    let gc = c2 + dx;
    let gr = r2 + dy;
    while (board.get(cellKey(gc, gr)) === player) {
      g2++;
      gc += dx;
      gr += dy;
    }
    if (g2 > 0) {
      const gBlocked = board.get(cellKey(gc, gr)) === opponent ? 1 : 0;
      if (count + g2 >= 3 && gBlocked + (blocked1 ? 1 : 0) === 0) {
        gapBonus += 2500;
      } else if (count + g2 >= 4 && gBlocked + (blocked1 ? 1 : 0) <= 1) {
        gapBonus += 1800;
      } else {
        gapBonus += g2 * 120;
      }
    }
  }

  // Vietnamese Caro scoring (4 open = win, 5 half-blocked = win, 2-blocked = 0)
  if (blocked === 2) return 0;

  if (count >= 5) return 1000000;
  if (count === 4) {
    return blocked === 0 ? 1000000 : 80000; // 4 open = win; 4 half-blocked = 1 move from 5-win!
  }
  if (count === 3) {
    return (blocked === 0 ? 18000 : 1200) + gapBonus; // Open 3 is an unstoppable threat next turn!
  }
  if (count === 2) {
    return (blocked === 0 ? 600 : 100) + gapBonus;
  }
  return (blocked === 0 ? 30 : 5) + gapBonus;
}

function scorePosition(board, col, row, aiPlayer, humanPlayer) {
  let attack = 0;
  let defense = 0;

  for (const [dx, dy] of DIRECTIONS) {
    attack += evaluateLineAt(board, col, row, dx, dy, aiPlayer);
    defense += evaluateLineAt(board, col, row, dx, dy, humanPlayer);
  }

  // Slightly favor attack when equal, but prioritize blocking fatal threats
  return attack * 1.15 + defense;
}

export function chooseAIMove(board, moves, aiPlayer, difficulty = 'hard', originCol = 0, originRow = 0) {
  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';
  const candidates = getCandidates(board, moves, originCol, originRow);
  if (candidates.length === 0) return { col: originCol, row: originRow };

  // 1. Immediate win for AI
  for (const cand of candidates) {
    board.set(cellKey(cand.col, cand.row), aiPlayer);
    const win = checkWin(board, cand.col, cand.row, aiPlayer);
    board.delete(cellKey(cand.col, cand.row));
    if (win) return cand;
  }

  // 2. Must block immediate win for Human
  for (const cand of candidates) {
    board.set(cellKey(cand.col, cand.row), humanPlayer);
    const win = checkWin(board, cand.col, cand.row, humanPlayer);
    board.delete(cellKey(cand.col, cand.row));
    if (win) return cand;
  }

  // 3. Score all candidates
  const scored = candidates.map((cand) => ({
    ...cand,
    score: scorePosition(board, cand.col, cand.row, aiPlayer, humanPlayer) + Math.random() * 4,
  }));
  scored.sort((a, b) => b.score - a.score);

  if (difficulty === 'easy') {
    const pool = scored.slice(0, Math.min(5, scored.length));
    return pool[Math.floor(Math.random() * pool.length)];
  }

  if (difficulty === 'medium') {
    const pool = scored.slice(0, Math.min(2, scored.length));
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // Hard: 2-ply lookahead on top 8 candidates to avoid traps & find double threats
  const top = scored.slice(0, Math.min(8, scored.length));
  let bestMove = top[0];
  let bestEval = -Infinity;

  for (const cand of top) {
    const k = cellKey(cand.col, cand.row);
    board.set(k, aiPlayer);

    // Check if human has an unblocked 3 or 4 after this move
    let maxHumanReply = 0;
    const replyCands = getCandidates(board, [...moves, cand], originCol, originRow);
    for (const rc of replyCands) {
      const rk = cellKey(rc.col, rc.row);
      board.set(rk, humanPlayer);
      if (checkWin(board, rc.col, rc.row, humanPlayer)) {
        maxHumanReply = 900000;
        board.delete(rk);
        break;
      }
      const rScore = scorePosition(board, rc.col, rc.row, humanPlayer, aiPlayer);
      if (rScore > maxHumanReply) maxHumanReply = rScore;
      board.delete(rk);
    }

    board.delete(k);
    const netEval = cand.score - maxHumanReply * 0.65;
    if (netEval > bestEval) {
      bestEval = netEval;
      bestMove = cand;
    }
  }

  return bestMove;
}

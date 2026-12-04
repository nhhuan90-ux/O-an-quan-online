// Vietnamese Caro Rules Engine
// Rule:
// - 4 in a row with 0 blocked ends -> WIN
// - 5+ in a row with <= 1 blocked end -> WIN
// - Blocked on both ends (2 blocked ends) -> NOT a win

export const DIRECTIONS = [
  [1, 0],  // Horizontal
  [0, 1],  // Vertical
  [1, 1],  // Main diagonal
  [1, -1], // Anti-diagonal
];

export function cellKey(col, row) {
  return `${col},${row}`;
}

export function checkWin(board, col, row, player) {
  const opponent = player === 'X' ? 'O' : 'X';

  for (const [dx, dy] of DIRECTIONS) {
    let startCol = col;
    let startRow = row;
    let endCol = col;
    let endRow = row;
    let count = 1;

    // Walk backward
    while (board.get(cellKey(startCol - dx, startRow - dy)) === player) {
      startCol -= dx;
      startRow -= dy;
      count++;
    }

    // Walk forward
    while (board.get(cellKey(endCol + dx, endRow + dy)) === player) {
      endCol += dx;
      endRow += dy;
      count++;
    }

    const before = board.get(cellKey(startCol - dx, startRow - dy));
    const after = board.get(cellKey(endCol + dx, endRow + dy));
    const blockedCount = (before === opponent ? 1 : 0) + (after === opponent ? 1 : 0);

    const isWin =
      (count === 4 && blockedCount === 0) ||
      (count >= 5 && blockedCount <= 1);

    if (isWin) {
      return {
        winner: player,
        line: { startCol, startRow, endCol, endRow, dx, dy, count },
      };
    }
  }

  return null;
}

export function getMovesBounds(moves) {
  if (!moves || moves.length === 0) {
    return { minCol: 0, maxCol: 0, minRow: 0, maxRow: 0 };
  }
  let minCol = Infinity;
  let maxCol = -Infinity;
  let minRow = Infinity;
  let maxRow = -Infinity;
  for (const m of moves) {
    if (m.col < minCol) minCol = m.col;
    if (m.col > maxCol) maxCol = m.col;
    if (m.row < minRow) minRow = m.row;
    if (m.row > maxRow) maxRow = m.row;
  }
  return { minCol, maxCol, minRow, maxRow };
}

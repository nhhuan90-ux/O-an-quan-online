import { cellKey, checkWin, getMovesBounds } from './rules.js';
import { chooseAIMove } from './ai.js';
import { CaroRenderer, CELL_SIZE } from './renderer.js?v=2';
import { CaroNetwork } from './network.js';
import { sound } from './sound.js';

const canvas = document.getElementById('caro-canvas');
const renderer = new CaroRenderer(canvas);

// DOM Elements
const modeBadge = document.getElementById('mode-badge');
const pillX = document.getElementById('pill-x');
const pillO = document.getElementById('pill-o');
const labelX = document.getElementById('label-x');
const labelO = document.getElementById('label-o');
const scoreXEl = document.getElementById('score-x');
const scoreOEl = document.getElementById('score-o');
const zoomLabel = document.getElementById('zoom-label');
const gamesCountEl = document.getElementById('games-count');

const onlineBanner = document.getElementById('online-banner');
const onlineStatusText = document.getElementById('online-status-text');
const btnCancelOnline = document.getElementById('btn-cancel-online');

const winModal = document.getElementById('win-modal');
const winBadge = document.getElementById('win-badge');
const winTitle = document.getElementById('win-title');
const winSubtitle = document.getElementById('win-subtitle');
const rematchWaitNote = document.getElementById('rematch-wait-note');
const btnNewAdjacent = document.getElementById('btn-new-adjacent');
const btnReviewBoard = document.getElementById('btn-review-board');

const modeModal = document.getElementById('mode-modal');
const btnModes = document.getElementById('btn-modes');
const btnCloseMode = document.getElementById('btn-close-mode');
const btnStartAI = document.getElementById('btn-start-ai');
const btnStartLocal = document.getElementById('btn-start-local');
const btnStartRandom = document.getElementById('btn-start-random');
const btnCreateRoom = document.getElementById('btn-create-room');
const btnJoinRoom = document.getElementById('btn-join-room');
const inputRoomCode = document.getElementById('input-room-code');
const inviteBox = document.getElementById('invite-box');
const inviteCodeEl = document.getElementById('invite-code');
const inviteLinkInput = document.getElementById('invite-link-input');
const btnCopyLink = document.getElementById('btn-copy-link');
const modeError = document.getElementById('mode-error');

const rulesModal = document.getElementById('rules-modal');
const btnRules = document.getElementById('btn-rules');
const btnCloseRules = document.getElementById('btn-close-rules');
const btnOkRules = document.getElementById('btn-ok-rules');
const btnSound = document.getElementById('btn-sound');

const btnZoomIn = document.getElementById('btn-zoom-in');
const btnZoomOut = document.getElementById('btn-zoom-out');
const btnRecenter = document.getElementById('btn-recenter');

// ============================================================================
// Application State
// ============================================================================
const state = {
  mode: 'ai', // 'ai' | 'local' | 'random' | 'invite'
  aiDifficulty: 'hard',
  mySymbol: 'X', // Used in online & ai modes
  activePlayer: 'X',
  scores: { X: 0, O: 0 },
  games: [], // Finished games kept on the infinite paper
  currentGame: null,
  hoverCell: null,
  isPanning: false,
  spacePressed: false,
  aiThinking: false,
  onlineReady: false,
  camera: {
    x: 0.5 * CELL_SIZE,
    y: 0.5 * CELL_SIZE,
    zoom: 1,
    targetX: null,
    targetY: null,
    targetZoom: null,
  },
};

function createGame(originCol = 0, originRow = 0) {
  return {
    originCol,
    originRow,
    board: new Map(),
    moves: [],
    finished: false,
    winner: null,
    winLine: null,
    winAnimProgress: 0,
    circleAnimProgress: 0,
    renderOffsetX: 0,
    renderOffsetY: 0,
  };
}

state.currentGame = createGame(0, 0);

// Global cell occupation check across current + past games
function isCellOccupied(col, row) {
  const k = cellKey(col, row);
  if (state.currentGame.board.has(k)) return true;
  for (const g of state.games) {
    if (g.board.has(k)) return true;
  }
  return false;
}

function shiftFinishedGame(g, dCol, dRow) {
  if (dCol === 0 && dRow === 0) return;
  g.originCol += dCol;
  g.originRow += dRow;
  g.board.clear();
  for (const m of g.moves) {
    m.col += dCol;
    m.row += dRow;
    g.board.set(cellKey(m.col, m.row), m.player);
  }
  if (g.winLine) {
    g.winLine.startCol += dCol;
    g.winLine.startRow += dRow;
    g.winLine.endCol += dCol;
    g.winLine.endRow += dRow;
  }
  g.renderOffsetX = (g.renderOffsetX || 0) - dCol * CELL_SIZE;
  g.renderOffsetY = (g.renderOffsetY || 0) - dRow * CELL_SIZE;
}

// Auto-expand play space: push finished games outward if active game approaches them
function expandPlaySpaceAround(col, row) {
  const BUFFER = 3;
  // Iterative pass (up to 4) to handle cascading pushes between finished games
  for (let pass = 0; pass < 4; pass++) {
    let anyMoved = false;
    for (let i = 0; i < state.games.length; i++) {
      const g = state.games[i];
      if (!g.moves || g.moves.length === 0) continue;
      const b = getMovesBounds(g.moves);

      if (
        col >= b.minCol - BUFFER &&
        col <= b.maxCol + BUFFER &&
        row >= b.minRow - BUFFER &&
        row <= b.maxRow + BUFFER
      ) {
        // Compute minimal shift in each of 4 directions to clear the buffer
        const shiftRight = col - (b.minCol - BUFFER - 1); // > 0
        const shiftLeft = (b.maxCol + BUFFER + 1) - col;  // > 0
        const shiftDown = row - (b.minRow - BUFFER - 1);  // > 0
        const shiftUp = (b.maxRow + BUFFER + 1) - row;    // > 0

        const options = [
          { dCol: shiftRight, dRow: 0, dist: shiftRight },
          { dCol: -shiftLeft, dRow: 0, dist: shiftLeft },
          { dCol: 0, dRow: shiftDown, dist: shiftDown },
          { dCol: 0, dRow: -shiftUp, dist: shiftUp },
        ];
        options.sort((a, bOpt) => a.dist - bOpt.dist);
        const best = options[0];
        shiftFinishedGame(g, best.dCol, best.dRow);
        anyMoved = true;
      }
    }
    if (!anyMoved) break;
  }
}

function canHumanInteract() {
  if (!state.currentGame) return false;
  if (state.aiThinking) return false;
  if (state.currentGame.finished) {
    // In local or AI mode, clicking any empty cell immediately starts the next game
    return state.mode === 'local' || state.mode === 'ai';
  }
  if (state.mode === 'ai') {
    return state.activePlayer === state.mySymbol;
  }
  if (state.mode === 'random' || state.mode === 'invite') {
    return state.onlineReady && state.activePlayer === state.mySymbol;
  }
  return true; // local
}

function updateHUD() {
  scoreXEl.textContent = state.scores.X;
  scoreOEl.textContent = state.scores.O;
  gamesCountEl.textContent = `Ván #${state.games.length + 1}`;
  zoomLabel.textContent = `${Math.round(state.camera.zoom * 100)}%`;

  pillX.classList.toggle('active', state.activePlayer === 'X' && !state.currentGame.finished);
  pillO.classList.toggle('active', state.activePlayer === 'O' && !state.currentGame.finished);

  if (state.mode === 'ai') {
    const diffName = state.aiDifficulty === 'easy' ? 'Dễ' : state.aiDifficulty === 'medium' ? 'Vừa' : 'Khó';
    modeBadge.textContent = `Chơi với máy (${diffName})`;
    labelX.textContent = 'Bạn (X)';
    labelO.textContent = 'Máy (O)';
  } else if (state.mode === 'local') {
    modeBadge.textContent = 'Chơi Local (2 người)';
    labelX.textContent = 'Người chơi X';
    labelO.textContent = 'Người chơi O';
  } else {
    modeBadge.textContent = state.mode === 'random' ? 'Online: Ghép ngẫu nhiên' : 'Online: Mời bạn bè';
    if (state.mySymbol === 'X') {
      labelX.textContent = 'Bạn (X)';
      labelO.textContent = 'Đối thủ (O)';
    } else {
      labelX.textContent = 'Đối thủ (X)';
      labelO.textContent = 'Bạn (O)';
    }
  }
}

// ============================================================================
// Move Execution & Win Handling
// ============================================================================
function placeMove(col, row, player) {
  const game = state.currentGame;
  if (!game || game.finished) return false;
  if (isCellOccupied(col, row)) return false;

  // Auto-expand play space if this move approaches any finished game
  expandPlaySpaceAround(col, row);

  game.board.set(cellKey(col, row), player);
  game.moves.push({
    col,
    row,
    player,
    animProgress: 0,
  });

  sound.playPenStroke(player === 'X');

  const win = checkWin(game.board, col, row, player);
  if (win) {
    game.finished = true;
    game.winner = win.winner;
    game.winLine = win.line;
    state.scores[win.winner]++;
    sound.playWin();

    const reason =
      win.line.count === 4
        ? '4 ô liên tiếp không bị chặn'
        : `${win.line.count} ô liên tiếp (chặn tối đa 1 đầu)`;

    setTimeout(() => {
      if (state.currentGame === game && game.finished) {
        showWinModal(win.winner, reason);
      }
    }, 650);
  } else {
    state.activePlayer = player === 'X' ? 'O' : 'X';
  }

  updateHUD();
  return true;
}

function showWinModal(winner, reason) {
  winBadge.textContent = winner === 'X' ? '💙🏆' : '❤️🏆';
  if (state.mode === 'ai') {
    winTitle.textContent = winner === state.mySymbol ? 'Bạn đã chiến thắng!' : 'Máy đã chiến thắng!';
  } else if (state.mode === 'random' || state.mode === 'invite') {
    winTitle.textContent = winner === state.mySymbol ? 'Bạn đã chiến thắng!' : 'Đối thủ đã chiến thắng!';
  } else {
    winTitle.textContent = `Người chơi ${winner} (${winner === 'X' ? 'Bút Xanh' : 'Bút Đỏ'}) thắng!`;
  }
  winSubtitle.textContent = reason;
  rematchWaitNote.classList.add('hidden');
  btnNewAdjacent.disabled = false;
  winModal.classList.remove('hidden');
}

function moveToNextAdjacentGame() {
  winModal.classList.add('hidden');

  const prev = state.currentGame;
  let nextOriginCol = 0;
  let nextOriginRow = 0;

  if (prev && prev.moves.length > 0) {
    prev.finished = true;
    prev.winAnimProgress = 1;
    prev.circleAnimProgress = 1;
    state.games.push(prev);

    const b = getMovesBounds(prev.moves);
    nextOriginCol = b.maxCol + 14;
    nextOriginRow = Math.round((b.minRow + b.maxRow) / 2);
  }

  state.currentGame = createGame(nextOriginCol, nextOriginRow);
  state.activePlayer = 'X';
  state.aiThinking = false;

  // Smoothly pan camera to the adjacent empty area
  state.camera.targetX = (nextOriginCol + 0.5) * CELL_SIZE;
  state.camera.targetY = (nextOriginRow + 0.5) * CELL_SIZE;
  state.camera.targetZoom = 1;

  updateHUD();
}

function triggerAIMove() {
  if (state.mode !== 'ai') return;
  if (state.currentGame.finished) return;
  if (state.activePlayer === state.mySymbol) return;

  state.aiThinking = true;
  setTimeout(() => {
    if (state.mode !== 'ai' || state.currentGame.finished) {
      state.aiThinking = false;
      return;
    }
    const aiSym = state.mySymbol === 'X' ? 'O' : 'X';
    const move = chooseAIMove(
      state.currentGame.board,
      state.currentGame.moves,
      aiSym,
      state.aiDifficulty,
      state.currentGame.originCol,
      state.currentGame.originRow
    );
    state.aiThinking = false;
    placeMove(move.col, move.row, aiSym);
  }, 340);
}

// ============================================================================
// WebSocket Multiplayer
// ============================================================================
const network = new CaroNetwork((msg) => {
  switch (msg.type) {
    case 'waiting_random':
      onlineStatusText.textContent = 'Đang tìm đối thủ ngẫu nhiên...';
      onlineBanner.classList.remove('hidden');
      modeModal.classList.add('hidden');
      break;

    case 'room_created':
      inviteCodeEl.textContent = msg.roomId;
      const inviteUrl = `${location.origin}${location.pathname}?room=${msg.roomId}`;
      inviteLinkInput.value = inviteUrl;
      inviteBox.classList.remove('hidden');
      modeError.classList.add('hidden');
      onlineStatusText.textContent = `Đang chờ bạn bè vào phòng ${msg.roomId}...`;
      onlineBanner.classList.remove('hidden');
      break;

    case 'room_error':
      modeError.textContent = msg.message;
      modeError.classList.remove('hidden');
      break;

    case 'matched':
      state.mode = msg.mode === 'random' ? 'random' : 'invite';
      state.mySymbol = msg.symbol;
      state.onlineReady = true;
      state.scores = { X: 0, O: 0 };
      if (state.currentGame.moves.length > 0) {
        moveToNextAdjacentGame();
      } else {
        state.activePlayer = 'X';
      }
      modeModal.classList.add('hidden');
      inviteBox.classList.add('hidden');
      onlineStatusText.textContent = `Đã kết nối phòng ${msg.roomId} • Bạn là ${msg.symbol}`;
      onlineBanner.classList.remove('hidden');
      updateHUD();
      break;

    case 'opponent_move':
      if (state.currentGame && !state.currentGame.finished) {
        placeMove(msg.col, msg.row, msg.symbol);
      }
      break;

    case 'opponent_wants_new_game':
      if (!winModal.classList.contains('hidden')) {
        rematchWaitNote.textContent = 'Đối thủ muốn chơi ván mới bên cạnh! Nhấn nút bên dưới để bắt đầu.';
        rematchWaitNote.classList.remove('hidden');
      }
      break;

    case 'new_game_start':
      state.mySymbol = msg.symbol;
      moveToNextAdjacentGame();
      onlineStatusText.textContent = `Ván mới • Bạn là ${msg.symbol}`;
      break;

    case 'opponent_left':
      state.onlineReady = false;
      onlineStatusText.textContent = 'Đối thủ đã rời phòng.';
      winModal.classList.add('hidden');
      break;

    case 'disconnected':
      if (state.mode === 'random' || state.mode === 'invite') {
        state.onlineReady = false;
        onlineStatusText.textContent = 'Mất kết nối máy chủ.';
      }
      break;
  }
});

// ============================================================================
// Canvas Input: Unified Pointer Events (Click/Tap, 2-Finger Pinch-Zoom & Pan)
// ============================================================================
let panLastX = 0;
let panLastY = 0;
const activeTouchPointers = new Map();
const touchState = {
  mode: 'none', // 'none' | 'tap_candidate' | 'pinch_pan'
  tapStartX: 0,
  tapStartY: 0,
  tapMoved: false,
  pinchDist: 0,
  pinchMidX: 0,
  pinchMidY: 0,
};

function toCanvasPoint(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: clientX - rect.left,
    y: clientY - rect.top,
  };
}

function getPairMetrics(p1, p2) {
  return {
    dist: Math.hypot(p2.x - p1.x, p2.y - p1.y),
    midX: (p1.x + p2.x) / 2,
    midY: (p1.y + p2.y) / 2,
  };
}

function handleBoardTap(canvasX, canvasY) {
  if (!canHumanInteract()) return;
  const cell = renderer.screenToCell(canvasX, canvasY, state.camera);
  if (isCellOccupied(cell.col, cell.row)) return;

  // If current game is finished (local/ai), clicking an empty cell starts the next game right there!
  if (state.currentGame.finished) {
    winModal.classList.add('hidden');
    const prev = state.currentGame;
    prev.winAnimProgress = 1;
    prev.circleAnimProgress = 1;
    state.games.push(prev);

    state.currentGame = createGame(cell.col, cell.row);
    state.activePlayer = 'X';
    state.aiThinking = false;
    updateHUD();
  }

  const playedSym = state.activePlayer;
  if (placeMove(cell.col, cell.row, playedSym)) {
    if (state.mode === 'ai' && !state.currentGame.finished) {
      triggerAIMove();
    } else if (state.mode === 'random' || state.mode === 'invite') {
      network.sendMove(cell.col, cell.row);
    }
  }
}

canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse') {
    if (e.button === 1 || (e.button === 0 && state.spacePressed)) {
      e.preventDefault();
      state.isPanning = true;
      state.camera.targetX = null;
      state.camera.targetY = null;
      panLastX = e.clientX;
      panLastY = e.clientY;
      canvas.classList.add('panning');
      return;
    }

    if (e.button === 0) {
      const pt = toCanvasPoint(e.clientX, e.clientY);
      handleBoardTap(pt.x, pt.y);
    }
    return;
  }

  // Touch / stylus pointer handling
  e.preventDefault();
  try {
    canvas.setPointerCapture(e.pointerId);
  } catch {
    // ignore if synthetic pointer
  }
  const pt = toCanvasPoint(e.clientX, e.clientY);
  activeTouchPointers.set(e.pointerId, pt);
  state.hoverCell = null;

  if (activeTouchPointers.size === 1 && touchState.mode === 'none') {
    touchState.mode = 'tap_candidate';
    touchState.tapStartX = pt.x;
    touchState.tapStartY = pt.y;
    touchState.tapMoved = false;
  } else if (activeTouchPointers.size >= 2) {
    const pts = [...activeTouchPointers.values()];
    const m = getPairMetrics(pts[0], pts[1]);
    touchState.mode = 'pinch_pan';
    state.isPanning = true;
    state.camera.targetX = null;
    state.camera.targetY = null;
    state.camera.targetZoom = null;
    touchState.pinchDist = m.dist;
    touchState.pinchMidX = m.midX;
    touchState.pinchMidY = m.midY;
  }
});

window.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') {
    if (state.isPanning) {
      const dx = e.clientX - panLastX;
      const dy = e.clientY - panLastY;
      panLastX = e.clientX;
      panLastY = e.clientY;
      state.camera.x -= dx / state.camera.zoom;
      state.camera.y -= dy / state.camera.zoom;
      return;
    }

    const pt = toCanvasPoint(e.clientX, e.clientY);
    const cell = renderer.screenToCell(pt.x, pt.y, state.camera);
    state.hoverCell = isCellOccupied(cell.col, cell.row) ? null : cell;
    return;
  }

  if (!activeTouchPointers.has(e.pointerId)) return;
  const pt = toCanvasPoint(e.clientX, e.clientY);
  activeTouchPointers.set(e.pointerId, pt);

  if (activeTouchPointers.size >= 2) {
    const pts = [...activeTouchPointers.values()];
    const m = getPairMetrics(pts[0], pts[1]);
    if (touchState.mode !== 'pinch_pan' || touchState.pinchDist === 0) {
      touchState.mode = 'pinch_pan';
      state.isPanning = true;
      state.camera.targetX = null;
      state.camera.targetY = null;
      state.camera.targetZoom = null;
      touchState.pinchDist = m.dist;
      touchState.pinchMidX = m.midX;
      touchState.pinchMidY = m.midY;
      return;
    }

    const worldBefore = renderer.screenToWorld(
      touchState.pinchMidX,
      touchState.pinchMidY,
      state.camera
    );
    if (touchState.pinchDist > 4 && m.dist > 4) {
      const scale = m.dist / touchState.pinchDist;
      state.camera.zoom = Math.max(0.18, Math.min(2.6, state.camera.zoom * scale));
    }
    const worldAfter = renderer.screenToWorld(m.midX, m.midY, state.camera);
    state.camera.x += worldBefore.x - worldAfter.x;
    state.camera.y += worldBefore.y - worldAfter.y;
    touchState.pinchDist = m.dist;
    touchState.pinchMidX = m.midX;
    touchState.pinchMidY = m.midY;
    zoomLabel.textContent = `${Math.round(state.camera.zoom * 100)}%`;
  } else if (activeTouchPointers.size === 1 && touchState.mode === 'tap_candidate') {
    const moved = Math.hypot(pt.x - touchState.tapStartX, pt.y - touchState.tapStartY);
    if (moved > 12) {
      touchState.tapMoved = true;
    }
  }
});

function handlePointerEnd(e) {
  if (e.pointerType === 'mouse') {
    if (e.button === 1 || state.isPanning) {
      state.isPanning = false;
      canvas.classList.remove('panning');
    }
    return;
  }

  if (!activeTouchPointers.has(e.pointerId)) return;
  const lastPt = toCanvasPoint(e.clientX, e.clientY);
  activeTouchPointers.delete(e.pointerId);

  if (activeTouchPointers.size === 0) {
    if (e.type === 'pointerup' && touchState.mode === 'tap_candidate' && !touchState.tapMoved) {
      handleBoardTap(lastPt.x, lastPt.y);
    }
    touchState.mode = 'none';
    touchState.pinchDist = 0;
    state.isPanning = false;
  } else if (activeTouchPointers.size === 1 && touchState.mode === 'pinch_pan') {
    // Wait until all fingers lift before resetting, so releasing 1 finger never places a move
    touchState.mode = 'pinch_pan';
    touchState.pinchDist = 0;
  }
}

window.addEventListener('pointerup', handlePointerEnd);
window.addEventListener('pointercancel', handlePointerEnd);

// Prevent browser native pinch-zoom / scrolling while interacting with canvas
canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });

// Prevent browser middle-click auto-scroll icon
canvas.addEventListener('auxclick', (e) => {
  if (e.button === 1) e.preventDefault();
});

canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    state.camera.targetZoom = null;
    const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
    const oldZoom = state.camera.zoom;
    const newZoom = Math.max(0.18, Math.min(2.6, oldZoom * zoomFactor));

    // Zoom anchored at mouse cursor
    const worldBefore = renderer.screenToWorld(e.clientX, e.clientY, state.camera);
    state.camera.zoom = newZoom;
    const worldAfter = renderer.screenToWorld(e.clientX, e.clientY, state.camera);

    state.camera.x += worldBefore.x - worldAfter.x;
    state.camera.y += worldBefore.y - worldAfter.y;
    zoomLabel.textContent = `${Math.round(state.camera.zoom * 100)}%`;
  },
  { passive: false }
);

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT') {
    state.spacePressed = true;
  }
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'Space') {
    state.spacePressed = false;
  }
});

// ============================================================================
// UI Buttons & Modals
// ============================================================================
btnZoomIn.addEventListener('click', () => {
  state.camera.zoom = Math.min(2.6, state.camera.zoom * 1.25);
  zoomLabel.textContent = `${Math.round(state.camera.zoom * 100)}%`;
});

btnZoomOut.addEventListener('click', () => {
  state.camera.zoom = Math.max(0.18, state.camera.zoom * 0.8);
  zoomLabel.textContent = `${Math.round(state.camera.zoom * 100)}%`;
});

btnRecenter.addEventListener('click', () => {
  const g = state.currentGame;
  if (g.moves.length > 0) {
    const b = getMovesBounds(g.moves);
    state.camera.targetX = ((b.minCol + b.maxCol + 1) / 2) * CELL_SIZE;
    state.camera.targetY = ((b.minRow + b.maxRow + 1) / 2) * CELL_SIZE;
  } else {
    state.camera.targetX = (g.originCol + 0.5) * CELL_SIZE;
    state.camera.targetY = (g.originRow + 0.5) * CELL_SIZE;
  }
  state.camera.targetZoom = 1;
});

btnNewAdjacent.addEventListener('click', () => {
  if (state.mode === 'random' || state.mode === 'invite') {
    network.requestNewGame();
    rematchWaitNote.textContent = 'Đã gửi yêu cầu ván mới, đang chờ đối thủ...';
    rematchWaitNote.classList.remove('hidden');
    btnNewAdjacent.disabled = true;
  } else {
    moveToNextAdjacentGame();
  }
});

btnReviewBoard.addEventListener('click', () => {
  winModal.classList.add('hidden');
});

btnModes.addEventListener('click', () => {
  modeError.classList.add('hidden');
  modeModal.classList.remove('hidden');
});

btnCloseMode.addEventListener('click', () => {
  modeModal.classList.add('hidden');
});

document.querySelectorAll('.ai-diff').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ai-diff').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.aiDifficulty = btn.dataset.diff;
  });
});

btnStartAI.addEventListener('click', () => {
  network.leaveRoom();
  onlineBanner.classList.add('hidden');
  state.mode = 'ai';
  state.mySymbol = 'X';
  state.scores = { X: 0, O: 0 };
  if (state.currentGame.moves.length > 0) {
    moveToNextAdjacentGame();
  } else {
    state.activePlayer = 'X';
  }
  modeModal.classList.add('hidden');
  updateHUD();
});

btnStartLocal.addEventListener('click', () => {
  network.leaveRoom();
  onlineBanner.classList.add('hidden');
  state.mode = 'local';
  state.scores = { X: 0, O: 0 };
  if (state.currentGame.moves.length > 0) {
    moveToNextAdjacentGame();
  } else {
    state.activePlayer = 'X';
  }
  modeModal.classList.add('hidden');
  updateHUD();
});

btnStartRandom.addEventListener('click', async () => {
  modeError.classList.add('hidden');
  try {
    await network.connect();
    network.findRandom();
  } catch {
    modeError.textContent = 'Không thể kết nối máy chủ WebSocket.';
    modeError.classList.remove('hidden');
  }
});

btnCreateRoom.addEventListener('click', async () => {
  modeError.classList.add('hidden');
  try {
    await network.connect();
    network.createRoom();
  } catch {
    modeError.textContent = 'Không thể kết nối máy chủ WebSocket.';
    modeError.classList.remove('hidden');
  }
});

btnJoinRoom.addEventListener('click', async () => {
  const code = inputRoomCode.value.trim().toUpperCase();
  if (!code) {
    modeError.textContent = 'Vui lòng nhập mã phòng.';
    modeError.classList.remove('hidden');
    return;
  }
  modeError.classList.add('hidden');
  try {
    await network.connect();
    network.joinRoom(code);
  } catch {
    modeError.textContent = 'Không thể kết nối máy chủ WebSocket.';
    modeError.classList.remove('hidden');
  }
});

btnCopyLink.addEventListener('click', () => {
  navigator.clipboard.writeText(inviteLinkInput.value).then(() => {
    btnCopyLink.textContent = '✅ Đã chép';
    setTimeout(() => {
      btnCopyLink.textContent = '📋 Sao chép';
    }, 1500);
  });
});

btnCancelOnline.addEventListener('click', () => {
  network.leaveRoom();
  state.onlineReady = false;
  onlineBanner.classList.add('hidden');
  inviteBox.classList.add('hidden');
  state.mode = 'local';
  updateHUD();
});

btnRules.addEventListener('click', () => rulesModal.classList.remove('hidden'));
btnCloseRules.addEventListener('click', () => rulesModal.classList.add('hidden'));
btnOkRules.addEventListener('click', () => rulesModal.classList.add('hidden'));

btnSound.addEventListener('click', () => {
  sound.muted = !sound.muted;
  btnSound.textContent = sound.muted ? '🔇' : '🔊';
});

// ============================================================================
// Animation Loop
// ============================================================================
let lastTime = performance.now();

function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  // Smooth camera transitions (when starting adjacent new game or recentering)
  if (state.camera.targetX !== null) {
    const k = Math.min(1, dt * 8);
    state.camera.x += (state.camera.targetX - state.camera.x) * k;
    state.camera.y += (state.camera.targetY - state.camera.y) * k;
    if (
      Math.abs(state.camera.targetX - state.camera.x) < 0.5 &&
      Math.abs(state.camera.targetY - state.camera.y) < 0.5
    ) {
      state.camera.x = state.camera.targetX;
      state.camera.y = state.camera.targetY;
      state.camera.targetX = null;
      state.camera.targetY = null;
    }
  }
  if (state.camera.targetZoom !== null) {
    const k = Math.min(1, dt * 8);
    state.camera.zoom += (state.camera.targetZoom - state.camera.zoom) * k;
    zoomLabel.textContent = `${Math.round(state.camera.zoom * 100)}%`;
    if (Math.abs(state.camera.targetZoom - state.camera.zoom) < 0.005) {
      state.camera.zoom = state.camera.targetZoom;
      state.camera.targetZoom = null;
      zoomLabel.textContent = `${Math.round(state.camera.zoom * 100)}%`;
    }
  }

  // Smoothly animate finished games sliding out of the way when space expands
  for (const fg of state.games) {
    if (fg.renderOffsetX) {
      fg.renderOffsetX *= Math.max(0, 1 - dt * 12);
      if (Math.abs(fg.renderOffsetX) < 0.5) fg.renderOffsetX = 0;
    }
    if (fg.renderOffsetY) {
      fg.renderOffsetY *= Math.max(0, 1 - dt * 12);
      if (Math.abs(fg.renderOffsetY) < 0.5) fg.renderOffsetY = 0;
    }
  }

  // Animate move strokes, win line, and enclosing circle
  const g = state.currentGame;
  if (g) {
    for (const m of g.moves) {
      if (m.animProgress < 1) {
        m.animProgress = Math.min(1, m.animProgress + dt * 3.4);
      }
    }
    if (g.finished && g.winLine) {
      if (g.winAnimProgress < 1) {
        g.winAnimProgress = Math.min(1, g.winAnimProgress + dt * 2.4);
      } else if (g.circleAnimProgress < 1) {
        g.circleAnimProgress = Math.min(1, g.circleAnimProgress + dt * 1.5);
      }
    }
  }

  renderer.render({
    camera: state.camera,
    games: state.games,
    currentGame: state.currentGame,
    hoverCell: state.hoverCell,
    activePlayer: state.activePlayer,
    canInteract: canHumanInteract(),
    isPanning: state.isPanning,
    dt,
  });

  requestAnimationFrame(loop);
}

// ============================================================================
// Init
// ============================================================================
window.addEventListener('resize', () => renderer.resize());
renderer.resize();
updateHUD();
requestAnimationFrame(loop);

// Auto-join room if ?room=CODE is in URL
const urlParams = new URLSearchParams(location.search);
const roomParam = urlParams.get('room');
if (roomParam) {
  inputRoomCode.value = roomParam.toUpperCase();
  network
    .connect()
    .then(() => network.joinRoom(roomParam))
    .catch(() => {
      modeError.textContent = 'Không thể kết nối phòng mời.';
      modeError.classList.remove('hidden');
    });
}

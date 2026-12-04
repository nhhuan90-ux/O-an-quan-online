import {
  createInitialChessState,
  getLegalMovesForSquare,
  makeMove,
  isInCheck,
  findKing,
} from './chess-engine.js';
import { chooseChessAIMove } from './chess-ai.js';
import { createPieceSVG, createCaptureBurstSVG } from './pieces.js';
import { ChessNetwork } from './network.js';
import { sound } from './sound.js';

const boardArt = document.getElementById('board-art');
const squaresGrid = document.getElementById('squares-grid');
const modeBadge = document.getElementById('mode-badge');
const pillW = document.getElementById('pill-w');
const pillB = document.getElementById('pill-b');
const labelW = document.getElementById('label-w');
const labelB = document.getElementById('label-b');
const capturedWEl = document.getElementById('captured-w');
const capturedBEl = document.getElementById('captured-b');
const checkBanner = document.getElementById('check-banner');
const moveHistoryEl = document.getElementById('move-history');

const promoModal = document.getElementById('promo-modal');
const promoChoices = document.getElementById('promo-choices');
const endModal = document.getElementById('end-modal');
const endBadge = document.getElementById('end-badge');
const endTitle = document.getElementById('end-title');
const endSubtitle = document.getElementById('end-subtitle');

const modeModal = document.getElementById('mode-modal');
const onlineBanner = document.getElementById('online-banner');
const onlineStatusText = document.getElementById('online-status-text');
const inviteBox = document.getElementById('invite-box');
const inviteCodeEl = document.getElementById('invite-code');
const inviteLinkInput = document.getElementById('invite-link-input');
const modeError = document.getElementById('mode-error');

// ============================================================================
// State
// ============================================================================
let game = createInitialChessState();
let undoStack = [];
let mode = 'ai'; // 'ai' | 'local' | 'random' | 'invite'
let aiDifficulty = 'medium';
let myColor = 'w';
let flipped = false;
let selected = null; // { r, c }
let legalMoves = [];
let animLock = false;
let onlineReady = false;
let pendingPromoMoves = null;
let drawTargets = new Set(); // "r,c" keys currently animating draw-in

// ============================================================================
// Ballpoint Pen Hand-Drawn Chessboard SVG
// ============================================================================
function randOffset(seed, amp = 1.4) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return ((x - Math.floor(x)) - 0.5) * 2 * amp;
}

function sketchLine(x1, y1, x2, y2, seed, amp = 1.3) {
  const mx = (x1 + x2) / 2 + randOffset(seed + 1, amp);
  const my = (y1 + y2) / 2 + randOffset(seed + 2, amp);
  return `M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
}

function drawBallpointBoardArt() {
  const origin = 40;
  const sq = 75; // 8 * 75 = 600 -> 40..640 inside 680x680 viewBox
  const ink = '#1b4ea8';
  const hatchInk = 'rgba(27, 78, 168, 0.28)';
  let svg = '';

  // Outer double-pen border
  svg += `<path d="${sketchLine(origin - 5, origin - 5, origin + 605, origin - 5, 1, 1.5)} ${sketchLine(origin + 605, origin - 5, origin + 605, origin + 605, 2, 1.5)} ${sketchLine(origin + 605, origin + 605, origin - 5, origin + 605, 3, 1.5)} ${sketchLine(origin - 5, origin + 605, origin - 5, origin - 5, 4, 1.5)}" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`;

  // Dark square cross-hatching (//// ballpoint strokes)
  svg += `<g stroke="${hatchInk}" stroke-width="1.25" stroke-linecap="round">`;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 === 1) {
        const x0 = origin + c * sq;
        const y0 = origin + r * sq;
        const lines = 7;
        for (let k = 1; k < lines * 2; k++) {
          const offset = (k / (lines * 2)) * (sq * 2);
          let sx = x0 + Math.max(0, offset - sq);
          let sy = y0 + Math.min(sq, offset);
          let ex = x0 + Math.min(sq, offset);
          let ey = y0 + Math.max(0, offset - sq);
          if (Math.hypot(ex - sx, ey - sy) < 10) continue;
          const s = r * 100 + c * 17 + k;
          svg += `<path d="${sketchLine(sx + 2, sy - 2, ex - 2, ey + 2, s, 0.8)}"/>`;
        }
      }
    }
  }
  svg += `</g>`;

  // 8x8 hand-sketched grid lines
  svg += `<g stroke="${ink}" stroke-width="1.4" stroke-linecap="round" opacity="0.85">`;
  for (let i = 0; i <= 8; i++) {
    const pos = origin + i * sq;
    svg += `<path d="${sketchLine(origin, pos, origin + 600, pos, 500 + i, 1.2)}" fill="none"/>`;
    svg += `<path d="${sketchLine(pos, origin, pos, origin + 600, 600 + i, 1.2)}" fill="none"/>`;
  }
  svg += `</g>`;

  // Hand-written coordinates (a-h, 1-8)
  const files = flipped ? 'hgfedcba' : 'abcdefgh';
  const ranks = flipped ? '12345678' : '87654321';
  svg += `<g fill="${ink}" font-family="'Comic Sans MS', 'Segoe Print', cursive, sans-serif" font-size="18" font-weight="700" text-anchor="middle" opacity="0.82">`;
  for (let i = 0; i < 8; i++) {
    const cx = origin + i * sq + sq / 2;
    const cy = origin + i * sq + sq / 2 + 6;
    svg += `<text x="${cx}" y="26">${files[i]}</text>`;
    svg += `<text x="${cx}" y="666">${files[i]}</text>`;
    svg += `<text x="20" y="${cy}">${ranks[i]}</text>`;
    svg += `<text x="660" y="${cy}">${ranks[i]}</text>`;
  }
  svg += `</g>`;

  boardArt.innerHTML = svg;
}

// ============================================================================
// Board Rendering & Erase/Draw Animations
// ============================================================================
function toViewCoords(r, c) {
  return flipped ? { vr: 7 - r, vc: 7 - c } : { vr: r, vc: c };
}

function getSquareElement(r, c) {
  return squaresGrid.querySelector(`[data-r="${r}"][data-c="${c}"]`);
}

function spawnEraseAnimation(r, c, pieceCode) {
  const sq = getSquareElement(r, c);
  if (!sq || !pieceCode) return;

  const ghost = document.createElement('div');
  ghost.className = 'erase-ghost';
  ghost.appendChild(createPieceSVG(pieceCode));

  // Eraser scrub zig-zag SVG
  const scrub = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  scrub.setAttribute('viewBox', '0 0 100 100');
  scrub.setAttribute('class', 'eraser-scrub-svg');
  scrub.innerHTML = `<path class="eraser-scrub-path" pathLength="100" d="M12,18 L85,22 L15,46 L88,52 L16,76 L86,84"/>`;
  ghost.appendChild(scrub);

  // Tiny eraser crumbs
  for (let i = 0; i < 6; i++) {
    const crumb = document.createElement('span');
    crumb.className = 'eraser-crumb';
    crumb.style.left = `${25 + Math.random() * 50}%`;
    crumb.style.top = `${25 + Math.random() * 50}%`;
    crumb.style.setProperty('--dx', `${(Math.random() - 0.5) * 34}px`);
    crumb.style.setProperty('--dy', `${10 + Math.random() * 24}px`);
    ghost.appendChild(crumb);
  }

  sq.appendChild(ghost);
  setTimeout(() => ghost.remove(), 360);
}

function spawnCaptureAnimation(r, c, capturedPiece, attackerColor) {
  const sq = getSquareElement(r, c);
  if (!sq || !capturedPiece) return;

  const ghost = document.createElement('div');
  ghost.className = 'capture-ghost';
  ghost.appendChild(createPieceSVG(capturedPiece));

  const ink = attackerColor === 'w' ? '#1b4ea8' : '#7c183c';
  ghost.appendChild(createCaptureBurstSVG(ink));

  sq.appendChild(ghost);
  setTimeout(() => ghost.remove(), 400);
}

function renderBoard() {
  squaresGrid.innerHTML = '';
  const lastMove = game.history[game.history.length - 1];
  const checkedKing = isInCheck(game.board, game.turn) ? findKing(game.board, game.turn) : null;

  for (let vr = 0; vr < 8; vr++) {
    for (let vc = 0; vc < 8; vc++) {
      const r = flipped ? 7 - vr : vr;
      const c = flipped ? 7 - vc : vc;

      const sq = document.createElement('div');
      sq.className = 'square';
      sq.dataset.r = r;
      sq.dataset.c = c;

      if (selected && selected.r === r && selected.c === c) {
        sq.classList.add('selected');
      }
      if (lastMove && ((lastMove.fromR === r && lastMove.fromC === c) || (lastMove.toR === r && lastMove.toC === c))) {
        sq.classList.add('last-move');
      }
      if (checkedKing && checkedKing.r === r && checkedKing.c === c) {
        sq.classList.add('in-check');
      }

      const piece = game.board[r][c];
      if (piece) {
        const isDrawing = drawTargets.has(`${r},${c}`);
        sq.appendChild(createPieceSVG(piece, isDrawing ? 'drawing' : ''));
      }

      // Legal move indicator
      const legal = legalMoves.find((m) => m.toR === r && m.toC === c);
      if (legal) {
        const ind = document.createElement('div');
        ind.className = legal.castle
          ? 'legal-castle'
          : piece || legal.epCapture
          ? 'legal-capture'
          : 'legal-dot';
        sq.appendChild(ind);
      } else if (selected && getCastlingShortcut(selected.r, selected.c, r, c)) {
        const ind = document.createElement('div');
        ind.className = 'legal-castle';
        sq.appendChild(ind);
      }

      sq.addEventListener('click', () => onSquareClick(r, c));
      squaresGrid.appendChild(sq);
    }
  }
}

function updatePanels() {
  pillW.classList.toggle('active', game.turn === 'w' && game.status === 'playing');
  pillB.classList.toggle('active', game.turn === 'b' && game.status === 'playing');

  if (mode === 'ai') {
    const diffText = aiDifficulty === 'easy' ? 'Dễ' : aiDifficulty === 'hard' ? 'Khó' : 'Vừa';
    modeBadge.textContent = `Chơi với máy (${diffText})`;
    labelW.textContent = myColor === 'w' ? 'Bạn (Trắng)' : 'Máy (Trắng)';
    labelB.textContent = myColor === 'b' ? 'Bạn (Đen)' : 'Máy (Đen)';
  } else if (mode === 'local') {
    modeBadge.textContent = 'Chơi Local (2 người)';
    labelW.textContent = 'Trắng (Bút xanh)';
    labelB.textContent = 'Đen (Bút đỏ)';
  } else {
    modeBadge.textContent = mode === 'random' ? 'Online: Ghép ngẫu nhiên' : 'Online: Mời bạn bè';
    labelW.textContent = myColor === 'w' ? 'Bạn (Trắng)' : 'Đối thủ (Trắng)';
    labelB.textContent = myColor === 'b' ? 'Bạn (Đen)' : 'Đối thủ (Đen)';
  }

  // Captured pieces
  capturedWEl.innerHTML = '';
  for (const p of game.captured.w) capturedWEl.appendChild(createPieceSVG(p));
  capturedBEl.innerHTML = '';
  for (const p of game.captured.b) capturedBEl.appendChild(createPieceSVG(p));

  // Check banner
  const inChk = game.status === 'playing' && isInCheck(game.board, game.turn);
  checkBanner.classList.toggle('hidden', !inChk);

  // Move history (paired 1. e4 e5)
  moveHistoryEl.innerHTML = '';
  for (let i = 0; i < game.history.length; i += 2) {
    const li = document.createElement('li');
    const wSan = game.history[i].san;
    const bSan = game.history[i + 1] ? game.history[i + 1].san : '';
    li.textContent = `${wSan}   ${bSan}`.trim();
    moveHistoryEl.appendChild(li);
  }
  moveHistoryEl.scrollTop = moveHistoryEl.scrollHeight;
}

// ============================================================================
// Move Execution with Erase -> Draw Effect
// ============================================================================
function canInteract() {
  if (animLock || game.status !== 'playing') return false;
  if (mode === 'ai') return game.turn === myColor;
  if (mode === 'random' || mode === 'invite') return onlineReady && game.turn === myColor;
  return true;
}

function executeMove(move, fromNetwork = false) {
  animLock = true;
  selected = null;
  legalMoves = [];

  const movedPiece = game.board[move.fromR][move.fromC];
  const capturedPiece = game.board[move.toR][move.toC];

  // 1. Erase old square (and captured square / castling rook)
  sound.playErase();
  const oldSq = getSquareElement(move.fromR, move.fromC);
  if (oldSq) {
    const oldSvg = oldSq.querySelector('.chess-piece');
    if (oldSvg) oldSvg.remove();
  }
  spawnEraseAnimation(move.fromR, move.fromC, movedPiece);

  if (capturedPiece) {
    const capSq = getSquareElement(move.toR, move.toC);
    if (capSq) {
      const capSvg = capSq.querySelector('.chess-piece');
      if (capSvg) capSvg.remove();
    }
    spawnCaptureAnimation(move.toR, move.toC, capturedPiece, movedPiece[0]);
  } else if (move.epCapture) {
    const epR = movedPiece[0] === 'w' ? move.toR + 1 : move.toR - 1;
    const epSq = getSquareElement(epR, move.toC);
    if (epSq) {
      const epSvg = epSq.querySelector('.chess-piece');
      if (epSvg) epSvg.remove();
    }
    spawnCaptureAnimation(epR, move.toC, game.board[epR][move.toC], movedPiece[0]);
  }

  let rookFromC = null, rookToC = null;
  if (move.castle === 'K') { rookFromC = 7; rookToC = 5; }
  if (move.castle === 'Q') { rookFromC = 0; rookToC = 3; }
  if (rookFromC !== null) {
    const rSq = getSquareElement(move.toR, rookFromC);
    if (rSq) {
      const rSvg = rSq.querySelector('.chess-piece');
      if (rSvg) rSvg.remove();
    }
    spawnEraseAnimation(move.toR, rookFromC, game.board[move.toR][rookFromC]);
  }

  undoStack.push(JSON.stringify(game));
  game = makeMove(game, move);

  if (!fromNetwork && (mode === 'random' || mode === 'invite')) {
    network.sendMove(move);
  }

  // 2. Draw piece at new square after brief erase sweep
  setTimeout(() => {
    drawTargets = new Set([`${move.toR},${move.toC}`]);
    if (rookToC !== null) drawTargets.add(`${move.toR},${rookToC}`);

    sound.playDraw();
    renderBoard();
    updatePanels();

    setTimeout(() => {
      drawTargets.clear();
      animLock = false;

      if (game.status !== 'playing') {
        sound.playWin();
        showEndModal();
      } else {
        if (isInCheck(game.board, game.turn)) sound.playCheck();
        if (mode === 'ai' && game.turn !== myColor) {
          triggerAIMove();
        }
      }
    }, 430);
  }, 190);
}

function getCastlingShortcut(fromR, fromC, toR, toC) {
  const homeRow = game.turn === 'w' ? 7 : 0;
  if (fromR !== homeRow || toR !== homeRow) return null;
  const fromPiece = game.board[fromR][fromC];
  const toPiece = game.board[toR][toC];
  if (!fromPiece || !toPiece) return null;

  // King -> Rook click
  if (fromPiece === game.turn + 'K' && fromC === 4 && toPiece === game.turn + 'R' && (toC === 0 || toC === 7)) {
    const side = toC === 7 ? 'K' : 'Q';
    return getLegalMovesForSquare(game, homeRow, 4).find((m) => m.castle === side) || null;
  }
  // Rook -> King click
  if (fromPiece === game.turn + 'R' && (fromC === 0 || fromC === 7) && toPiece === game.turn + 'K' && toC === 4) {
    const side = fromC === 7 ? 'K' : 'Q';
    return getLegalMovesForSquare(game, homeRow, 4).find((m) => m.castle === side) || null;
  }
  return null;
}

function onSquareClick(r, c) {
  if (!canInteract()) return;

  // Check castling shortcut (King->Rook or Rook->King)
  if (selected) {
    const castleMove = getCastlingShortcut(selected.r, selected.c, r, c);
    if (castleMove) {
      executeMove(castleMove);
      return;
    }
  }

  // If clicking a legal move destination
  const matchingMoves = legalMoves.filter((m) => m.toR === r && m.toC === c);
  if (matchingMoves.length > 0) {
    if (matchingMoves.length > 1 && matchingMoves[0].promo) {
      // Show promotion modal
      openPromoModal(matchingMoves);
      return;
    }
    executeMove(matchingMoves[0]);
    return;
  }

  // Select own piece
  const p = game.board[r][c];
  if (p && p[0] === game.turn) {
    selected = { r, c };
    legalMoves = getLegalMovesForSquare(game, r, c);
  } else {
    selected = null;
    legalMoves = [];
  }
  renderBoard();
}

function openPromoModal(moves) {
  pendingPromoMoves = moves;
  const color = game.turn;
  promoChoices.innerHTML = '';
  for (const m of moves) {
    const btn = document.createElement('button');
    btn.className = 'promo-btn';
    btn.appendChild(createPieceSVG(color + m.promo));
    btn.addEventListener('click', () => {
      promoModal.classList.add('hidden');
      pendingPromoMoves = null;
      executeMove(m);
    });
    promoChoices.appendChild(btn);
  }
  promoModal.classList.remove('hidden');
}

function triggerAIMove() {
  if (mode !== 'ai' || game.status !== 'playing' || game.turn === myColor) return;
  setTimeout(() => {
    if (mode !== 'ai' || game.status !== 'playing') return;
    const aiMove = chooseChessAIMove(game, aiDifficulty);
    if (aiMove) executeMove(aiMove);
  }, 260);
}

function showEndModal() {
  if (game.status === 'checkmate') {
    endBadge.textContent = game.winner === 'w' ? '💙🏆' : '❤️🏆';
    endTitle.textContent = 'Chiếu hết!';
    endSubtitle.textContent =
      game.winner === 'w' ? 'Quân Trắng (Bút xanh) chiến thắng!' : 'Quân Đen (Bút đỏ) chiến thắng!';
  } else {
    endBadge.textContent = '🤝';
    endTitle.textContent = 'Hòa cờ!';
    endSubtitle.textContent = game.status === 'stalemate' ? 'Hết nước đi (Stalemate)' : 'Ván cờ hòa';
  }
  endModal.classList.remove('hidden');
}

function resetGame() {
  game = createInitialChessState();
  undoStack = [];
  selected = null;
  legalMoves = [];
  drawTargets.clear();
  animLock = false;
  endModal.classList.add('hidden');
  renderBoard();
  updatePanels();
}

// ============================================================================
// WebSocket Multiplayer
// ============================================================================
const network = new ChessNetwork((msg) => {
  switch (msg.type) {
    case 'waiting_random':
      onlineStatusText.textContent = 'Đang tìm đối thủ ngẫu nhiên...';
      onlineBanner.classList.remove('hidden');
      modeModal.classList.add('hidden');
      break;
    case 'room_created':
      inviteCodeEl.textContent = msg.roomId;
      inviteLinkInput.value = `${location.origin}${location.pathname}?room=${msg.roomId}`;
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
      mode = msg.mode === 'random' ? 'random' : 'invite';
      myColor = msg.color;
      flipped = myColor === 'b';
      onlineReady = true;
      modeModal.classList.add('hidden');
      inviteBox.classList.add('hidden');
      onlineStatusText.textContent = `Phòng ${msg.roomId} • Bạn cầm quân ${myColor === 'w' ? 'Trắng' : 'Đen'}`;
      onlineBanner.classList.remove('hidden');
      drawBallpointBoardArt();
      resetGame();
      break;
    case 'opponent_move':
      executeMove(msg.move, true);
      break;
    case 'opponent_wants_new_game':
      endSubtitle.textContent = 'Đối thủ muốn chơi ván mới! Bấm "Ván mới" để đồng ý.';
      break;
    case 'new_game_start':
      myColor = msg.color;
      flipped = myColor === 'b';
      drawBallpointBoardArt();
      resetGame();
      onlineStatusText.textContent = `Ván mới • Bạn cầm quân ${myColor === 'w' ? 'Trắng' : 'Đen'}`;
      break;
    case 'opponent_left':
      onlineReady = false;
      onlineStatusText.textContent = 'Đối thủ đã rời phòng.';
      break;
  }
});

// ============================================================================
// UI Bindings
// ============================================================================
document.getElementById('btn-flip').addEventListener('click', () => {
  flipped = !flipped;
  drawBallpointBoardArt();
  renderBoard();
});

document.getElementById('btn-undo').addEventListener('click', () => {
  if (animLock || mode === 'random' || mode === 'invite') return;
  if (undoStack.length === 0) return;
  const stepsBack = mode === 'ai' && game.turn === myColor && undoStack.length >= 2 ? 2 : 1;
  let prevJson = null;
  for (let i = 0; i < stepsBack && undoStack.length > 0; i++) {
    prevJson = undoStack.pop();
  }
  if (prevJson) {
    game = JSON.parse(prevJson);
    selected = null;
    legalMoves = [];
    endModal.classList.add('hidden');
    renderBoard();
    updatePanels();
  }
});

document.getElementById('btn-restart').addEventListener('click', () => {
  if (mode === 'random' || mode === 'invite') network.requestNewGame();
  else resetGame();
});

document.getElementById('btn-play-again').addEventListener('click', () => {
  if (mode === 'random' || mode === 'invite') {
    network.requestNewGame();
    endSubtitle.textContent = 'Đã gửi yêu cầu ván mới, đang chờ đối thủ...';
  } else {
    resetGame();
  }
});

document.getElementById('btn-review-end').addEventListener('click', () => endModal.classList.add('hidden'));

document.getElementById('btn-sound').addEventListener('click', (e) => {
  sound.muted = !sound.muted;
  e.target.textContent = sound.muted ? '🔇' : '🔊';
});

document.getElementById('btn-modes').addEventListener('click', () => {
  modeError.classList.add('hidden');
  modeModal.classList.remove('hidden');
});
document.getElementById('btn-close-mode').addEventListener('click', () => modeModal.classList.add('hidden'));

document.querySelectorAll('.ai-diff').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ai-diff').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    aiDifficulty = btn.dataset.diff;
  });
});

document.getElementById('btn-start-ai').addEventListener('click', () => {
  network.leaveRoom();
  onlineBanner.classList.add('hidden');
  mode = 'ai';
  myColor = 'w';
  flipped = false;
  modeModal.classList.add('hidden');
  drawBallpointBoardArt();
  resetGame();
});

document.getElementById('btn-start-local').addEventListener('click', () => {
  network.leaveRoom();
  onlineBanner.classList.add('hidden');
  mode = 'local';
  flipped = false;
  modeModal.classList.add('hidden');
  drawBallpointBoardArt();
  resetGame();
});

document.getElementById('btn-start-random').addEventListener('click', async () => {
  modeError.classList.add('hidden');
  try { await network.connect(); network.findRandom(); }
  catch { modeError.textContent = 'Không thể kết nối máy chủ.'; modeError.classList.remove('hidden'); }
});

document.getElementById('btn-create-room').addEventListener('click', async () => {
  modeError.classList.add('hidden');
  try { await network.connect(); network.createRoom(); }
  catch { modeError.textContent = 'Không thể kết nối máy chủ.'; modeError.classList.remove('hidden'); }
});

document.getElementById('btn-join-room').addEventListener('click', async () => {
  const code = document.getElementById('input-room-code').value.trim().toUpperCase();
  if (!code) { modeError.textContent = 'Vui lòng nhập mã phòng.'; modeError.classList.remove('hidden'); return; }
  modeError.classList.add('hidden');
  try { await network.connect(); network.joinRoom(code); }
  catch { modeError.textContent = 'Không thể kết nối máy chủ.'; modeError.classList.remove('hidden'); }
});

document.getElementById('btn-copy-link').addEventListener('click', (e) => {
  navigator.clipboard.writeText(inviteLinkInput.value).then(() => {
    e.target.textContent = '✅ Đã chép';
    setTimeout(() => { e.target.textContent = '📋 Sao chép'; }, 1500);
  });
});

document.getElementById('btn-cancel-online').addEventListener('click', () => {
  network.leaveRoom();
  onlineReady = false;
  onlineBanner.classList.add('hidden');
  inviteBox.classList.add('hidden');
  mode = 'local';
  updatePanels();
});

// Init
drawBallpointBoardArt();
renderBoard();
updatePanels();

const roomParam = new URLSearchParams(location.search).get('room');
if (roomParam) {
  document.getElementById('input-room-code').value = roomParam.toUpperCase();
  network.connect().then(() => network.joinRoom(roomParam)).catch(() => {});
}

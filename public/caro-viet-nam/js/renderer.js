import { getMovesBounds } from './rules.js';

export const CELL_SIZE = 44; // World pixels per major square
const SUB_DIVISIONS = 4; // 4x4 sub-grid inside each major square (Image 2 style)

function seededRand(a, b, salt = 0) {
  let h = (a * 374761393 + b * 668265263 + salt * 1442695041) | 0;
  h = ((h ^ (h >> 13)) * 1274126177) | 0;
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}

export class CaroRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    // Hand fly-in states (hidden off-screen by default; appear only while drawing a move)
    this.leftHand = {
      x: -160,
      y: this.height + 120,
      lift: 0,
      alpha: 0,
      retreatX: -160,
      retreatY: this.height + 120,
    };
    this.rightHand = {
      x: this.width + 160,
      y: this.height + 120,
      lift: 0,
      alpha: 0,
      retreatX: this.width + 160,
      retreatY: this.height + 120,
    };

    // Load vector hands extracted from EPS
    this.leftHandImg = new Image();
    this.leftHandImg.src = 'assets/hand_left.svg';
    this.rightHandImg = new Image();
    this.rightHandImg.src = 'assets/hand_right.svg';
  }

  resize() {
    this.dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
  }

  worldToScreen(wx, wy, camera) {
    return {
      x: (wx - camera.x) * camera.zoom + this.width / 2,
      y: (wy - camera.y) * camera.zoom + this.height / 2,
    };
  }

  screenToWorld(sx, sy, camera) {
    return {
      x: (sx - this.width / 2) / camera.zoom + camera.x,
      y: (sy - this.height / 2) / camera.zoom + camera.y,
    };
  }

  screenToCell(sx, sy, camera) {
    const w = this.screenToWorld(sx, sy, camera);
    return {
      col: Math.floor(w.x / CELL_SIZE),
      row: Math.floor(w.y / CELL_SIZE),
    };
  }

  // Returns exact pen tip offset in world coords for a symbol at progress [0..1]
  getSymbolPenTipWorld(col, row, symbol, progress) {
    const cx = (col + 0.5) * CELL_SIZE;
    const cy = (row + 0.5) * CELL_SIZE;
    const r = CELL_SIZE * 0.3;

    if (symbol === 'X') {
      if (progress < 0.5) {
        const t = progress * 2;
        return {
          x: cx - r + 2 * r * t,
          y: cy - r + 2 * r * t,
        };
      } else {
        const t = (progress - 0.5) * 2;
        return {
          x: cx + r - 2 * r * t,
          y: cy - r + 2 * r * t,
        };
      }
    } else {
      const angle = -Math.PI * 0.65 + progress * Math.PI * 2.1;
      return {
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
      };
    }
  }

  render(state) {
    const { ctx, width, height, dpr } = this;
    const { camera, games, currentGame, hoverCell, activePlayer, canInteract, dt } = state;

    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Paper background
    ctx.fillStyle = '#fcfbf7';
    ctx.fillRect(0, 0, width, height);

    // 2. Infinite Vietnamese student grid notebook paper (4x4 ô ly)
    this._drawInfiniteGrid(camera);

    // 3. World-space rendering (past games + current game)
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.translate(-camera.x, -camera.y);

    // Subtle origin indicator / active board frame hint
    if (currentGame && currentGame.moves.length === 0) {
      this._drawNewBoardHint(currentGame.originCol, currentGame.originRow);
    }

    // Hover cell highlight
    if (hoverCell && canInteract) {
      const nextSym = currentGame && currentGame.finished ? 'X' : activePlayer;
      const hx = hoverCell.col * CELL_SIZE;
      const hy = hoverCell.row * CELL_SIZE;
      ctx.fillStyle =
        nextSym === 'X'
          ? 'rgba(30, 79, 163, 0.09)'
          : 'rgba(209, 44, 44, 0.09)';
      ctx.fillRect(hx + 1, hy + 1, CELL_SIZE - 2, CELL_SIZE - 2);
      ctx.strokeStyle =
        nextSym === 'X'
          ? 'rgba(30, 79, 163, 0.35)'
          : 'rgba(209, 44, 44, 0.35)';
      ctx.lineWidth = 1.5 / Math.max(camera.zoom, 0.5);
      ctx.strokeRect(hx + 1, hy + 1, CELL_SIZE - 2, CELL_SIZE - 2);
    }

    // Draw all finished games
    for (let i = 0; i < games.length; i++) {
      const g = games[i];
      ctx.save();
      if (g.renderOffsetX || g.renderOffsetY) {
        ctx.translate(g.renderOffsetX || 0, g.renderOffsetY || 0);
      }
      this._drawGame(g, false, i + 1, camera.zoom);
      ctx.restore();
    }

    // Draw current active game
    if (currentGame) {
      this._drawGame(currentGame, true, games.length + 1, camera.zoom);
    }

    ctx.restore();

    // 4. Update & Draw the 2 Human Hands holding pens (Screen space)
    this._updateAndDrawHands(state, dt);

    ctx.restore();
  }

  _drawInfiniteGrid(camera) {
    const { ctx, width, height } = this;
    const topLeft = this.screenToWorld(0, 0, camera);
    const bottomRight = this.screenToWorld(width, height, camera);

    const startCol = Math.floor(topLeft.x / CELL_SIZE) - 1;
    const endCol = Math.ceil(bottomRight.x / CELL_SIZE) + 1;
    const startRow = Math.floor(topLeft.y / CELL_SIZE) - 1;
    const endRow = Math.ceil(bottomRight.y / CELL_SIZE) + 1;

    const subSize = CELL_SIZE / SUB_DIVISIONS;
    const subAlpha = Math.max(0, Math.min(1, (camera.zoom - 0.42) / 0.35)) * 0.22;

    // Minor 4x4 sub-grid lines (skip when zoomed far out for clean look & performance)
    if (subAlpha > 0.01 && endCol - startCol < 140) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(82, 155, 175, ${subAlpha.toFixed(3)})`;
      ctx.lineWidth = 0.75;

      for (let c = startCol; c <= endCol; c++) {
        for (let s = 1; s < SUB_DIVISIONS; s++) {
          const wx = c * CELL_SIZE + s * subSize;
          const sx = (wx - camera.x) * camera.zoom + width / 2;
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx, height);
        }
      }
      for (let r = startRow; r <= endRow; r++) {
        for (let s = 1; s < SUB_DIVISIONS; s++) {
          const wy = r * CELL_SIZE + s * subSize;
          const sy = (wy - camera.y) * camera.zoom + height / 2;
          ctx.moveTo(0, sy);
          ctx.lineTo(width, sy);
        }
      }
      ctx.stroke();
    }

    // Major ô ly lines
    const majorAlpha = Math.max(0.18, Math.min(0.58, 0.45 * Math.sqrt(camera.zoom)));
    ctx.beginPath();
    ctx.strokeStyle = `rgba(48, 122, 142, ${majorAlpha.toFixed(3)})`;
    ctx.lineWidth = camera.zoom < 0.4 ? 0.8 : 1.15;

    const step = endCol - startCol > 250 ? 2 : 1;
    for (let c = startCol; c <= endCol; c += step) {
      const wx = c * CELL_SIZE;
      const sx = (wx - camera.x) * camera.zoom + width / 2;
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, height);
    }
    for (let r = startRow; r <= endRow; r += step) {
      const wy = r * CELL_SIZE;
      const sy = (wy - camera.y) * camera.zoom + height / 2;
      ctx.moveTo(0, sy);
      ctx.lineTo(width, sy);
    }
    ctx.stroke();
  }

  _drawNewBoardHint(originCol, originRow) {
    const { ctx } = this;
    const cx = (originCol + 0.5) * CELL_SIZE;
    const cy = (originRow + 0.5) * CELL_SIZE;
    ctx.save();
    ctx.strokeStyle = 'rgba(48, 122, 142, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(
      (originCol - 3) * CELL_SIZE,
      (originRow - 3) * CELL_SIZE,
      CELL_SIZE * 7,
      CELL_SIZE * 7
    );
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(48, 122, 142, 0.55)';
    ctx.font = 'italic 13px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Ván mới — nhấn vào ô bất kỳ để đánh', cx, (originRow - 3.3) * CELL_SIZE);
    ctx.restore();
  }

  _drawGame(game, isCurrent, gameNumber, zoom) {
    const { ctx } = this;
    const moves = game.moves;

    // Highlight last move of active game
    if (isCurrent && moves.length > 0) {
      const last = moves[moves.length - 1];
      ctx.fillStyle =
        last.player === 'X'
          ? 'rgba(30, 79, 163, 0.08)'
          : 'rgba(209, 44, 44, 0.08)';
      ctx.fillRect(
        last.col * CELL_SIZE + 2,
        last.row * CELL_SIZE + 2,
        CELL_SIZE - 4,
        CELL_SIZE - 4
      );
    }

    // Draw each X and O
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i];
      const p = m.animProgress !== undefined ? m.animProgress : 1;
      if (m.player === 'X') {
        this._drawHandX(m.col, m.row, p);
      } else {
        this._drawHandO(m.col, m.row, p);
      }
    }

    // Draw winning strike-through line
    if (game.winLine) {
      const wp = game.winAnimProgress !== undefined ? game.winAnimProgress : 1;
      this._drawWinLine(game.winLine, game.winner, wp);
    }

    // Draw enclosing circle around finished game
    if (game.finished && moves.length > 0) {
      const cp = game.circleAnimProgress !== undefined ? game.circleAnimProgress : 1;
      this._drawEnclosingCircle(moves, game.winner, gameNumber, cp, zoom);
    }
  }

  _drawHandX(col, row, progress) {
    if (progress <= 0) return;
    const { ctx } = this;
    const cx = (col + 0.5) * CELL_SIZE;
    const cy = (row + 0.5) * CELL_SIZE;
    const r = CELL_SIZE * 0.29;

    const j1 = (seededRand(col, row, 1) - 0.5) * 3.5;
    const j2 = (seededRand(col, row, 2) - 0.5) * 3.5;
    const j3 = (seededRand(col, row, 3) - 0.5) * 3.5;
    const j4 = (seededRand(col, row, 4) - 0.5) * 3.5;

    ctx.save();
    ctx.strokeStyle = '#1b4ea8';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Stroke 1: top-left to bottom-right
    const p1 = Math.min(1, progress * 2);
    if (p1 > 0) {
      const x0 = cx - r + j1;
      const y0 = cy - r + j2;
      const x1 = cx + r + j3;
      const y1 = cy + r + j4;
      const mx = (x0 + x1) / 2 + (seededRand(col, row, 5) - 0.5) * 2.5;
      const my = (y0 + y1) / 2 + (seededRand(col, row, 6) - 0.5) * 2.5;

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      if (p1 < 1) {
        const curX = (1 - p1) * (1 - p1) * x0 + 2 * (1 - p1) * p1 * mx + p1 * p1 * x1;
        const curY = (1 - p1) * (1 - p1) * y0 + 2 * (1 - p1) * p1 * my + p1 * p1 * y1;
        const cpx = (1 - p1) * x0 + p1 * mx;
        const cpy = (1 - p1) * y0 + p1 * my;
        ctx.quadraticCurveTo(cpx, cpy, curX, curY);
      } else {
        ctx.quadraticCurveTo(mx, my, x1, y1);
      }
      ctx.stroke();
    }

    // Stroke 2: top-right to bottom-left
    const p2 = Math.max(0, Math.min(1, (progress - 0.5) * 2));
    if (p2 > 0) {
      const x0 = cx + r + j2;
      const y0 = cy - r + j3;
      const x1 = cx - r + j4;
      const y1 = cy + r + j1;
      const mx = (x0 + x1) / 2 + (seededRand(col, row, 7) - 0.5) * 2.5;
      const my = (y0 + y1) / 2 + (seededRand(col, row, 8) - 0.5) * 2.5;

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      if (p2 < 1) {
        const curX = (1 - p2) * (1 - p2) * x0 + 2 * (1 - p2) * p2 * mx + p2 * p2 * x1;
        const curY = (1 - p2) * (1 - p2) * y0 + 2 * (1 - p2) * p2 * my + p2 * p2 * y1;
        const cpx = (1 - p2) * x0 + p2 * mx;
        const cpy = (1 - p2) * y0 + p2 * my;
        ctx.quadraticCurveTo(cpx, cpy, curX, curY);
      } else {
        ctx.quadraticCurveTo(mx, my, x1, y1);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  _drawHandO(col, row, progress) {
    if (progress <= 0) return;
    const { ctx } = this;
    const cx = (col + 0.5) * CELL_SIZE + (seededRand(col, row, 9) - 0.5) * 2;
    const cy = (row + 0.5) * CELL_SIZE + (seededRand(col, row, 10) - 0.5) * 2;
    const rx = CELL_SIZE * (0.29 + (seededRand(col, row, 11) - 0.5) * 0.05);
    const ry = CELL_SIZE * (0.31 + (seededRand(col, row, 12) - 0.5) * 0.05);
    const rot = (seededRand(col, row, 13) - 0.5) * 0.4;

    ctx.save();
    ctx.strokeStyle = '#cf2a2a';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';

    const steps = 28;
    const maxStep = Math.ceil(steps * progress);
    const startAngle = -Math.PI * 0.65;
    const totalAngle = Math.PI * 2.08;

    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const t = Math.min(progress, i / steps);
      const a = startAngle + t * totalAngle;
      const wobble = 1 + Math.sin(a * 3 + col) * 0.04;
      const lx = Math.cos(a) * rx * wobble;
      const ly = Math.sin(a) * ry * wobble;
      const px = cx + lx * Math.cos(rot) - ly * Math.sin(rot);
      const py = cy + lx * Math.sin(rot) + ly * Math.cos(rot);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  _drawWinLine(winLine, winner, progress) {
    if (progress <= 0) return;
    const { ctx } = this;
    const { startCol, startRow, endCol, endRow, dx, dy } = winLine;

    const x0 = (startCol + 0.5 - dx * 0.38) * CELL_SIZE;
    const y0 = (startRow + 0.5 - dy * 0.38) * CELL_SIZE;
    const x1 = (endCol + 0.5 + dx * 0.38) * CELL_SIZE;
    const y1 = (endRow + 0.5 + dy * 0.38) * CELL_SIZE;

    const cx = x0 + (x1 - x0) * progress;
    const cy = y0 + (y1 - y0) * progress;

    ctx.save();
    ctx.strokeStyle = winner === 'X' ? '#143c8a' : '#b81d1d';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.12)';
    ctx.shadowBlur = 2;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.restore();
  }

  _drawEnclosingCircle(moves, winner, gameNumber, progress, zoom) {
    if (progress <= 0 || !moves || moves.length === 0) return;
    const { ctx } = this;

    // Build set of played cells
    const cellSet = new Set();
    for (const m of moves) {
      cellSet.add(`${m.col},${m.row}`);
    }

    // Collect directed outer boundary edges (clockwise in screen/world coords where y goes down)
    // Edge format: { x1, y1, x2, y2 } in grid integer coords
    const edges = [];
    for (const m of moves) {
      const c = m.col;
      const r = m.row;
      if (!cellSet.has(`${c},${r - 1}`)) edges.push({ x1: c, y1: r, x2: c + 1, y2: r }); // Top
      if (!cellSet.has(`${c + 1},${r}`)) edges.push({ x1: c + 1, y1: r, x2: c + 1, y2: r + 1 }); // Right
      if (!cellSet.has(`${c},${r + 1}`)) edges.push({ x1: c + 1, y1: r + 1, x2: c, y2: r + 1 }); // Bottom
      if (!cellSet.has(`${c - 1},${r}`)) edges.push({ x1: c, y1: r + 1, x2: c, y2: r }); // Left
    }

    // Chain edges into closed loops
    const byStart = new Map();
    for (const e of edges) {
      const k = `${e.x1},${e.y1}`;
      if (!byStart.has(k)) byStart.set(k, []);
      byStart.get(k).push(e);
    }

    const used = new Set();
    const loops = [];

    for (const e of edges) {
      if (used.has(e)) continue;
      const loop = [];
      let cur = e;
      while (cur && !used.has(cur)) {
        used.add(cur);
        loop.push({ x: cur.x1, y: cur.y1 });
        const nextKey = `${cur.x2},${cur.y2}`;
        const candidates = (byStart.get(nextKey) || []).filter((ne) => !used.has(ne));
        if (candidates.length === 0) break;
        if (candidates.length === 1) {
          cur = candidates[0];
        } else {
          // Pick rightmost turn at checkerboard corner to stay on outer contour
          const dx = cur.x2 - cur.x1;
          const dy = cur.y2 - cur.y1;
          candidates.sort((a, b) => {
            const adx = a.x2 - a.x1;
            const ady = a.y2 - a.y1;
            const bdx = b.x2 - b.x1;
            const bdy = b.y2 - b.y1;
            const crossA = dx * ady - dy * adx;
            const crossB = dx * bdy - dy * bdx;
            return crossB - crossA;
          });
          cur = candidates[0];
        }
      }
      if (loop.length >= 4) {
        // Simplify collinear points
        const simplified = [];
        for (let i = 0; i < loop.length; i++) {
          const prev = loop[(i - 1 + loop.length) % loop.length];
          const p = loop[i];
          const next = loop[(i + 1) % loop.length];
          const dx1 = p.x - prev.x;
          const dy1 = p.y - prev.y;
          const dx2 = next.x - p.x;
          const dy2 = next.y - p.y;
          if (dx1 * dy2 - dy1 * dx2 !== 0) {
            simplified.push(p);
          }
        }
        loops.push(simplified.length >= 4 ? simplified : loop);
      }
    }

    ctx.save();
    ctx.strokeStyle =
      winner === 'X'
        ? 'rgba(27, 78, 168, 0.78)'
        : winner === 'O'
        ? 'rgba(207, 42, 42, 0.78)'
        : 'rgba(60, 72, 88, 0.78)';
    ctx.lineWidth = Math.max(2.2, 2.0 / Math.sqrt(Math.max(zoom, 0.25)));
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const pad = 4; // Tight 4px outward padding around each square
    const cornerR = 9; // Smooth rounded corner radius

    let topMostX = 0;
    let topMostY = Infinity;

    for (const loop of loops) {
      // Convert grid vertices to world coords with slight outward expansion
      const pts = loop.map((p, i) => {
        const prev = loop[(i - 1 + loop.length) % loop.length];
        const next = loop[(i + 1) % loop.length];
        const dx1 = Math.sign(p.x - prev.x);
        const dy1 = Math.sign(p.y - prev.y);
        const dx2 = Math.sign(next.x - p.x);
        const dy2 = Math.sign(next.y - p.y);
        // Outward normal for clockwise loop in y-down coords: (dy, -dx)
        const nx = dy1 + dy2;
        const ny = -(dx1 + dx2);
        const wx = p.x * CELL_SIZE + Math.sign(nx) * pad;
        const wy = p.y * CELL_SIZE + Math.sign(ny) * pad;
        if (wy < topMostY) {
          topMostY = wy;
          topMostX = wx;
        }
        return { x: wx, y: wy };
      });

      // Compute perimeter for animated drawing
      let totalLen = 0;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        totalLen += Math.hypot(b.x - a.x, b.y - a.y);
      }

      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[(i - 1 + pts.length) % pts.length];
        const curr = pts[i];
        const next = pts[(i + 1) % pts.length];

        const v1x = curr.x - prev.x;
        const v1y = curr.y - prev.y;
        const l1 = Math.hypot(v1x, v1y) || 1;
        const r1 = Math.min(cornerR, l1 * 0.4);

        const v2x = next.x - curr.x;
        const v2y = next.y - curr.y;
        const l2 = Math.hypot(v2x, v2y) || 1;
        const r2 = Math.min(cornerR, l2 * 0.4);

        const pStart = { x: curr.x - (v1x / l1) * r1, y: curr.y - (v1y / l1) * r1 };
        const pEnd = { x: curr.x + (v2x / l2) * r2, y: curr.y + (v2y / l2) * r2 };

        if (i === 0) ctx.moveTo(pStart.x, pStart.y);
        else ctx.lineTo(pStart.x, pStart.y);
        ctx.quadraticCurveTo(curr.x, curr.y, pEnd.x, pEnd.y);
      }
      ctx.closePath();

      if (progress < 1) {
        ctx.setLineDash([totalLen * progress, totalLen]);
      } else {
        ctx.setLineDash([]);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Label badge placed neatly above the topmost edge
    if (progress > 0.6 && topMostY < Infinity) {
      const b = getMovesBounds(moves);
      const centerX = ((b.minCol + b.maxCol + 1) / 2) * CELL_SIZE;
      const labelAlpha = Math.min(1, (progress - 0.6) / 0.4);
      ctx.globalAlpha = labelAlpha;
      const label = winner
        ? `Ván #${gameNumber} • ${winner} thắng`
        : `Ván #${gameNumber} • Hòa`;
      ctx.font = '600 12px "Segoe UI", sans-serif';
      const tw = ctx.measureText(label).width;
      const lx = centerX - tw / 2 - 7;
      const ly = topMostY - 12;

      ctx.fillStyle = '#fcfbf7';
      ctx.fillRect(lx, ly - 12, tw + 14, 18);
      ctx.strokeStyle =
        winner === 'X' ? '#1b4ea8' : winner === 'O' ? '#cf2a2a' : '#475569';
      ctx.lineWidth = 1.1;
      ctx.strokeRect(lx, ly - 12, tw + 14, 18);

      ctx.fillStyle =
        winner === 'X' ? '#1b4ea8' : winner === 'O' ? '#cf2a2a' : '#475569';
      ctx.textAlign = 'center';
      ctx.fillText(label, centerX, ly + 1);
    }

    ctx.restore();
  }

  _updateAndDrawHands(state, dt) {
    const { camera, currentGame } = state;

    const moves = currentGame ? currentGame.moves : [];
    const lastMove = moves.length > 0 ? moves[moves.length - 1] : null;
    const isAnimating = Boolean(
      lastMove && lastMove.animProgress !== undefined && lastMove.animProgress < 1
    );

    const drawingLeft = isAnimating && lastMove.player === 'X';
    const drawingRight = isAnimating && lastMove.player === 'O';

    const enterSpeed = Math.min(1, dt * 28);
    const exitSpeed = Math.min(1, dt * 12);

    if (drawingLeft) {
      const tipWorld = this.getSymbolPenTipWorld(
        lastMove.col,
        lastMove.row,
        lastMove.player,
        lastMove.animProgress
      );
      const tipScreen = this.worldToScreen(tipWorld.x, tipWorld.y, camera);
      if (this.leftHand.alpha < 0.05) {
        this.leftHand.x = tipScreen.x - 150;
        this.leftHand.y = tipScreen.y + 85;
      }
      this.leftHand.retreatX = tipScreen.x - 170;
      this.leftHand.retreatY = tipScreen.y + 95;
      this.leftHand.x += (tipScreen.x - this.leftHand.x) * enterSpeed;
      this.leftHand.y += (tipScreen.y - this.leftHand.y) * enterSpeed;
      this.leftHand.lift = 1;
      this.leftHand.alpha = Math.min(1, this.leftHand.alpha + dt * 12);
    } else {
      this.leftHand.x += (this.leftHand.retreatX - this.leftHand.x) * exitSpeed;
      this.leftHand.y += (this.leftHand.retreatY - this.leftHand.y) * exitSpeed;
      this.leftHand.lift = Math.max(0, this.leftHand.lift - dt * 8);
      this.leftHand.alpha = Math.max(0, this.leftHand.alpha - dt * 5.5);
    }

    if (drawingRight) {
      const tipWorld = this.getSymbolPenTipWorld(
        lastMove.col,
        lastMove.row,
        lastMove.player,
        lastMove.animProgress
      );
      const tipScreen = this.worldToScreen(tipWorld.x, tipWorld.y, camera);
      if (this.rightHand.alpha < 0.05) {
        this.rightHand.x = tipScreen.x + 150;
        this.rightHand.y = tipScreen.y + 85;
      }
      this.rightHand.retreatX = tipScreen.x + 170;
      this.rightHand.retreatY = tipScreen.y + 95;
      this.rightHand.x += (tipScreen.x - this.rightHand.x) * enterSpeed;
      this.rightHand.y += (tipScreen.y - this.rightHand.y) * enterSpeed;
      this.rightHand.lift = 1;
      this.rightHand.alpha = Math.min(1, this.rightHand.alpha + dt * 12);
    } else {
      this.rightHand.x += (this.rightHand.retreatX - this.rightHand.x) * exitSpeed;
      this.rightHand.y += (this.rightHand.retreatY - this.rightHand.y) * exitSpeed;
      this.rightHand.lift = Math.max(0, this.rightHand.lift - dt * 8);
      this.rightHand.alpha = Math.max(0, this.rightHand.alpha - dt * 5.5);
    }

    if (this.leftHand.alpha > 0.01) {
      this._drawLeftHand(this.leftHand.x, this.leftHand.y, this.leftHand.lift, this.leftHand.alpha);
    }
    if (this.rightHand.alpha > 0.01) {
      this._drawRightHand(this.rightHand.x, this.rightHand.y, this.rightHand.lift, this.rightHand.alpha);
    }
  }

  // Left hand vector illustration (from EPS set) holding pen for X
  _drawLeftHand(tipX, tipY, lift, alpha = 1) {
    const img = this.leftHandImg;
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const { ctx } = this;
    const drawW = this.width < 720 ? Math.max(120, Math.min(180, this.width * 0.4)) : 300;
    const drawH = drawW * (365.3 / 944.0);
    const tipRatioX = 0.9895;
    const tipRatioY = 0.4058;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(tipX, tipY);
    const scale = 0.95 + lift * 0.05;
    ctx.scale(scale, scale);
    ctx.rotate(-0.18 + lift * 0.05);

    // Soft cast shadow on paper
    ctx.shadowColor = 'rgba(20, 18, 15, 0.24)';
    ctx.shadowBlur = 14 - lift * 7;
    ctx.shadowOffsetX = 8 - lift * 5;
    ctx.shadowOffsetY = 12 - lift * 7;

    ctx.drawImage(img, -drawW * tipRatioX, -drawH * tipRatioY, drawW, drawH);
    ctx.restore();
  }

  // Right hand vector illustration (mirrored hand_2 with red pen) for O
  _drawRightHand(tipX, tipY, lift, alpha = 1) {
    const img = this.rightHandImg;
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const { ctx } = this;
    const drawW = this.width < 720 ? Math.max(120, Math.min(180, this.width * 0.4)) : 300;
    const drawH = drawW * (365.3 / 944.0);
    const tipRatioX = 0.0105;
    const tipRatioY = 0.4058;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(tipX, tipY);
    const scale = 0.95 + lift * 0.05;
    ctx.scale(scale, scale);
    ctx.rotate(0.18 - lift * 0.05);

    // Soft cast shadow on paper
    ctx.shadowColor = 'rgba(20, 18, 15, 0.24)';
    ctx.shadowBlur = 14 - lift * 7;
    ctx.shadowOffsetX = -(8 - lift * 5);
    ctx.shadowOffsetY = 12 - lift * 7;

    ctx.drawImage(img, -drawW * tipRatioX, -drawH * tipRatioY, drawW, drawH);
    ctx.restore();
  }
}

import crypto from 'crypto';

/**
 * Shared RFC 6455 WebSocket hub for standalone board games (/ws/caro, /ws/chess, /ws/monopoly).
 * Runs alongside Socket.IO on the same Node http.Server without interfering with /socket.io/.
 */

const GAME_CONFIGS = {
  '/ws/caro': {
    id: 'caro',
    sideKey: 'symbol',
    sides: ['X', 'O'],
    validateMove: (msg) => Number.isInteger(msg.col) && Number.isInteger(msg.row),
    buildMovePayload: (msg, sender) => ({
      type: 'opponent_move',
      col: msg.col,
      row: msg.row,
      symbol: sender.side
    })
  },
  '/ws/chess': {
    id: 'chess',
    sideKey: 'color',
    sides: ['w', 'b'],
    validateMove: (msg) => Boolean(msg.move && typeof msg.move === 'object'),
    buildMovePayload: (msg) => ({
      type: 'opponent_move',
      move: msg.move
    })
  }
};

function createGameNamespace(config) {
  let nextClientId = 1;
  let waitingPlayer = null;
  const rooms = new Map();

  function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i += 1) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return rooms.has(code) ? generateRoomCode() : code;
  }

  function pairPlayers(p1, p2, roomId, mode) {
    const firstGoesFirst = Math.random() < 0.5;
    p1.side = firstGoesFirst ? config.sides[0] : config.sides[1];
    p2.side = firstGoesFirst ? config.sides[1] : config.sides[0];
    p1.roomId = roomId;
    p2.roomId = roomId;
    p1.wantsRematch = false;
    p2.wantsRematch = false;

    rooms.set(roomId, {
      id: roomId,
      mode,
      players: [p1, p2]
    });

    p1.sendJson({ type: 'matched', mode, roomId, [config.sideKey]: p1.side });
    p2.sendJson({ type: 'matched', mode, roomId, [config.sideKey]: p2.side });
  }

  function removeFromQueue(client) {
    if (waitingPlayer === client) {
      waitingPlayer = null;
    }
  }

  function leaveCurrentRoom(client, notifyOpponent = true) {
    removeFromQueue(client);
    if (!client.roomId) return;

    const room = rooms.get(client.roomId);
    const roomId = client.roomId;
    client.roomId = null;
    client.side = null;
    client.wantsRematch = false;

    if (!room) return;
    room.players = room.players.filter((p) => p !== client);

    for (const other of room.players) {
      if (notifyOpponent && other.alive) {
        other.sendJson({ type: 'opponent_left' });
      }
      other.roomId = null;
      other.side = null;
      other.wantsRematch = false;
    }

    rooms.delete(roomId);
  }

  function handleMessage(client, msg) {
    if (!msg || typeof msg.type !== 'string') return;

    switch (msg.type) {
      case 'find_random': {
        leaveCurrentRoom(client, true);
        if (waitingPlayer && waitingPlayer !== client && waitingPlayer.alive) {
          const opponent = waitingPlayer;
          waitingPlayer = null;
          const roomId = `R_${generateRoomCode()}`;
          pairPlayers(opponent, client, roomId, 'random');
        } else {
          waitingPlayer = client;
          client.sendJson({ type: 'waiting_random' });
        }
        break;
      }

      case 'cancel_random': {
        removeFromQueue(client);
        break;
      }

      case 'create_room': {
        leaveCurrentRoom(client, true);
        const roomId = generateRoomCode();
        rooms.set(roomId, {
          id: roomId,
          mode: 'invite',
          players: [client]
        });
        client.roomId = roomId;
        client.wantsRematch = false;
        client.sendJson({ type: 'room_created', roomId });
        break;
      }

      case 'join_room': {
        const roomId = String(msg.roomId || '').trim().toUpperCase();
        const room = rooms.get(roomId);
        if (!room) {
          client.sendJson({ type: 'room_error', message: `Không tìm thấy phòng "${roomId}".` });
          return;
        }
        if (room.players.length >= 2) {
          client.sendJson({ type: 'room_error', message: `Phòng "${roomId}" đã đủ 2 người chơi.` });
          return;
        }
        if (room.players[0] === client) {
          return;
        }
        leaveCurrentRoom(client, true);
        const host = room.players[0];
        if (!host || !host.alive) {
          rooms.delete(roomId);
          client.sendJson({ type: 'room_error', message: `Chủ phòng "${roomId}" đã rời đi.` });
          return;
        }
        pairPlayers(host, client, roomId, 'invite');
        break;
      }

      case 'leave_room': {
        leaveCurrentRoom(client, true);
        break;
      }

      case 'move': {
        if (!client.roomId || !config.validateMove(msg)) return;
        const room = rooms.get(client.roomId);
        if (!room || room.players.length < 2) return;
        const other = room.players.find((p) => p !== client);
        if (other && other.alive) {
          other.sendJson(config.buildMovePayload(msg, client));
        }
        break;
      }

      case 'new_game_request': {
        if (!client.roomId) return;
        const room = rooms.get(client.roomId);
        if (!room || room.players.length < 2) return;

        client.wantsRematch = true;
        const other = room.players.find((p) => p !== client);
        if (!other || !other.alive) return;

        if (other.wantsRematch) {
          const [p1, p2] = room.players;
          p1.wantsRematch = false;
          p2.wantsRematch = false;
          const prevP1Side = p1.side;
          p1.side = p2.side || config.sides[1];
          p2.side = prevP1Side || config.sides[0];
          p1.sendJson({ type: 'new_game_start', [config.sideKey]: p1.side });
          p2.sendJson({ type: 'new_game_start', [config.sideKey]: p2.side });
        } else {
          other.sendJson({ type: 'opponent_wants_new_game' });
        }
        break;
      }

      default:
        break;
    }
  }

  return {
    createClient(sendFrame, closeSocket) {
      const client = {
        id: nextClientId++,
        alive: true,
        roomId: null,
        side: null,
        wantsRematch: false,
        sendJson(obj) {
          if (!client.alive) return;
          sendFrame(0x1, Buffer.from(JSON.stringify(obj), 'utf8'));
        },
        onMessage: (raw) => handleMessage(client, raw),
        onClose: () => {
          if (!client.alive) return;
          client.alive = false;
          leaveCurrentRoom(client, true);
          closeSocket();
        }
      };
      return client;
    }
  };
}

function encodeWsFrame(opcode, payloadBuffer) {
  const len = payloadBuffer.length;
  let header;
  if (len < 126) {
    header = Buffer.allocUnsafe(2);
    header[0] = 0x80 | (opcode & 0x0f);
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.allocUnsafe(4);
    header[0] = 0x80 | (opcode & 0x0f);
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.allocUnsafe(10);
    header[0] = 0x80 | (opcode & 0x0f);
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payloadBuffer]);
}

function tryConsumeWsFrame(buffer) {
  if (buffer.length < 2) return null;
  const firstByte = buffer[0];
  const secondByte = buffer[1];
  const opcode = firstByte & 0x0f;
  const masked = (secondByte & 0x80) !== 0;
  let payloadLen = secondByte & 0x7f;
  let offset = 2;

  if (payloadLen === 126) {
    if (buffer.length < offset + 2) return null;
    payloadLen = buffer.readUInt16BE(offset);
    offset += 2;
  } else if (payloadLen === 127) {
    if (buffer.length < offset + 8) return null;
    payloadLen = Number(buffer.readBigUInt64BE(offset));
    offset += 8;
  }

  let maskKey = null;
  if (masked) {
    if (buffer.length < offset + 4) return null;
    maskKey = buffer.subarray(offset, offset + 4);
    offset += 4;
  }

  if (buffer.length < offset + payloadLen) return null;
  const payload = Buffer.from(buffer.subarray(offset, offset + payloadLen));
  if (masked && maskKey) {
    for (let i = 0; i < payload.length; i += 1) {
      payload[i] ^= maskKey[i % 4];
    }
  }

  return {
    opcode,
    payload,
    remaining: buffer.subarray(offset + payloadLen)
  };
}

const MONOPOLY_BOT_NAMES = [
  'Bạn',
  'Chị Ba',
  'Anh Tư',
  'Cô Út',
  'Chú Bảy',
  'Bé Na'
];

function createMonopolyNamespace() {
  let nextClientId = 1;
  let randomQueue = [];
  const rooms = new Map();

  function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i += 1) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return rooms.has(code) ? generateRoomCode() : code;
  }

  function sanitizeName(raw, fallback) {
    const cleaned = String(raw ?? '').trim().slice(0, 24);
    return cleaned || fallback;
  }

  function clampInt(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
  }

  function defaultStreetForPlayers(count) {
    if (count >= 6) return 6;
    if (count === 5) return 5;
    return 4;
  }

  function createDefaultSlots(hostClient, hostName) {
    return Array.from({ length: 6 }, (_, idx) => ({
      client: idx === 0 ? hostClient : null,
      name: idx === 0 ? hostName : MONOPOLY_BOT_NAMES[idx],
      teamId: idx % 2
    }));
  }

  function getConnectedClients(room) {
    return room.slots.map((s) => s.client).filter((c) => c && c.alive);
  }

  function serializeRoom(room, viewerClient) {
    const activeSlots = room.slots.slice(0, room.settings.playerCount).map((s, idx) => ({
      slot: idx,
      name: s.name,
      connected: Boolean(s.client && s.client.alive),
      isHost: idx === room.hostSlot,
      isYou: s.client === viewerClient,
      teamId: s.teamId
    }));
    const connectedCount = activeSlots.filter((s) => s.connected).length;
    return {
      roomId: room.id,
      mode: room.mode,
      started: room.started,
      hostSlot: room.hostSlot,
      yourSlot: viewerClient.slot,
      settings: { ...room.settings },
      connectedCount,
      slots: activeSlots
    };
  }

  function broadcastRoomState(room) {
    for (const s of room.slots) {
      if (s.client && s.client.alive) {
        s.client.sendJson({ type: 'room_state', room: serializeRoom(room, s.client) });
      }
    }
  }

  function removeFromQueue(client) {
    randomQueue = randomQueue.filter((c) => c !== client && c.alive);
  }

  function leaveCurrentRoom(client) {
    removeFromQueue(client);
    if (!client.roomId) return;

    const room = rooms.get(client.roomId);
    const prevSlot = client.slot;
    client.roomId = null;
    client.slot = null;

    if (!room) return;
    let leftName = `Người chơi ${(prevSlot ?? 0) + 1}`;
    if (Number.isInteger(prevSlot) && room.slots[prevSlot]) {
      leftName = room.slots[prevSlot].name;
      room.slots[prevSlot].client = null;
      if (!room.started && prevSlot > 0) {
        room.slots[prevSlot].name = MONOPOLY_BOT_NAMES[prevSlot] || `Bot ${prevSlot + 1}`;
      }
    }

    const remaining = getConnectedClients(room);
    if (remaining.length === 0) {
      rooms.delete(room.id);
      return;
    }

    if (room.hostSlot === prevSlot || !room.slots[room.hostSlot]?.client?.alive) {
      const nextHost = room.slots.findIndex((s) => s.client && s.client.alive);
      if (nextHost >= 0) room.hostSlot = nextHost;
    }

    if (!room.started) {
      broadcastRoomState(room);
    } else {
      for (const c of remaining) {
        c.sendJson({
          type: 'player_left',
          slot: prevSlot,
          playerName: leftName,
          newHostSlot: room.hostSlot
        });
      }
    }
  }

  function launchMatch(room) {
    room.started = true;
    room.seq = 0;
    const seed = Math.floor(Math.random() * 0x7ffffffe) + 1;
    const activeSlots = room.slots.slice(0, room.settings.playerCount);
    const playersConfig = activeSlots.map((s) => ({
      name: s.name,
      isAI: !(s.client && s.client.alive),
      teamId: room.settings.teamMode ? s.teamId : null
    }));

    for (const s of activeSlots) {
      if (s.client && s.client.alive) {
        s.client.sendJson({
          type: 'match_start',
          roomId: room.id,
          mode: room.mode,
          seed,
          hostSlot: room.hostSlot,
          yourSlot: s.client.slot,
          config: {
            playersConfig,
            streetCount: room.settings.streetCount,
            startingCash: room.settings.startingCash,
            winTarget: room.settings.winTarget,
            teamMode: room.settings.teamMode
          }
        });
      }
    }
  }

  function handleMessage(client, msg) {
    if (!msg || typeof msg.type !== 'string') return;

    switch (msg.type) {
      case 'find_random': {
        leaveCurrentRoom(client);
        client.displayName = sanitizeName(msg.name, 'Người chơi');
        randomQueue = randomQueue.filter((c) => c.alive && c !== client);

        if (randomQueue.length > 0) {
          const opponent = randomQueue.shift();
          const roomId = `R_${generateRoomCode()}`;
          const slots = createDefaultSlots(opponent, sanitizeName(opponent.displayName, 'Người chơi 1'));
          slots[1].client = client;
          slots[1].name = sanitizeName(client.displayName, 'Người chơi 2');
          if (slots[1].name === slots[0].name) {
            slots[0].name = `${slots[0].name} (1)`;
            slots[1].name = `${slots[1].name} (2)`;
          }

          const room = {
            id: roomId,
            mode: 'random',
            started: false,
            seq: 0,
            hostSlot: 0,
            settings: {
              playerCount: 2,
              streetCount: 4,
              startingCash: 1500,
              winTarget: 4500,
              teamMode: false
            },
            slots
          };
          rooms.set(roomId, room);
          opponent.roomId = roomId;
          opponent.slot = 0;
          client.roomId = roomId;
          client.slot = 1;
          launchMatch(room);
        } else {
          randomQueue.push(client);
          client.sendJson({ type: 'waiting_random', queueSize: randomQueue.length });
        }
        break;
      }

      case 'cancel_random': {
        removeFromQueue(client);
        client.sendJson({ type: 'left_room' });
        break;
      }

      case 'create_room': {
        leaveCurrentRoom(client);
        const hostName = sanitizeName(msg.name, 'Chủ Phòng');
        const reqSettings = msg.settings || {};
        const playerCount = clampInt(reqSettings.playerCount, 2, 6, 4);
        const streetCount = clampInt(reqSettings.streetCount, 4, 6, defaultStreetForPlayers(playerCount));
        const startingCash = [1200, 1500, 2000].includes(Number(reqSettings.startingCash))
          ? Number(reqSettings.startingCash)
          : 1500;
        const winTarget = [0, 3500, 4500, 6000, 8500].includes(Number(reqSettings.winTarget))
          ? Number(reqSettings.winTarget)
          : 4500;
        const teamMode = Boolean(reqSettings.teamMode);

        const roomId = generateRoomCode();
        const slots = createDefaultSlots(client, hostName);
        const room = {
          id: roomId,
          mode: 'invite',
          started: false,
          seq: 0,
          hostSlot: 0,
          settings: { playerCount, streetCount, startingCash, winTarget, teamMode },
          slots
        };
        rooms.set(roomId, room);
        client.roomId = roomId;
        client.slot = 0;
        broadcastRoomState(room);
        break;
      }

      case 'join_room': {
        const roomId = String(msg.roomId || '').trim().toUpperCase();
        const room = rooms.get(roomId);
        if (!room) {
          client.sendJson({ type: 'room_error', message: `Không tìm thấy phòng "${roomId}".` });
          return;
        }
        if (room.started) {
          client.sendJson({ type: 'room_error', message: `Phòng "${roomId}" đã bắt đầu chơi.` });
          return;
        }
        if (client.roomId === roomId) {
          broadcastRoomState(room);
          return;
        }

        const openIdx = room.slots
          .slice(0, room.settings.playerCount)
          .findIndex((s) => !s.client || !s.client.alive);
        if (openIdx === -1) {
          client.sendJson({ type: 'room_error', message: `Phòng "${roomId}" đã đủ ${room.settings.playerCount} người chơi.` });
          return;
        }

        leaveCurrentRoom(client);
        room.slots[openIdx].client = client;
        room.slots[openIdx].name = sanitizeName(msg.name, `Người chơi ${openIdx + 1}`);
        client.roomId = roomId;
        client.slot = openIdx;
        broadcastRoomState(room);
        break;
      }

      case 'update_room': {
        if (!client.roomId) return;
        const room = rooms.get(client.roomId);
        if (!room || room.started) return;

        if (typeof msg.playerName === 'string' && Number.isInteger(client.slot)) {
          room.slots[client.slot].name = sanitizeName(msg.playerName, room.slots[client.slot].name);
        }

        if (Number.isInteger(msg.cycleTeamSlot)) {
          const idx = msg.cycleTeamSlot;
          if (
            idx >= 0 &&
            idx < room.settings.playerCount &&
            (client.slot === room.hostSlot || idx === client.slot)
          ) {
            const maxTeams = room.settings.playerCount <= 2 ? 2 : 3;
            room.slots[idx].teamId = ((room.slots[idx].teamId ?? 0) + 1) % maxTeams;
          }
        }

        if (msg.settings && client.slot === room.hostSlot) {
          const s = msg.settings;
          const connectedClients = room.slots
            .map((slotObj, idx) => ({ slotObj, idx }))
            .filter(({ slotObj }) => slotObj.client && slotObj.client.alive);
          const minPlayers = Math.max(2, connectedClients.length);
          if (s.playerCount !== undefined) {
            const nextCount = clampInt(s.playerCount, minPlayers, 6, room.settings.playerCount);
            // Move any connected player sitting past nextCount into the first open slot
            for (let i = nextCount; i < 6; i += 1) {
              if (room.slots[i].client && room.slots[i].client.alive) {
                const target = room.slots.slice(0, nextCount).findIndex((x) => !x.client || !x.client.alive);
                if (target >= 0) {
                  const moving = room.slots[i].client;
                  room.slots[target].client = moving;
                  room.slots[target].name = room.slots[i].name;
                  room.slots[target].teamId = room.slots[i].teamId;
                  moving.slot = target;
                  if (room.hostSlot === i) room.hostSlot = target;
                  room.slots[i].client = null;
                  room.slots[i].name = MONOPOLY_BOT_NAMES[i] || `Bot ${i + 1}`;
                }
              }
            }
            room.settings.playerCount = nextCount;
          }
          if (s.streetCount !== undefined) {
            room.settings.streetCount = clampInt(s.streetCount, 4, 6, room.settings.streetCount);
          }
          if ([1200, 1500, 2000].includes(Number(s.startingCash))) {
            room.settings.startingCash = Number(s.startingCash);
          }
          if ([0, 3500, 4500, 6000, 8500].includes(Number(s.winTarget))) {
            room.settings.winTarget = Number(s.winTarget);
          }
          if (typeof s.teamMode === 'boolean') {
            room.settings.teamMode = s.teamMode;
          }
        }

        broadcastRoomState(room);
        break;
      }

      case 'start_online_match': {
        if (!client.roomId) return;
        const room = rooms.get(client.roomId);
        if (!room || room.started) return;
        if (client.slot !== room.hostSlot) {
          client.sendJson({ type: 'room_error', message: 'Chỉ chủ phòng mới có thể bắt đầu ván đấu.' });
          return;
        }
        const connectedCount = room.slots
          .slice(0, room.settings.playerCount)
          .filter((s) => s.client && s.client.alive).length;
        if (connectedCount < 2) {
          client.sendJson({ type: 'room_error', message: 'Cần ít nhất 2 người chơi thật trong phòng để bắt đầu!' });
          return;
        }
        if (room.settings.teamMode) {
          const teamIds = new Set(room.slots.slice(0, room.settings.playerCount).map((s) => s.teamId));
          if (teamIds.size < 2) {
            client.sendJson({ type: 'room_error', message: 'Chế độ chia đội cần ít nhất 2 đội khác nhau!' });
            return;
          }
        }
        launchMatch(room);
        break;
      }

      case 'game_action': {
        if (!client.roomId || typeof msg.action !== 'string') return;
        const room = rooms.get(client.roomId);
        if (!room || !room.started) return;

        room.seq += 1;
        const out = {
          type: 'game_action',
          seq: room.seq,
          slot: Number.isInteger(msg.slot) ? msg.slot : client.slot,
          action: msg.action,
          payload: msg.payload && typeof msg.payload === 'object' ? msg.payload : {}
        };
        for (const c of getConnectedClients(room)) {
          c.sendJson(out);
        }
        break;
      }

      case 'leave_room': {
        leaveCurrentRoom(client);
        client.sendJson({ type: 'left_room' });
        break;
      }

      default:
        break;
    }
  }

  return {
    createClient(sendFrame, closeSocket) {
      const client = {
        id: nextClientId++,
        alive: true,
        roomId: null,
        slot: null,
        displayName: 'Người chơi',
        sendJson(obj) {
          if (!client.alive) return;
          sendFrame(0x1, Buffer.from(JSON.stringify(obj), 'utf8'));
        },
        onMessage: (raw) => handleMessage(client, raw),
        onClose: () => {
          if (!client.alive) return;
          client.alive = false;
          leaveCurrentRoom(client);
          closeSocket();
        }
      };
      return client;
    }
  };
}

/**
 * Attaches upgrade handlers for /ws/caro, /ws/chess, and /ws/monopoly onto an existing HTTP server.
 */
export function attachBoardWsHub(httpServer) {
  const namespaces = new Map([
    ...Object.entries(GAME_CONFIGS).map(([route, cfg]) => [route, createGameNamespace(cfg)]),
    ['/ws/monopoly', createMonopolyNamespace()]
  ]);

  httpServer.on('upgrade', (req, socket, head) => {
    let pathname = '';
    try {
      pathname = new URL(req.url || '', 'http://localhost').pathname;
    } catch {
      return;
    }

    const ns = namespaces.get(pathname);
    if (!ns) {
      // Leave /socket.io/ and any other upgrade paths untouched
      return;
    }

    const key = req.headers['sec-websocket-key'];
    if (!key) {
      socket.destroy();
      return;
    }

    const accept = crypto
      .createHash('sha1')
      .update(`${key}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`, 'binary')
      .digest('base64');

    socket.write(
      [
        'HTTP/1.1 101 Switching Protocols',
        'Upgrade: websocket',
        'Connection: Upgrade',
        `Sec-WebSocket-Accept: ${accept}`,
        '\r\n'
      ].join('\r\n')
    );

    const sendFrame = (opcode, buf) => {
      if (!socket.destroyed && socket.writable) {
        socket.write(encodeWsFrame(opcode, buf));
      }
    };

    const client = ns.createClient(sendFrame, () => {
      if (!socket.destroyed) socket.end();
    });

    let recvBuffer = head && head.length ? Buffer.from(head) : Buffer.alloc(0);

    const processBuffer = () => {
      while (true) {
        const frame = tryConsumeWsFrame(recvBuffer);
        if (!frame) break;
        recvBuffer = frame.remaining;

        if (frame.opcode === 0x8) {
          sendFrame(0x8, Buffer.alloc(0));
          client.onClose();
          break;
        }
        if (frame.opcode === 0x9) {
          sendFrame(0xA, frame.payload);
          continue;
        }
        if (frame.opcode === 0x1 || frame.opcode === 0x0) {
          try {
            const msg = JSON.parse(frame.payload.toString('utf8'));
            client.onMessage(msg);
          } catch {
            // ignore malformed JSON
          }
        }
      }
    };

    if (recvBuffer.length > 0) {
      processBuffer();
    }

    socket.on('data', (chunk) => {
      recvBuffer = Buffer.concat([recvBuffer, chunk]);
      processBuffer();
    });

    socket.on('close', () => client.onClose());
    socket.on('error', () => client.onClose());
  });
}

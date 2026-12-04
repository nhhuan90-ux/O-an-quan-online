import crypto from 'crypto';

/**
 * Shared RFC 6455 WebSocket hub for standalone board games (/ws/caro and /ws/chess).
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

/**
 * Attaches upgrade handlers for /ws/caro and /ws/chess onto an existing HTTP server.
 */
export function attachBoardWsHub(httpServer) {
  const namespaces = new Map(
    Object.entries(GAME_CONFIGS).map(([route, cfg]) => [route, createGameNamespace(cfg)])
  );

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

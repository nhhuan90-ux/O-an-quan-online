// WebSocket client for Online Random Matchmaking & Invite Friend rooms

export class CaroNetwork {
  constructor(onEvent) {
    this.ws = null;
    this.onEvent = onEvent;
    this.connected = false;
  }

  connect() {
    return new Promise((resolve, reject) => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        resolve();
        return;
      }

      const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
      const url = `${proto}//${location.host}/ws/caro`;
      this.ws = new WebSocket(url);

      this.ws.onopen = () => {
        this.connected = true;
        resolve();
      };

      this.ws.onerror = (err) => {
        this.connected = false;
        reject(err);
      };

      this.ws.onclose = () => {
        this.connected = false;
        this.onEvent({ type: 'disconnected' });
      };

      this.ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          this.onEvent(msg);
        } catch {
          // ignore
        }
      };
    });
  }

  send(obj) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(obj));
    }
  }

  findRandom() {
    this.send({ type: 'find_random' });
  }

  cancelRandom() {
    this.send({ type: 'cancel_random' });
  }

  createRoom() {
    this.send({ type: 'create_room' });
  }

  joinRoom(roomId) {
    this.send({ type: 'join_room', roomId });
  }

  leaveRoom() {
    this.send({ type: 'leave_room' });
  }

  sendMove(col, row) {
    this.send({ type: 'move', col, row });
  }

  requestNewGame() {
    this.send({ type: 'new_game_request' });
  }
}

// WebSocket client for Online Random Matchmaking & Invite Friend rooms

export class ChessNetwork {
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
      this.ws = new WebSocket(`${proto}//${location.host}/ws/chess`);
      this.ws.onopen = () => { this.connected = true; resolve(); };
      this.ws.onerror = (err) => { this.connected = false; reject(err); };
      this.ws.onclose = () => { this.connected = false; this.onEvent({ type: 'disconnected' }); };
      this.ws.onmessage = (ev) => {
        try { this.onEvent(JSON.parse(ev.data)); } catch {}
      };
    });
  }

  send(obj) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(obj));
    }
  }

  findRandom() { this.send({ type: 'find_random' }); }
  createRoom() { this.send({ type: 'create_room' }); }
  joinRoom(roomId) { this.send({ type: 'join_room', roomId }); }
  leaveRoom() { this.send({ type: 'leave_room' }); }
  sendMove(move) { this.send({ type: 'move', move }); }
  requestNewGame() { this.send({ type: 'new_game_request' }); }
}

import { ROOM_EVENTS, validateRoomMessage } from './room-protocol.js';
/** Supabase Realtime adapter. Authorization must be enforced server-side. */
export class RoomTransport {
  #client; #channel = null; #roomCode = null; #handlers = new Map(); #status = 'closed';
  constructor(client) { if (!client || typeof client.channel !== 'function') throw new TypeError('Supabase client with channel() required'); this.#client = client; }
  get status() { return this.#status; }
  get roomCode() { return this.#roomCode; }
  async connect(roomCode) {
    if (typeof roomCode !== 'string' || !/^[A-Z0-9]{4,12}$/.test(roomCode)) throw new TypeError('Invalid room code');
    await this.disconnect(); this.#roomCode = roomCode;
    const ch = this.#client.channel('room:' + roomCode, { config: { broadcast: { self: false, ack: true }, presence: { key: 'player' } } });
    ch.on('broadcast', { event: ROOM_EVENTS.COMMAND }, p => this.#dispatch(ROOM_EVENTS.COMMAND, p));
    ch.on('broadcast', { event: ROOM_EVENTS.SNAPSHOT }, p => this.#dispatch(ROOM_EVENTS.SNAPSHOT, p));
    this.#channel = ch;
    ch.subscribe(status => { this.#status = status; });
    return this;
  }
  on(event, handler) {
    if (![ROOM_EVENTS.COMMAND, ROOM_EVENTS.SNAPSHOT].includes(event) || typeof handler !== 'function') throw new TypeError('Invalid event handler');
    const set = this.#handlers.get(event) ?? new Set(); set.add(handler); this.#handlers.set(event, set);
    return () => set.delete(handler);
  }
  sendCommand(data) { return this.#send(ROOM_EVENTS.COMMAND, data, 'command'); }
  sendSnapshot(data) { return this.#send(ROOM_EVENTS.SNAPSHOT, data, 'snapshot'); }
  async #send(event, data, type) {
    if (!this.#channel || this.#status !== 'SUBSCRIBED') throw new Error('Room transport is not subscribed');
    const message = { ...data, type, roomCode: this.#roomCode };
    const check = validateRoomMessage(message, type); if (!check.valid) throw new TypeError(check.reason);
    const result = await this.#channel.send({ type: 'broadcast', event, payload: message });
    if (result !== 'ok') throw new Error('Realtime send failed: ' + String(result));
    return { sent: true, messageId: message.messageId };
  }
  #dispatch(event, payload) {
    const m = payload?.payload ?? payload; const type = event === ROOM_EVENTS.COMMAND ? 'command' : 'snapshot';
    if (!validateRoomMessage(m, type).valid || m.roomCode !== this.#roomCode) return;
    for (const fn of this.#handlers.get(event) ?? []) fn(m);
  }
  async disconnect() { if (this.#channel) await this.#client.removeChannel(this.#channel); this.#channel = null; this.#roomCode = null; this.#status = 'closed'; }
}

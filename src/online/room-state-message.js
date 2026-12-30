export const ROOM_STATE_MESSAGE = 'room-state:v1';
export function makeRoomStateMessage(snapshot, messageId) {
  if (!snapshot || typeof snapshot.roomId !== 'string' || !Number.isSafeInteger(snapshot.revision) || snapshot.revision < 0) throw new TypeError('Invalid room snapshot');
  if (typeof messageId !== 'string' || !messageId.trim()) throw new TypeError('messageId is required');
  return { type: ROOM_STATE_MESSAGE, messageId, roomId: snapshot.roomId, revision: snapshot.revision, state: structuredClone(snapshot.state) };
}
export function readRoomStateMessage(message, expectedRoomId) {
  if (!message || message.type !== ROOM_STATE_MESSAGE || message.roomId !== expectedRoomId || typeof message.messageId !== 'string' || !Number.isSafeInteger(message.revision) || message.revision < 0 || !Object.hasOwn(message, 'state')) return { valid: false, reason: 'INVALID_MESSAGE' };
  return { valid: true, snapshot: { roomId: message.roomId, revision: message.revision, state: structuredClone(message.state) } };
}

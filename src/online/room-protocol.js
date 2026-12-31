export const ROOM_EVENTS = Object.freeze({ COMMAND: 'kv:command', SNAPSHOT: 'kv:snapshot', PRESENCE: 'kv:presence' });
const ID_RE = /^[A-Za-z0-9_-]{8,80}$/;
export function validateRoomMessage(message, expectedType) {
  if (!message || typeof message !== 'object' || Array.isArray(message)) return { valid: false, reason: 'MESSAGE_NOT_OBJECT' };
  if (message.type !== expectedType) return { valid: false, reason: 'WRONG_TYPE' };
  if (typeof message.messageId !== 'string' || !ID_RE.test(message.messageId)) return { valid: false, reason: 'INVALID_MESSAGE_ID' };
  if (typeof message.roomCode !== 'string' || !/^[A-Z0-9]{4,12}$/.test(message.roomCode)) return { valid: false, reason: 'INVALID_ROOM_CODE' };
  if (!Number.isSafeInteger(message.sentAt) || message.sentAt < 0) return { valid: false, reason: 'INVALID_SENT_AT' };
  return { valid: true };
}

const ROLES = new Set(['host', 'player']); const ID_RE = /^[A-Za-z0-9_-]{1,80}$/;
export function validateCommandEnvelope(e, c) {
  if (!e || typeof e !== 'object' || Array.isArray(e)) return { ok: false, code: 'INVALID_ENVELOPE' };
  if (!c || typeof c !== 'object') return { ok: false, code: 'INVALID_CONTEXT' };
  for (const key of ['commandId','roomId','actorId','type','expectedRevision','payload']) if (!(key in e)) return { ok: false, code: 'MISSING_FIELD', field: key };
  if (![e.commandId,e.roomId,e.actorId,e.type].every(v => typeof v === 'string' && ID_RE.test(v))) return { ok: false, code: 'INVALID_IDENTIFIER' };
  if (e.roomId !== c.roomId) return { ok: false, code: 'ROOM_MISMATCH' };
  if (typeof c.actorId !== 'string' || e.actorId !== c.actorId) return { ok: false, code: 'ACTOR_MISMATCH' };
  if (!ROLES.has(c.role)) return { ok: false, code: 'INVALID_ROLE' };
  if (c.role === 'player' && e.type === 'start_game') return { ok: false, code: 'HOST_ONLY_COMMAND' };
  if (!Number.isSafeInteger(e.expectedRevision) || e.expectedRevision < 0) return { ok: false, code: 'INVALID_REVISION' };
  if (!Number.isSafeInteger(c.currentRevision) || c.currentRevision < 0) return { ok: false, code: 'INVALID_CONTEXT_REVISION' };
  if (e.expectedRevision !== c.currentRevision) return { ok: false, code: 'STALE_REVISION', expected: c.currentRevision, received: e.expectedRevision };
  if (!e.payload || typeof e.payload !== 'object' || Array.isArray(e.payload)) return { ok: false, code: 'INVALID_PAYLOAD' };
  return { ok: true, command: Object.freeze({ commandId:e.commandId, roomId:e.roomId, actorId:e.actorId, type:e.type, expectedRevision:e.expectedRevision, payload:structuredClone(e.payload) }) };
}
export function createCommandEnvelope({ commandId, roomId, actorId, type, expectedRevision, payload }) { return { commandId, roomId, actorId, type, expectedRevision, payload: payload ?? {} }; }

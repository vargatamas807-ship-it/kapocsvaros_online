/** Isolated revisioned state synchronizer; not a server-side authority. */
export function createRoomState({ roomId, initialState, validateState = () => true }) {
  if (typeof roomId !== 'string' || !roomId.trim()) throw new TypeError('roomId is required');
  if (typeof validateState !== 'function' || !validateState(initialState)) throw new TypeError('initialState is invalid');
  let state = structuredClone(initialState), revision = 0;
  const snapshot = () => ({ roomId, revision, state: structuredClone(state) });
  function applySnapshot(incoming) {
    if (!incoming || incoming.roomId !== roomId || !Number.isSafeInteger(incoming.revision) || incoming.revision < 0) return { applied: false, reason: 'INVALID_SNAPSHOT', current: snapshot() };
    if (incoming.revision <= revision) return { applied: false, reason: 'STALE_OR_DUPLICATE', current: snapshot() };
    if (!validateState(incoming.state)) return { applied: false, reason: 'INVALID_STATE', current: snapshot() };
    state = structuredClone(incoming.state); revision = incoming.revision; return { applied: true, current: snapshot() };
  }
  function commit(nextState, expectedRevision = revision) {
    if (expectedRevision !== revision) return { committed: false, reason: 'REVISION_CONFLICT', current: snapshot() };
    if (!validateState(nextState)) return { committed: false, reason: 'INVALID_STATE', current: snapshot() };
    state = structuredClone(nextState); revision += 1; return { committed: true, current: snapshot() };
  }
  return Object.freeze({ snapshot, applySnapshot, commit });
}

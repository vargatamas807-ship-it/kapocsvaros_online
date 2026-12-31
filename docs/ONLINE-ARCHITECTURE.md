# Online architecture foundation

The earlier online-room modules have been collected in the active repository.

- `room-protocol.js`: validates room message envelopes.
- `room-transport.js`: Supabase Realtime broadcast adapter.
- `room-state-message.js`: versioned snapshot message encoding/decoding.
- `room-state.js`: isolated revision-based state synchronizer.
- `command-gate.js`: validates command envelopes, actor/room identity, role and revision.

## Security boundary

These are client-side integration foundations. They do **not** provide server-side authorization, durable storage, transactional game commands, or protection against a modified client. A room code and a Realtime channel are not security credentials. Before public multiplayer use, commands must be checked and committed by Supabase RPC/database functions under correctly configured RLS policies.

## Tests

Run `npm test` with Node.js 18 or newer. Tests use mock Realtime channels; they do not prove that a real Supabase project or two separate phones work end-to-end.

## Remaining game-specific work

The physical catalog for all 57 double-sided location tiles (114 sides / 456 edges) is not yet verified. Do not infer tile-edge/tree geometry from names or placeholder data. Full official scoring and placement validation must wait for that catalog. The current browser interface is still a prototype until it is connected to an authoritative server-side game engine.

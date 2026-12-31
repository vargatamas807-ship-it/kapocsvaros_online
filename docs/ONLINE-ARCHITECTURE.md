# Online architecture foundation

The earlier online-room modules have been collected in the active repository.

- `room-protocol.js`: validates room message envelopes.
- `room-transport.js`: Supabase Realtime broadcast adapter.
- `room-state-message.js`: versioned snapshot message encoding/decoding.
- `room-state.js`: isolated revision-based state synchronizer.
- `command-gate.js`: validates command envelopes, actor/room identity, role and revision.
- Browser room actions now route through the starting player's host client; the host checks game-phase and role rules, publishes monotonically revisioned snapshots, and saves its own room snapshot locally so a returning host can restore and republish it.

## Security boundary

The host-client flow reduces conflicting writes and supports basic reconnect/state replay, but it is **not server-authoritative**: the host is a player's browser, local snapshot storage is not shared durable storage, and a modified client can impersonate another player. It does **not** provide server-side authorization, durable database persistence, transactional game commands, or protection against a modified client. A room code and a Realtime channel are not security credentials. The current app now creates/joins rooms through authenticated RPCs and saves host snapshots with revision checks. Private Realtime channels are protected by membership-based policies. If Supabase Anonymous Sign-Ins are disabled, the app falls back to public Realtime rooms so the game remains usable; this fallback is not private and does not persist the game to the database. For private, durable online rooms, enable Anonymous Sign-Ins and disable public Realtime channel access in the Supabase project settings. Host failover and fully server-authoritative game commands remain future work.

## Tests

Run `npm test` with Node.js 18 or newer. Tests use mock Realtime channels; they do not prove that a real Supabase project or two separate phones work end-to-end.

## Remaining game-specific work

The physical catalog for all 57 double-sided location tiles (114 sides / 456 edges) is not yet verified. Do not infer tile-edge/tree geometry from names or placeholder data. Full official scoring and placement validation must wait for that catalog. The current browser interface is still a prototype until it is connected to an authoritative server-side game engine.

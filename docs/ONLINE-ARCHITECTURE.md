# Online architecture foundation

The earlier online-room modules have been collected in the active repository.

- `room-protocol.js`: validates room message envelopes.
- `room-transport.js`: Supabase Realtime broadcast adapter.
- `room-state-message.js`: versioned snapshot message encoding/decoding.
- `room-state.js`: isolated revision-based state synchronizer.
- `command-gate.js`: validates command envelopes, actor/room identity, role and revision.
- Browser room actions now route through the starting player's host client; the host checks game-phase and role rules, publishes monotonically revisioned snapshots, and saves its own room snapshot locally so a returning host can restore and republish it.

## Security boundary

The host-client flow reduces conflicting writes and supports basic reconnect/state replay, but it is **not fully server-authoritative**: the host is a player's browser, and a modified host client can still submit a fabricated game state. Room creation, joining, and snapshot writes are restricted to authenticated RPCs; direct client table writes are revoked except for reading room state and deleting the caller's own membership. The snapshot RPC validates the basic state shape, phase/round, unique player IDs, host presence, and the host's room membership; players who leave mid-game do not block later snapshots before saving. Public RPCs are `SECURITY INVOKER` wrappers; privileged implementations live in the non-exposed `private` schema. Snapshot saves validate host identity, revision, game phase, and human room membership, and reject null or malformed inputs. The Supabase security advisor reports no current security warnings. Private Realtime channels are protected by membership-based policies. Room membership visibility uses a non-exposed `private.is_game_room_member` SECURITY DEFINER predicate, avoiding recursive RLS policy evaluation; direct table writes are restricted to the required leave operation. If Supabase Anonymous Sign-Ins are disabled, the app falls back to public Realtime rooms; this fallback is not private and does not persist the game to the database. For private, durable online rooms, enable Anonymous Sign-Ins and disable public Realtime channel access in the Supabase project settings. Host failover and server-side rule execution remain future work.

## Tests

Run `npm test` with Node.js 18 or newer. Tests use mock Realtime channels; they do not prove that a real Supabase project or two separate phones work end-to-end.

## Remaining game-specific work

The physical catalog for all 57 double-sided location tiles (114 sides / 456 edges) is not yet verified. Do not infer tile-edge/tree geometry from names or placeholder data. Full official scoring and placement validation must wait for that catalog. The current browser interface is still a prototype until it is connected to an authoritative server-side game engine.

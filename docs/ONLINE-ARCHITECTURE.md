# Online architecture

## Current flow

- The room creator's browser is the temporary authoritative host for the active game.
- Other clients send player commands to the host; the game engine checks the active phase and role before applying each action.
- The host saves revisioned snapshots through the Supabase `save_game_state` RPC and broadcasts the accepted snapshot.
- Rejoining clients request the latest state. The host can restore its own cached snapshot and publish it again.
- Both phones can request the start; the room creator is responsible for starting the shared game.

## Security boundary

Room creation, joining, and snapshot writes use authenticated RPCs. Direct client table writes are restricted except for deleting the caller's own membership. The snapshot RPC validates host identity, revision, game phase, round, state shape, unique player IDs, host presence, and room membership. Public RPCs are `SECURITY INVOKER` wrappers; privileged implementations live in the non-exposed `private` schema. Private Realtime channels are protected by membership-based policies. The Supabase security advisor previously reported no current warnings.

The browser host is not a full server authority: a modified host client could still fabricate a game state. Automatic host failover and server-side re-execution of every game rule remain future work. If Anonymous Sign-Ins are disabled, the app may fall back to public Realtime rooms; that fallback is not private and does not provide durable database-backed state.

## Game rules and scoring

The physical catalog contains 57 two-sided location tiles and six two-sided bonus tiles. Each side of every normal location tile has four half-tree markers. Each bonus side has three tree-bearing edges and one coloured, tree-free edge. The scoring engine rotates edge metadata with the tile and counts only full-edge horizontal/vertical contacts; the bonus tile's coloured side contributes no tree. Road artwork is decorative and does not affect scoring. Final scoring occurs after round six only.

## Validation still required

Automated tests cover game flow, tile rotation, scoring, AI choices, room message handling, and state revision handling. They do not prove a real Supabase deployment on two separate phones. A two-device end-to-end session and host-disconnect test remain necessary. The visual tile faces are represented with names and edge markers rather than exact scans of the original artwork.

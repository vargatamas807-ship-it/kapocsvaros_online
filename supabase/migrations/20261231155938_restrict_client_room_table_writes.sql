-- Prevent clients from bypassing the validated room RPCs with direct table writes.
revoke all on table public.game_rooms from anon, authenticated;
grant select on table public.game_rooms to authenticated;

revoke all on table public.game_room_players from anon, authenticated;
grant select, delete on table public.game_room_players to authenticated;

drop policy if exists "authenticated can create room as host" on public.game_rooms;
drop policy if exists "host can update room" on public.game_rooms;
drop policy if exists "host can close room" on public.game_rooms;
drop policy if exists "users can join as themselves" on public.game_room_players;
drop policy if exists "users can update own membership" on public.game_room_players;

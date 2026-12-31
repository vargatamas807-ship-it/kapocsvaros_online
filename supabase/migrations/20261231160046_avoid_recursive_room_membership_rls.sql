create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated, service_role;

create or replace function private.is_game_room_member(p_room_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.game_room_players p
    where p.room_id = p_room_id and p.user_id = (select auth.uid())
  );
$$;
revoke all on function private.is_game_room_member(uuid) from public, anon;
grant execute on function private.is_game_room_member(uuid) to authenticated, service_role;

drop policy if exists "room members can read room" on public.game_rooms;
create policy "room members can read room"
on public.game_rooms for select to authenticated
using (private.is_game_room_member(id));

drop policy if exists "room members can read players" on public.game_room_players;
create policy "room members can read players"
on public.game_room_players for select to authenticated
using (user_id = (select auth.uid()) or private.is_game_room_member(room_id));

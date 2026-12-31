-- Kapocsváros private Realtime rooms and least-privilege event trigger function.
drop policy if exists "kapocs room members can receive realtime" on realtime.messages;
drop policy if exists "kapocs room members can send realtime" on realtime.messages;
create policy "kapocs room members can receive realtime"
on realtime.messages for select to authenticated
using (
  extension in ('broadcast','presence')
  and exists (
    select 1
    from public.game_rooms r
    join public.game_room_players p on p.room_id = r.id
    where r.code = substring((select realtime.topic()) from '^kv:([A-Z0-9]{6})$')
      and p.user_id = (select auth.uid())
  )
);
create policy "kapocs room members can send realtime"
on realtime.messages for insert to authenticated
with check (
  extension in ('broadcast','presence')
  and exists (
    select 1
    from public.game_rooms r
    join public.game_room_players p on p.room_id = r.id
    where r.code = substring((select realtime.topic()) from '^kv:([A-Z0-9]{6})$')
      and p.user_id = (select auth.uid())
  )
);
revoke all on function public.rls_auto_enable() from public, anon, authenticated;
create index if not exists game_rooms_host_user_idx on public.game_rooms(host_user_id);

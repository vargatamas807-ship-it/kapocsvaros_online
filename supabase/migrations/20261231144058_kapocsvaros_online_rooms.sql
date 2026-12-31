-- Kapocsváros online room schema (reconstructed from the live project schema).
create table if not exists public.game_rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9]{6}$'),
  host_user_id uuid references auth.users(id) on delete set null,
  status text not null default 'waiting' check (status in ('waiting','playing','finished','closed')),
  game_state jsonb,
  revision bigint not null default 0 check (revision >= 0),
  max_players smallint not null default 6 check (max_players between 2 and 6),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.game_room_players (
  room_id uuid not null references public.game_rooms(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 24),
  joined_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  primary key (room_id,user_id)
);

create index if not exists game_rooms_status_updated_idx on public.game_rooms(status,updated_at desc);
create index if not exists game_rooms_host_user_idx on public.game_rooms(host_user_id);
create index if not exists game_room_players_user_idx on public.game_room_players(user_id,last_seen_at desc);

create or replace function public.touch_game_room_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists game_rooms_touch_updated_at on public.game_rooms;
create trigger game_rooms_touch_updated_at before update on public.game_rooms
for each row execute function public.touch_game_room_updated_at();

alter table public.game_rooms enable row level security;
alter table public.game_room_players enable row level security;

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated, service_role;

create or replace function private.is_game_room_member(p_room_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $
  select exists (
    select 1 from public.game_room_players p
    where p.room_id = p_room_id and p.user_id = (select auth.uid())
  );
$;
revoke all on function private.is_game_room_member(uuid) from public, anon;
grant execute on function private.is_game_room_member(uuid) to authenticated, service_role;



create policy "room members can read room" on public.game_rooms
for select to authenticated using (private.is_game_room_member(id));
create policy "authenticated can create room as host" on public.game_rooms
for insert to authenticated with check (host_user_id = (select auth.uid()));
create policy "host can update room" on public.game_rooms
for update to authenticated using (host_user_id = (select auth.uid())) with check (host_user_id = (select auth.uid()));
create policy "host can close room" on public.game_rooms
for delete to authenticated using (host_user_id = (select auth.uid()));

create policy "room members can read players" on public.game_room_players
for select to authenticated using (user_id = (select auth.uid()) or private.is_game_room_member(room_id));
create policy "users can join as themselves" on public.game_room_players
for insert to authenticated with check (user_id = (select auth.uid()));
create policy "users can leave own membership" on public.game_room_players
for delete to authenticated using (user_id = (select auth.uid()));
create policy "users can update own membership" on public.game_room_players
for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

grant select,insert,update,delete on public.game_rooms to authenticated;
grant select,insert,update,delete on public.game_room_players to authenticated;

create or replace function public.create_game_room(p_code text,p_display_name text,p_max_players smallint default 6)
returns public.game_rooms
language plpgsql
security definer
set search_path = ''
as $$
declare v_room public.game_rooms;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if p_code !~ '^[A-Z0-9]{6}$' then raise exception 'Invalid room code'; end if;
  if char_length(trim(p_display_name)) not between 1 and 24 then raise exception 'Invalid display name'; end if;
  if p_max_players not between 2 and 6 then raise exception 'Invalid player limit'; end if;
  insert into public.game_rooms(code,host_user_id,max_players)
  values (p_code,auth.uid(),p_max_players)
  returning * into v_room;
  insert into public.game_room_players(room_id,user_id,display_name)
  values (v_room.id,auth.uid(),trim(p_display_name));
  return v_room;
end;
$$;

create or replace function public.join_game_room(p_code text,p_display_name text)
returns public.game_rooms
language plpgsql
security definer
set search_path = ''
as $$
declare v_room public.game_rooms; v_count integer;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if char_length(trim(p_display_name)) not between 1 and 24 then raise exception 'Invalid display name'; end if;
  select * into v_room from public.game_rooms where code = upper(p_code) and status = 'waiting' for update;
  if not found then raise exception 'Room not found or no longer waiting'; end if;
  select count(*) into v_count from public.game_room_players where room_id = v_room.id;
  if v_count >= v_room.max_players then raise exception 'Room is full'; end if;
  insert into public.game_room_players(room_id,user_id,display_name)
  values (v_room.id,auth.uid(),trim(p_display_name))
  on conflict (room_id,user_id) do update set display_name = excluded.display_name,last_seen_at = now();
  return v_room;
end;
$$;

create or replace function public.save_game_state(p_room_id uuid,p_expected_revision bigint,p_game_state jsonb,p_status text default 'playing')
returns public.game_rooms
language plpgsql
security definer
set search_path = ''
as $$
declare v_room public.game_rooms;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select * into v_room from public.game_rooms where id = p_room_id for update;
  if not found then raise exception 'Room not found'; end if;
  if v_room.host_user_id <> auth.uid() then raise exception 'Only the host can save game state'; end if;
  if v_room.revision <> p_expected_revision then raise exception 'Revision conflict'; end if;
  if p_status not in ('playing','finished') then raise exception 'Invalid game status'; end if;
  update public.game_rooms set game_state=p_game_state,status=p_status,revision=revision+1
  where id=p_room_id returning * into v_room;
  return v_room;
end;
$$;

revoke execute on function public.create_game_room(text,text,smallint) from public,anon;
revoke execute on function public.join_game_room(text,text) from public,anon;
revoke execute on function public.save_game_state(uuid,bigint,jsonb,text) from public,anon;
grant execute on function public.create_game_room(text,text,smallint) to authenticated,service_role;
grant execute on function public.join_game_room(text,text) to authenticated,service_role;
grant execute on function public.save_game_state(uuid,bigint,jsonb,text) to authenticated,service_role;

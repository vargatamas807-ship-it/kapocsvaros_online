-- Public RPCs are SECURITY INVOKER wrappers. Privileged implementations are kept in the non-exposed private schema.
create or replace function private.create_game_room_impl(p_code text,p_display_name text,p_max_players smallint default 6)
returns public.game_rooms language plpgsql security definer set search_path = ''
as $$
declare v_room public.game_rooms;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if p_code !~ '^[A-Z0-9]{6}$' then raise exception 'Invalid room code'; end if;
  if char_length(trim(p_display_name)) not between 1 and 24 then raise exception 'Invalid display name'; end if;
  if p_max_players not between 2 and 6 then raise exception 'Invalid player limit'; end if;
  insert into public.game_rooms(code,host_user_id,max_players) values (p_code,auth.uid(),p_max_players)
  returning * into v_room;
  insert into public.game_room_players(room_id,user_id,display_name) values (v_room.id,auth.uid(),trim(p_display_name));
  return v_room;
end;
$$;

create or replace function private.join_game_room_impl(p_code text,p_display_name text)
returns public.game_rooms language plpgsql security definer set search_path = ''
as $$
declare v_room public.game_rooms; v_count integer;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if char_length(trim(p_display_name)) not between 1 and 24 then raise exception 'Invalid display name'; end if;
  select * into v_room from public.game_rooms where code=upper(p_code) and status='waiting' for update;
  if not found then raise exception 'Room not found or no longer waiting'; end if;
  select count(*) into v_count from public.game_room_players where room_id=v_room.id;
  if v_count>=v_room.max_players then raise exception 'Room is full'; end if;
  insert into public.game_room_players(room_id,user_id,display_name)
  values(v_room.id,auth.uid(),trim(p_display_name))
  on conflict(room_id,user_id) do update set display_name=excluded.display_name,last_seen_at=now();
  return v_room;
end;
$$;

create or replace function private.save_game_state_impl(
  p_room_id uuid,p_expected_revision bigint,p_game_state jsonb,p_status text default 'playing'
)
returns public.game_rooms language plpgsql security definer set search_path = ''
as $$
declare v_room public.game_rooms; v_player_count integer; v_distinct_player_count integer;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  select * into v_room from public.game_rooms where id=p_room_id for update;
  if not found then raise exception 'Room not found'; end if;
  if v_room.host_user_id<>auth.uid() then raise exception 'Only the host can save game state'; end if;
  if v_room.revision<>p_expected_revision then raise exception 'Revision conflict'; end if;
  if p_status is null or p_status not in ('playing','finished') then raise exception 'Invalid game status'; end if;
  if jsonb_typeof(p_game_state) is distinct from 'object' then raise exception 'Game state must be a JSON object'; end if;
  if jsonb_typeof(p_game_state->'players') is distinct from 'array'
     or jsonb_typeof(p_game_state->'board') is distinct from 'array'
     or jsonb_typeof(p_game_state->'deck') is distinct from 'array'
     or jsonb_typeof(p_game_state->'cones') is distinct from 'array' then
    raise exception 'Game state is missing required arrays';
  end if;
  if coalesce(p_game_state->>'round','') !~ '^[1-6]$' then raise exception 'Invalid game round'; end if;
  if coalesce(p_game_state->>'phase','') not in ('cones','mayor','discussion','reveal','placement','bonus-placement','round-complete','finished') then
    raise exception 'Invalid game phase';
  end if;
  if (p_status='finished') <> (p_game_state->>'phase'='finished') then raise exception 'Room status does not match game phase'; end if;
  select count(*),count(distinct value->>'id') into v_player_count,v_distinct_player_count
  from jsonb_array_elements(p_game_state->'players');
  if v_player_count<2 or v_player_count>v_room.max_players or v_player_count<>v_distinct_player_count then
    raise exception 'Invalid player list';
  end if;
  if exists(select 1 from jsonb_array_elements(p_game_state->'players') as player
    where jsonb_typeof(player)<>'object' or coalesce(player->>'id','')=''
       or coalesce(player->>'name','')='' or coalesce(player->>'kind','') not in ('human','ai')) then
    raise exception 'Invalid player entry';
  end if;
  if not exists(select 1 from jsonb_array_elements(p_game_state->'players') as player
    where player->>'kind'='human' and player->>'id'=auth.uid()::text) then
    raise exception 'Host must be a human player in the game';
  end if;
  if exists(select 1 from jsonb_array_elements(p_game_state->'players') as player
    where player->>'kind'='human' and not exists(
      select 1 from public.game_room_players member
      where member.room_id=p_room_id and member.user_id::text=player->>'id')) then
    raise exception 'Every human player must be a room member';
  end if;
  update public.game_rooms set game_state=p_game_state,status=p_status,revision=revision+1
  where id=p_room_id returning * into v_room;
  return v_room;
end;
$$;

revoke all on function private.create_game_room_impl(text,text,smallint) from public,anon;
revoke all on function private.join_game_room_impl(text,text) from public,anon;
revoke all on function private.save_game_state_impl(uuid,bigint,jsonb,text) from public,anon;
grant execute on function private.create_game_room_impl(text,text,smallint) to authenticated,service_role;
grant execute on function private.join_game_room_impl(text,text) to authenticated,service_role;
grant execute on function private.save_game_state_impl(uuid,bigint,jsonb,text) to authenticated,service_role;

create or replace function public.create_game_room(p_code text,p_display_name text,p_max_players smallint default 6)
returns public.game_rooms language plpgsql security invoker set search_path = ''
as $$ declare v_room public.game_rooms; begin v_room:=private.create_game_room_impl(p_code,p_display_name,p_max_players); return v_room; end; $$;
create or replace function public.join_game_room(p_code text,p_display_name text)
returns public.game_rooms language plpgsql security invoker set search_path = ''
as $$ declare v_room public.game_rooms; begin v_room:=private.join_game_room_impl(p_code,p_display_name); return v_room; end; $$;
create or replace function public.save_game_state(p_room_id uuid,p_expected_revision bigint,p_game_state jsonb,p_status text default 'playing')
returns public.game_rooms language plpgsql security invoker set search_path = ''
as $$ declare v_room public.game_rooms; begin v_room:=private.save_game_state_impl(p_room_id,p_expected_revision,p_game_state,p_status); return v_room; end; $$;

revoke all on function public.create_game_room(text,text,smallint) from public,anon;
revoke all on function public.join_game_room(text,text) from public,anon;
revoke all on function public.save_game_state(uuid,bigint,jsonb,text) from public,anon;
grant execute on function public.create_game_room(text,text,smallint) to authenticated,service_role;
grant execute on function public.join_game_room(text,text) to authenticated,service_role;
grant execute on function public.save_game_state(uuid,bigint,jsonb,text) to authenticated,service_role;

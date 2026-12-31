-- Validate host snapshots before persisting them to the shared room row.
create or replace function public.save_game_state(
  p_room_id uuid,
  p_expected_revision bigint,
  p_game_state jsonb,
  p_status text default 'playing'
)
returns public.game_rooms
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_room public.game_rooms;
  v_player_count integer;
  v_distinct_player_count integer;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;

  select * into v_room from public.game_rooms where id = p_room_id for update;
  if not found then raise exception 'Room not found'; end if;
  if v_room.host_user_id <> auth.uid() then raise exception 'Only the host can save game state'; end if;
  if v_room.revision <> p_expected_revision then raise exception 'Revision conflict'; end if;
  if p_status is null or p_status not in ('playing','finished') then raise exception 'Invalid game status'; end if;

  if jsonb_typeof(p_game_state) is distinct from 'object' then
    raise exception 'Game state must be a JSON object';
  end if;
  if jsonb_typeof(p_game_state->'players') is distinct from 'array'
     or jsonb_typeof(p_game_state->'board') is distinct from 'array'
     or jsonb_typeof(p_game_state->'deck') is distinct from 'array'
     or jsonb_typeof(p_game_state->'cones') is distinct from 'array' then
    raise exception 'Game state is missing required arrays';
  end if;
  if coalesce(p_game_state->>'round','') !~ '^[1-6]$' then
    raise exception 'Invalid game round';
  end if;
  if coalesce(p_game_state->>'phase','') not in ('cones','mayor','discussion','reveal','placement','bonus-placement','round-complete','finished') then
    raise exception 'Invalid game phase';
  end if;
  if (p_status = 'finished') <> (p_game_state->>'phase' = 'finished') then
    raise exception 'Room status does not match game phase';
  end if;

  select count(*), count(distinct value->>'id')
  into v_player_count, v_distinct_player_count
  from jsonb_array_elements(p_game_state->'players');

  if v_player_count < 2 or v_player_count > v_room.max_players
     or v_player_count <> v_distinct_player_count then
    raise exception 'Invalid player list';
  end if;

  if exists (
    select 1 from jsonb_array_elements(p_game_state->'players') as player
    where jsonb_typeof(player) <> 'object'
       or coalesce(player->>'id','') = ''
       or coalesce(player->>'name','') = ''
       or coalesce(player->>'kind','') not in ('human','ai')
  ) then
    raise exception 'Invalid player entry';
  end if;

  if not exists (
    select 1 from jsonb_array_elements(p_game_state->'players') as player
    where player->>'kind' = 'human' and player->>'id' = auth.uid()::text
  ) then
    raise exception 'Host must be a human player in the game';
  end if;

  if exists (
    select 1 from jsonb_array_elements(p_game_state->'players') as player
    where player->>'kind' = 'human'
      and not exists (
        select 1 from public.game_room_players member
        where member.room_id = p_room_id
          and member.user_id::text = player->>'id'
      )
  ) then
    raise exception 'Every human player must be a room member';
  end if;

  update public.game_rooms
  set game_state = p_game_state, status = p_status, revision = revision + 1
  where id = p_room_id
  returning * into v_room;
  return v_room;
end;
$$;

const SUPABASE_URL_KEY = 'kv_supabase_url';
const SUPABASE_ANON_KEY = 'kv_supabase_anon';

const $ = id => document.getElementById(id);
const show = id => $(id).classList.remove('hidden');
const hide = id => $(id).classList.add('hidden');

let supabase = null;
let channel = null;
let roomCode = null;
let playerId = crypto.randomUUID();
let playerName = '';
let isHost = false;

function setStatus(message) {
  $('status').textContent = message;
}

async function connect() {
  let url = localStorage.getItem(SUPABASE_URL_KEY) || '';
  let key = localStorage.getItem(SUPABASE_ANON_KEY) || '';

  if (!url || !key) {
    url = prompt('Supabase Project URL:');
    if (!url) return false;

    key = prompt('Supabase publishable key:');
    if (!key) return false;

    url = url.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');

    localStorage.setItem(SUPABASE_URL_KEY, url);
    localStorage.setItem(SUPABASE_ANON_KEY, key);
  }

  try {
    const { createClient } = await import(
      'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'
    );

    supabase = createClient(url, key);
    return true;
  } catch (error) {
    alert('Kapcsolódási hiba: ' + error.message);
    return false;
  }
}

function makeCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function renderPlayers() {
  if (!channel) return;

  const state = channel.presenceState();
  const players = Object.values(state).flat();

  $('players').innerHTML = players
    .map(player => `<li>${escapeHtml(player.name || 'Játékos')}</li>`)
    .join('') || '<li>Várakozás játékosokra...</li>';
}

function showGame() {
  show('game');
  $('roomStatus').textContent = 'A játék elkezdődött!';
}

async function enterRoom(code) {
  roomCode = code.toUpperCase();

  $('roomTitle').textContent = 'Szobakód: ' + roomCode;

  hide('lobby');
  show('room');

  $('roomStatus').textContent = 'Kapcsolódás...';
  $('startGame').disabled = !isHost;

  if (!isHost) {
    $('roomStatus').textContent = 'Várakozás a házigazdára...';
  }

  channel = supabase.channel('room:' + roomCode, {
    config: {
      presence: { key: playerId },
      broadcast: { self: false }
    }
  });

  channel.on('presence', { event: 'sync' }, renderPlayers);

  channel.on('broadcast', { event: 'game-start' }, payload => {
    showGame();
  });

  channel.subscribe(async state => {
    if (state === 'SUBSCRIBED') {
      await channel.track({
        id: playerId,
        name: playerName,
        host: isHost,
        joined_at: new Date().toISOString()
      });

      renderPlayers();

      if (isHost) {
        $('roomStatus').textContent = 'Te vagy a házigazda. Elindíthatod a játékot!';
      } else {
        $('roomStatus').textContent = 'Sikeresen csatlakoztál! Várakozás a házigazdára...';
      }
    }

    if (state === 'CHANNEL_ERROR' || state === 'TIMED_OUT') {
      $('roomStatus').textContent =
        'Kapcsolódási hiba. Ellenőrizd a Supabase beállításait.';
    }
  });
}

$('createRoom').addEventListener('click', async () => {
  playerName = $('playerName').value.trim() || 'Játékos';
  isHost = true;

  if (!await connect()) return;

  await enterRoom(makeCode());
});

$('joinRoom').addEventListener('click', async () => {
  playerName = $('playerName').value.trim() || 'Játékos';
  isHost = false;

  const code = $('roomCode').value.trim();

  if (code.length < 4) {
    setStatus('Adj meg egy érvényes szobakódot!');
    return;
  }

  if (!await connect()) return;

  await enterRoom(code);
});

$('copyInvite').addEventListener('click', async () => {
  const invite = 'Kapocsváros szobakód: ' + roomCode;

  try {
    await navigator.clipboard.writeText(invite);
    $('roomStatus').textContent = 'A meghívó szövege másolva!';
  } catch {
    $('roomStatus').textContent = invite;
  }
});

$('startGame').addEventListener('click', async () => {
  if (!isHost || !channel) return;

  const result = await channel.send({
    type: 'broadcast',
    event: 'game-start',
    payload: {
      started: true,
      roomCode
    }
  });

  if (result === 'ok') {
    showGame();
  } else {
    $('roomStatus').textContent = 'Nem sikerült elindítani a játékot.';
  }
});

if (location.hash.startsWith('#room=')) {
  $('roomCode').value = location.hash.slice(6).toUpperCase();
}

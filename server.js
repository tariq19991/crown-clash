'use strict';

const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');
const { Battle, createAI, W, H, DT, CARD_IDS, UNITS } = require('./engine');

const PORT = process.env.PORT || 3000;
const ROOM_SIZE = 4;                       // 2 vs 2
const TICK_MS = Math.round(DT * 1000);     // 50 ms: the battle runs on the server at 20 steps per second
const BOT_FILL_DELAY_MS = 15000;           // wait up to 15 s for real players, then fill the empty slots with bots
const EMOTES = new Set(['👑', '😂', '😭', '🔥', '👏']);
const MODES = new Set([
  'normal', 'elixirMadness', 'suddenDrop', 'suddenDeath', 'draft',
  'sevenElixir', 'mirror', 'elixirCenter', 'touchdown'
]);
// order in which human players are placed into the 4 slots (0,1 = team 0 / blue · 2,3 = team 1 / red)
const HUMAN_SLOTS = [0, 2, 1, 3];

// A few ready-made, valid 8-card bot decks (at most one Champion each).
const BOT_DECKS = [
  ['giant', 'musketeer', 'wizard', 'dragon', 'knight', 'archer', 'fireball', 'arrows'],
  ['pekka', 'wizard', 'skeletons', 'spear', 'dragon', 'fireball', 'theLog', 'tornado'],
  ['knight', 'archer', 'giant', 'fireball', 'wizard', 'skeletons', 'arrows', 'spear'],
  ['royalGiant', 'musketeer', 'wizard', 'skeletons', 'spear', 'fireball', 'theLog', 'arrows'],
  ['gknight', 'prince', 'archer', 'wizard', 'fireball', 'arrows', 'skeletons', 'spear'],
  ['aqueen', 'knight', 'giant', 'musketeer', 'fireball', 'theLog', 'arrows', 'tornado'],
  ['bking', 'hogrider', 'valkyrie', 'musketeer', 'fireball', 'arrows', 'skeletons', 'spear'],
  ['golem', 'musketeer', 'wizard', 'skeletons', 'dragon', 'fireball', 'arrows', 'theLog'],
  ['hog', 'knight', 'archer', 'giant', 'fireball', 'musketeer', 'skeletons', 'arrows'].filter(id => CARD_IDS.includes(id))
];
// drop any invalid decks defensively
const VALID_BOT_DECKS = BOT_DECKS.map(d => d.filter(id => CARD_IDS.includes(id))).filter(d => d.length >= 4 && d.length <= 8);

const app = express();
app.disable('x-powered-by');
const server = http.createServer(app);
const io = new Server(server, {
  // Works behind Render's reverse proxy on any domain (WebSocket + long-polling)
  cors: { origin: true, credentials: true }
});

const INDEX_FILE = path.join(__dirname, 'index.html');
const sendIndex = (req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.sendFile(INDEX_FILE);
};

// ---- static files: index.html, engine.js and the assets/ folder ----
app.get('/', sendIndex);
app.get('/index.html', sendIndex);
app.get('/engine.js', (req, res) => {
  res.type('application/javascript');
  res.sendFile(path.join(__dirname, 'engine.js'));
});
app.get('/healthz', (req, res) => res.status(200).type('text/plain').send('ok'));
app.get('/assets/manifest.webmanifest', (req, res) => {
  res.type('application/manifest+json');
  res.sendFile(path.join(__dirname, 'assets', 'manifest.webmanifest'));
});
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.get('/favicon.ico', (req, res) => res.redirect('/assets/ui/app_icon.png'));

// one waiting line per match mode
const queues = {};          // mode -> [sockets]
const fillTimers = {};      // mode -> timeout that fills the remaining slots with bots
const fillDeadlines = {};   // mode -> timestamp when the bot-fill timeout fires
const rooms = new Map();    // roomId -> { battle, sockets, slots, ais, timer, tick, mode }

const playerName = socket => 'Player ' + socket.id.slice(-4).toUpperCase();

// Online decks may contain 4 to 8 different known cards and at most one Champion.
function validDeck(deck) {
  if (!Array.isArray(deck)) return null;
  const n = deck.length;
  if (n < 4 || n > 8) return null;
  const set = new Set(deck);
  if (set.size !== n || !deck.every(id => CARD_IDS.includes(id))) return null;
  if (deck.filter(id => UNITS[id] && UNITS[id].champion).length > 1) return null;
  return deck.slice();
}

function validLevels(levels) {
  const out = {};
  if (!levels || typeof levels !== 'object') return out;
  for (const id of CARD_IDS) {
    const v = levels[id];
    out[id] = Number.isInteger(v) && v >= 1 && v <= 11 ? v : 1;
  }
  return out;
}

function clearFillTimer(mode) {
  if (fillTimers[mode]) {
    clearTimeout(fillTimers[mode]);
    delete fillTimers[mode];
  }
  delete fillDeadlines[mode];
}

function queueStatus(mode) {
  const q = queues[mode] || [];
  // remaining seconds until bots fill the empty slots (0 when no bot-fill is scheduled)
  const wait = fillTimers[mode] && fillDeadlines[mode]
    ? Math.max(1, Math.ceil((fillDeadlines[mode] - Date.now()) / 1000))
    : 0;
  const payload = { count: q.length, needed: ROOM_SIZE, botFillIn: wait, mode };
  q.forEach(s => s.emit('queue:status', payload));
}

function removeFromQueue(socket) {
  const q = queues[socket.mode];
  if (!q) return;
  const i = q.indexOf(socket);
  if (i >= 0) q.splice(i, 1);
  if (q.length === 0) clearFillTimer(socket.mode);
  else queueStatus(socket.mode);
}

function closeRoom(roomId) {
  const room = rooms.get(roomId);
  if (!room) return;
  clearInterval(room.timer);
  if (room.endTimer) clearTimeout(room.endTimer);
  for (const s of room.sockets) {
    try { s.leave(roomId); } catch (e) { }
    s.roomId = null;
  }
  rooms.delete(roomId);
}

// One battle step for a room, then the same state to every human player in it.
// Bots are driven by the engine AI on the server.
function stepRoom(roomId) {
  const room = rooms.get(roomId);
  if (!room) return;
  const battle = room.battle;
  battle.tick(DT);
  for (const ai of room.ais) {
    try { ai.step(DT); } catch (e) { }
  }
  room.tick += 1;
  const snap = battle.snapshot();
  snap.tick = room.tick;
  io.to(roomId).emit('state', snap);
  battle.clearEvents();
  if (battle.ended) {
    clearInterval(room.timer);
    room.endTimer = setTimeout(() => closeRoom(roomId), 1500);
  }
}

// In the mirror mode the second team plays the exact decks and card levels of the first team.
function buildSpecs(slots, mode) {
  const specs = slots.map(s => ({
    id: s.id, team: s.team, deck: s.deck.slice(), levels: Object.assign({}, s.levels)
  }));
  if (mode === 'mirror') {
    const t0 = specs.filter(p => p.team === 0);
    let i = 0;
    for (const p of specs.filter(p => p.team === 1)) {
      const src = t0[i % Math.max(1, t0.length)] || t0[0];
      if (src) { p.deck = src.deck.slice(); p.levels = Object.assign({}, src.levels); }
      i++;
    }
  }
  return specs;
}

function makeBotDeck() {
  const pool = VALID_BOT_DECKS.length ? VALID_BOT_DECKS : [CARD_IDS.filter(id => !(UNITS[id] && UNITS[id].champion)).slice(0, 8)];
  return pool[Math.floor(Math.random() * pool.length)].slice();
}

// Bot card levels mirror the first human player's card levels so fights stay fair.
function botLevelsFrom(humans, deck) {
  const lv = (humans[0] && humans[0].levels) || {};
  let sum = 0, n = 0;
  for (const id of deck) {
    const v = lv[id];
    if (Number.isInteger(v) && v >= 1 && v <= 11) { sum += v; n++; }
  }
  const level = n ? Math.max(1, Math.min(11, Math.round(sum / n))) : 1;
  const out = {};
  for (const id of CARD_IDS) out[id] = level;
  return out;
}

let botSeq = 1;

function startMatch(mode, humans) {
  if (!humans.length) return;
  const roomId = 'room-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
  const slots = new Array(ROOM_SIZE).fill(null);
  const hs = humans.slice(0, ROOM_SIZE);

  hs.forEach((sock, i) => {
    const slot = HUMAN_SLOTS[i];
    slots[slot] = {
      kind: 'human', socket: sock, id: sock.id, name: playerName(sock),
      team: slot < 2 ? 0 : 1, deck: sock.deck.slice(), levels: Object.assign({}, sock.levels)
    };
  });

  let botNo = 1;
  for (let slot = 0; slot < ROOM_SIZE; slot++) {
    if (slots[slot]) continue;
    const deck = makeBotDeck();
    slots[slot] = {
      kind: 'bot', socket: null, id: 'bot-' + (botSeq++), name: 'Bot ' + botNo,
      team: slot < 2 ? 0 : 1, deck, levels: botLevelsFrom(hs, deck)
    };
    botNo++;
  }

  const battle = new Battle(buildSpecs(slots, mode), { mode });
  const humanSockets = slots.filter(s => s.kind === 'human').map(s => s.socket);
  for (const s of humanSockets) {
    s.join(roomId);
    s.roomId = roomId;
    s.team = slots.find(x => x.socket === s).team;
  }
  const ais = slots.filter(s => s.kind === 'bot').map(b => createAI(battle, b.id, { think: 1.25, tactics: 1 }));
  const room = { battle, sockets: humanSockets, slots, ais, timer: null, tick: 0, mode, endTimer: null };
  rooms.set(roomId, room);

  const botsInRoom = slots.filter(s => s.kind === 'bot').length;
  for (const sock of humanSockets) {
    const me = slots.find(x => x.socket === sock);
    sock.emit('match:start', {
      team: me.team,
      playerId: me.id,
      mode,
      bots: botsInRoom,
      mates: slots.filter(x => x !== me && x.team === me.team).map(x => x.name),
      foes: slots.filter(x => x.team !== me.team).map(x => x.name)
    });
  }
  room.timer = setInterval(() => stepRoom(roomId), TICK_MS);
}

// Start as soon as 4 real players are waiting; otherwise a short timer fills the empty slots with bots.
function scheduleBotFill(mode) {
  if (fillTimers[mode]) return;
  fillDeadlines[mode] = Date.now() + BOT_FILL_DELAY_MS;
  fillTimers[mode] = setTimeout(() => {
    delete fillTimers[mode];
    delete fillDeadlines[mode];
    const q = queues[mode] || [];
    if (!q.length) return;
    const humans = q.splice(0, ROOM_SIZE);
    startMatch(mode, humans);
    queueStatus(mode);
  }, BOT_FILL_DELAY_MS);
}

function tryMatch(mode) {
  const q = queues[mode] || [];
  while (q.length >= ROOM_SIZE) {
    clearFillTimer(mode);
    const humans = q.splice(0, ROOM_SIZE);
    startMatch(mode, humans);
  }
  if (q.length > 0) scheduleBotFill(mode);
  else clearFillTimer(mode);
  queueStatus(mode);
}

io.on('connection', socket => {
  socket.on('queue:join', data => {
    if (socket.roomId || (socket.mode && queues[socket.mode] && queues[socket.mode].includes(socket))) return;
    const mode = data && MODES.has(data.mode) ? data.mode : 'normal';
    const deck = validDeck(data && data.deck);
    if (!deck) { socket.emit('queue:error', { reason: 'deck must have 4 to 8 different known cards and at most one champion' }); return; }
    socket.deck = deck;
    socket.levels = validLevels(data && data.levels);
    socket.mode = mode;
    (queues[mode] = queues[mode] || []).push(socket);
    tryMatch(mode);
  });

  socket.on('queue:leave', () => removeFromQueue(socket));

  // A card played at (u, v) in the player's own display frame (0..1).
  // Team 1 players see the field mirrored, so their coordinates are converted here.
  socket.on('play', data => {
    const room = rooms.get(socket.roomId);
    if (!room || !data) return;
    const { cardId, u, v } = data;
    if (typeof cardId !== 'string' || !Number.isFinite(u) || !Number.isFinite(v)) return;
    if (u < 0 || u > 1 || v < 0 || v > 1) return;
    const x = socket.team === 0 ? u * W : (1 - u) * W;
    const y = socket.team === 0 ? v * H : (1 - v) * H;
    const r = room.battle.play(socket.id, cardId, x, y);
    if (!r.ok) socket.emit('play:rejected', { cardId, reason: r.reason });
  });

  // champion ability: the owner presses the button on the battle bar
  socket.on('ability', data => {
    const room = rooms.get(socket.roomId);
    if (!room || !data || !Number.isInteger(data.unitId)) return;
    const r = room.battle.ability(socket.id, data.unitId);
    if (!r.ok) socket.emit('play:rejected', { cardId: 'ability', reason: r.reason });
  });

  socket.on('emote', data => {
    if (!socket.roomId || !data || !EMOTES.has(data.e)) return;
    const room = rooms.get(socket.roomId);
    if (!room) return;
    for (const m of room.sockets) {
      if (m !== socket) m.emit('emote', { e: data.e, same: m.team === socket.team });
    }
  });

  socket.on('forfeit', () => {
    const room = rooms.get(socket.roomId);
    if (room) room.battle.forfeit(socket.id, 'forfeit');
  });

  socket.on('match:end', () => {
    const room = rooms.get(socket.roomId);
    if (room && room.battle.ended) closeRoom(socket.roomId);
  });

  socket.on('disconnect', () => {
    removeFromQueue(socket);
    const room = rooms.get(socket.roomId);
    if (room) room.battle.forfeit(socket.id, 'left');
  });
});

// Bind to 0.0.0.0 so the app is reachable on localhost and on cloud hosts (Render, Docker, etc.)
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Crown Clash | صراع التيجان listening on http://0.0.0.0:${PORT}` + (PORT == 3000 ? '' : ' (cloud PORT)'));
});

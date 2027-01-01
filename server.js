'use strict';

const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');
const { Battle, W, H, DT, CARD_IDS, UNITS } = require('./engine');

const PORT = process.env.PORT || 3000;
const ROOM_SIZE = 4;                       // 2 vs 2
const TICK_MS = Math.round(DT * 1000);     // 50 ms: the battle runs on the server at 20 steps per second
const EMOTES = new Set(['👑', '😂', '😭', '🔥', '👏']);
const MODES = new Set([
  'normal', 'elixirMadness', 'suddenDrop', 'suddenDeath', 'draft',
  'sevenElixir', 'mirror', 'elixirCenter', 'touchdown'
]);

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
const queues = {};         // mode -> [sockets]
const rooms = new Map();   // roomId -> { battle, members, timer, tick, mode }

const playerName = socket => 'لاعب ' + socket.id.slice(-4).toUpperCase();

function validDeck(deck) {
  if (!Array.isArray(deck) || deck.length !== 8) return null;
  const set = new Set(deck);
  if (set.size !== 8 || !deck.every(id => CARD_IDS.includes(id))) return null;
  if (deck.filter(id => UNITS[id] && UNITS[id].champion).length > 1) return null;   // one champion per deck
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

function removeFromQueue(socket) {
  const q = queues[socket.mode];
  if (!q) return;
  const i = q.indexOf(socket);
  if (i >= 0) q.splice(i, 1);
}

function closeRoom(roomId) {
  const room = rooms.get(roomId);
  if (!room) return;
  clearInterval(room.timer);
  for (const s of room.members) {
    s.leave(roomId);
    s.roomId = null;
  }
  rooms.delete(roomId);
}

// One battle step for a room, then the same state to all four players.
function stepRoom(roomId) {
  const room = rooms.get(roomId);
  if (!room) return;
  const battle = room.battle;
  battle.tick(DT);
  room.tick += 1;
  const snap = battle.snapshot();
  snap.tick = room.tick;
  io.to(roomId).emit('state', snap);
  battle.clearEvents();
  if (battle.ended) {
    clearInterval(room.timer);
    setTimeout(() => closeRoom(roomId), 1500);
  }
}

// In the mirror mode the second team plays the exact decks and card levels of the first team.
function buildSpecs(members, mode) {
  const specs = members.map(s => ({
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

// Slots 0 and 1 form team 0, slots 2 and 3 form team 1.
function tryMatch(mode) {
  const queue = queues[mode] || [];
  while (queue.length >= ROOM_SIZE) {
    const members = queue.splice(0, ROOM_SIZE);
    const roomId = 'room-' + Date.now().toString(36) + '-' + members.map(s => s.id.slice(-3)).join('');
    members.forEach((s, i) => {
      s.join(roomId);
      s.roomId = roomId;
      s.team = i < 2 ? 0 : 1;
    });
    const battle = new Battle(buildSpecs(members, mode), { mode });
    const room = { battle, members, timer: null, tick: 0, mode };
    rooms.set(roomId, room);
    for (const s of members) {
      s.emit('match:start', {
        team: s.team,
        playerId: s.id,
        mode,
        mates: members.filter(m => m !== s && m.team === s.team).map(playerName),
        foes: members.filter(m => m.team !== s.team).map(playerName)
      });
    }
    room.timer = setInterval(() => stepRoom(roomId), TICK_MS);
  }
  queue.forEach(s => s.emit('queue:status', { count: queue.length, needed: ROOM_SIZE }));
}

io.on('connection', socket => {
  socket.on('queue:join', data => {
    if (socket.roomId || (socket.mode && queues[socket.mode] && queues[socket.mode].includes(socket))) return;
    const mode = data && MODES.has(data.mode) ? data.mode : 'normal';
    const deck = validDeck(data && data.deck);
    if (!deck) { socket.emit('queue:error', { reason: 'deck must have 8 different known cards and at most one champion' }); return; }
    socket.deck = deck;
    socket.levels = validLevels(data && data.levels);
    socket.mode = mode;
    (queues[mode] = queues[mode] || []).push(socket);
    tryMatch(mode);
    if (!socket.roomId) socket.emit('queue:status', { count: queues[mode].length, needed: ROOM_SIZE });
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
    for (const m of room.members) {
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
  console.log(`Crown Clash | صراع التيجان listening on http://0.0.0.0:${PORT}`);
});

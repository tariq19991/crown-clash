'use strict';
// Authoritative battle engine for 2 vs 2 (no rendering, no Phaser).
// Coordinates: x in [0,W], y in [0,H]. Team 0 deploys near y=H, team 1 near y=0.
// Each player has their own elixir, hand and card queue; teammates share the same three towers.

const W = 520, H = 860;
const RIVER_TOP = H / 2 - 34, RIVER_BOT = H / 2 + 34, RIVER_MID = H / 2;
const CX = W / 2;
const SP = Math.min(Math.max(W * 0.34, 120), W / 2 - 60);
const BRIDGES = [CX - SP, CX + SP];
const DT = 1 / 20;
const MATCH_TIME = 180, OVERTIME_TIME = 60;

const UNITS = {
  // Tournament Standard balance (level 1). HP/DMG scale +10% per level.
  knight:       { name:'الفارس المدرع',   hp:1400, dmg:160, rate:1.2, speed:48,  range:24,  sight:110, kind:'melee',  cost:3 },
  archer:       { name:'رامية السهام',    hp:310,  dmg:95,  rate:1.0, speed:50,  range:120, sight:150, kind:'ranged', cost:3 },
  giant:        { name:'العملاق',         hp:3300, dmg:220, rate:1.6, speed:26,  range:26,  sight:60,  kind:'melee',  buildingsOnly:true, cost:5 },
  pekka:        { name:'محارب البيكا',    hp:3100, dmg:640, rate:1.8, speed:34,  range:26,  sight:100, kind:'melee',  cost:7 },
  wizard:       { name:'الساحر',          hp:620,  dmg:220, rate:1.6, speed:36,  range:120, sight:150, kind:'ranged', splash:45, cost:5 },
  skeletons:    { name:'جيش الهياكل',     hp:80,   dmg:65,  rate:0.8, speed:85,  range:22,  sight:90,  kind:'melee',  count:8, cost:3 },
  dragon:       { name:'التنين الصغير',   hp:980,  dmg:135, rate:1.1, speed:62,  range:40,  sight:130, kind:'ranged', splash:45, air:true, cost:4 },
  hogrider:     { name:'راكب الخنزير',    hp:1400, dmg:240, rate:1.0, speed:115, range:26,  sight:70,  kind:'melee',  buildingsOnly:true, jump:true, cost:4 },
  valkyrie:     { name:'الفالكيري',       hp:1650, dmg:210, rate:1.5, speed:40,  range:44,  sight:60,  kind:'melee',  spin:true, cost:4 },
  inferno:      { name:'برج الجحيم',      hp:1450, building:true, range:130, tickDmg:16, decay:22, cost:5 },
  goblin:       { name:'مفجر الجدران',    hp:320,  dmg:0,   rate:1,   speed:130, range:16,  sight:999, kind:'melee',  bomber:true, bomb:550, cost:3 },
  spear:        { name:'حرس الرماح',      hp:110,  shieldHp:220, dmg:95, rate:1.0, speed:46, range:40, sight:120, kind:'melee', count:3, cost:3 },
  lumber:       { name:'الحطّاب الغاضب',  hp:1050, dmg:200, rate:0.7, speed:80,  range:22,  sight:110, kind:'melee',  rageDeath:true, cost:4 },
  balloon:      { name:'المنطاد الحربي',  hp:1450, dmg:0,   rate:1,   speed:24,  range:40,  sight:999, kind:'melee',  air:true, balloon:true, buildingsOnly:true, bombDmg:520, deathDmg:200, cost:5 },
  prince:       { name:'الأمير',          hp:1600, dmg:280, rate:1.4, speed:72,  range:26,  sight:120, kind:'melee',  charge:true, cost:5 },
  musketeer:    { name:'الساحرة',         hp:720,  dmg:110, rate:1.2, speed:42,  range:120, sight:150, kind:'ranged', splash:25, summonId:'skeletons', summonCount:3, summonEvery:7, cost:5 },
  megaKnight:   { name:'الفارس الضخم',    hp:3300, dmg:240, rate:1.7, speed:34,  range:28,  sight:80,  kind:'melee',  splash:50, jumpDmg:420, cost:7 },
  golem:        { name:'الغولم الصخري',   hp:4200, dmg:260, rate:2.0, speed:18,  range:26,  sight:60,  kind:'melee',  buildingsOnly:true, splitCount:2, splitHp:800, cost:8 },
  electroWizard:{ name:'حفار الأرض',      hp:1000, dmg:140, rate:1.2, speed:55,  range:24,  sight:110, kind:'melee',  jump:true, towerDmgMul:0.35, cost:3 },
  royalGiant:   { name:'الفارس الصغير',   hp:700,  dmg:95,  rate:0.7, speed:60,  range:24,  sight:110, kind:'melee',  champion:true, accel:true, guardSpawn:'guard', cost:3 },
  gknight:      { name:'الفارس الذهبي',   hp:1800, dmg:180, rate:1.0, speed:60,  range:24,  sight:110, kind:'melee',  champion:true, dashDmg:310, cost:4 },
  aqueen:       { name:'ملكة راميات السهام', hp:1000, dmg:225, rate:1.0, speed:42, range:130, sight:160, kind:'ranged', champion:true, cost:5 },
  bking:        { name:'ملك البرابرة',    hp:2700, dmg:260, rate:1.4, speed:40,  range:26,  sight:100, kind:'melee',  champion:true, quakeDmg:320, cost:6 }
};
// Internal summoned units (not playable cards, so they never enter CARD_IDS/decks).
const SPAWN_UNITS = {
  barbGoblin: { name:'غوبلن البرميل', hp:170, dmg:100, rate:1.0, speed:120, range:20, sight:100, kind:'melee', cost:0 },
  guard:      { name:'الحارس المدرع', hp:1400, dmg:160, rate:1.2, speed:48, range:24, sight:110, kind:'melee', cost:0 },
  miniGolem:  { name:'غولم صغير',    hp:800,  dmg:130, rate:2.0, speed:28, range:24, sight:60,  kind:'melee', buildingsOnly:true, cost:0 }
};
const TOWER_SPELL_MULT = 0.35;

// champion abilities: elixir cost and cooldown in seconds
const ABILITY = {
  royalGiant: { cost: 1, cd: 10 },
  gknight: { cost: 1, cd: 10 },
  aqueen:  { cost: 1, cd: 10 },
  bking:   { cost: 2, cd: 10 }
};
const SPELLS = {
  theLog:          { name:'الجذع الخشبي',   dmg:240, radius:95,  knock:90, cost:2, rect:true, w:70, h:200 },
  arrows:          { name:'السهام الممطرة', dmg:300, radius:120, cost:3 },
  tornado:         { name:'الإعصار',       dmg:160, radius:90,  duration:2.5, cost:3 },
  barbarianBarrel: { name:'برميل الغوبلن', dmg:120, radius:75,  knock:50, cost:3, spawn:'barbGoblin', spawnCount:3 },
  fireball:        { name:'الكرة النارية',  dmg:570, radius:70,  knock:24, cost:4 },
  freeze:          { name:'التجميد',       dmg:110, radius:75,  duration:3.5, cost:4 },
  lightning:       { name:'البرق',         dmg:860, radius:160, targets:3, cost:6 }
};
// Evolved versions (level 3+ cards from their second play in a battle).
const EVO = {
  knight:    { shield: 0.5 },
  archer:    { arrows: 2 },
  giant:     { hpMul: 1.3, dmgMul: 1.2 },
  pekka:     { dmgMul: 1.3 },
  wizard:    { splashMul: 1.5 },
  skeletons: { count: 10 },
  dragon:    { hpMul: 1.25, dmgMul: 1.3 },
  hogrider:  { hpMul: 1.1, speedMul: 1.2 },
  valkyrie:  { hpMul: 1.2, dmgMul: 1.2 },
  inferno:   { dmgMul: 1.3 },
  fireball:  { radiusMul: 1.4 },
  lightning: { targets: 5 },
  freeze:    { durMul: 1.5 }
};
const CARD_IDS = Object.keys(UNITS).concat(Object.keys(SPELLS));
const isChamp = id => !!(UNITS[id] && UNITS[id].champion);
const CARD_COST = id => (UNITS[id] || SPELLS[id]).cost;
const EVO_LEVEL = 3;

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const nearestBridge = x => (Math.abs(BRIDGES[0] - x) < Math.abs(BRIDGES[1] - x) ? BRIDGES[0] : BRIDGES[1]);

class Battle {
  // players: [{ id, team, deck: [8 card ids], levels: { cardId: level } }]
  // opts.mode: 'normal' | 'elixirMadness' | 'suddenDrop' | 'suddenDeath' | 'draft' | 'sevenElixir' | 'mirror' | 'elixirCenter' | 'touchdown'
  constructor(players, opts = {}) {
    this.mode = opts.mode || 'normal';
    this.duration = this.mode === 'suddenDeath' ? 120 : (this.mode === 'touchdown' ? 150 : MATCH_TIME);
    this.time = this.duration;
    this.dropTimer = 12;
    this.centerT = 0;
    this.overtime = false;
    this.ended = false;
    this.result = null;
    this.crowns = [0, 0];
    this.nextId = 1;
    this.units = [];
    this.towers = [];
    this.projs = [];
    this.events = [];
    this.zones = [];
    this.pendingBlasts = [];
    this.pendingSpawns = [];
    this.placeLog = [];
    this.players = {};
    for (const p of players) {
      this.players[p.id] = {
        id: p.id, team: p.team, elixir: 5,
        hand: p.deck.slice(0, 4), queue: p.deck.slice(4, 8),
        levels: Object.assign({}, p.levels || {}), plays: {}, regen: p.regen || 1, champUnit: null
      };
    }
    const td = this.mode === 'touchdown';   // touchdown: both kings stand alone, no princess towers
    this.makeTower(0, 'king', CX, H - 70);
    if (!td) {
      this.makeTower(0, 'princess', BRIDGES[0], H - 170);
      this.makeTower(0, 'princess', BRIDGES[1], H - 170);
    }
    this.makeTower(1, 'king', CX, 70);
    if (!td) {
      this.makeTower(1, 'princess', BRIDGES[0], 170);
      this.makeTower(1, 'princess', BRIDGES[1], 170);
    }
  }

  makeTower(team, kind, x, y) {
    const king = kind === 'king';
    const t = {
      id: this.nextId++, isTower: true, team, kind, x, y,
      r: king ? 48 : 36,
      hp: king ? 4000 : 2500, maxHp: king ? 4000 : 2500,
      dmg: king ? 110 : 90, rate: king ? 1.0 : 0.8, range: king ? 170 : 150,
      cool: 0, alive: true, active: !king || this.mode === 'touchdown', frozenT: 0
    };
    this.towers.push(t);
    return t;
  }

  makeBuilding(team, id, x, y, lvl, evo) {
    const U = UNITS[id], E = evo ? (EVO[id] || {}) : {};
    const hp = U.hp * (1 + 0.1 * (lvl - 1)) * (E.hpMul || 1);
    const t = {
      id: this.nextId++, isTower: true, team, kind: id, x, y, r: 30,
      hp, maxHp: hp, dmg: U.tickDmg * (E.dmgMul || 1), rate: 0.4, range: U.range,
      cool: 0, alive: true, active: true, frozenT: 0,
      decay: U.decay, beamT: 0, beamTarget: null
    };
    this.towers.push(t);
    return t;
  }

  // Card placement. (x, y) are server-frame field coordinates.
  play(playerId, cardId, x, y) {
    if (this.ended) return { ok: false, reason: 'ended' };
    const p = this.players[playerId];
    if (!p) return { ok: false, reason: 'unknown player' };
    if (!CARD_IDS.includes(cardId)) return { ok: false, reason: 'unknown card' };
    if (!p.hand.includes(cardId)) return { ok: false, reason: 'card not in hand' };
    const cost = CARD_COST(cardId);
    if (p.elixir < cost) return { ok: false, reason: 'not enough elixir' };
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false, reason: 'bad position' };
    if (x < 0 || x > W || y < 0 || y > H) return { ok: false, reason: 'outside field' };

    if (isChamp(cardId) && p.champUnit) return { ok: false, reason: 'champion already on the field' };
    const lvl = p.levels[cardId] || 1;
    const evo = lvl >= EVO_LEVEL && (p.plays[cardId] || 0) >= 1;
    if (SPELLS[cardId]) {
      if (y < 20 || y > H - 20) return { ok: false, reason: 'outside field' };
      this.castSpell(p.team, cardId, x, y, evo, lvl);
    } else {
      // each team deploys on its own half, away from the river
      const ownSide = p.team === 0 ? (y >= RIVER_BOT + 10 && y <= H - 30) : (y <= RIVER_TOP - 10 && y >= 30);
      if (!ownSide || x < 24 || x > W - 24) return { ok: false, reason: 'not your side' };
      if (UNITS[cardId].building) {
        this.makeBuilding(p.team, cardId, x, y, lvl, evo);
      } else {
        const E = evo ? (EVO[cardId] || {}) : {};
        const count = E.count || UNITS[cardId].count || 1;
        for (let i = 0; i < count; i++) {
          const T = cardId === 'spear' ? [[0, -14], [-16, 10], [16, 10]][i] : null;
          const ox = T ? T[0] : (count === 1 ? 0 : (i % 3 - 1) * 16);
          const oy = T ? T[1] : (count === 1 ? 0 : Math.floor(i / 3) * 14 - 7);
          const unit = this.spawn(p.team, cardId, clamp(x + ox, 24, W - 24), y + oy, lvl, evo);
          if (isChamp(cardId)) { unit.owner = p.id; unit.champ = true; p.champUnit = unit.id; }
        }
        const scale = 1 + 0.1 * (lvl - 1);
        if (UNITS[cardId].jumpDmg) this.explode(x, y, p.team, 55, UNITS[cardId].jumpDmg * scale, UNITS[cardId].jumpDmg * scale);
        if (UNITS[cardId].guardSpawn) this.spawn(p.team, UNITS[cardId].guardSpawn, clamp(x + 18, 24, W - 24), y + 12, lvl, false);
      }
    }
    this.events.push({ type: 'play', card: cardId, team: p.team, x, y, cost, spell: !!SPELLS[cardId], building: !!(UNITS[cardId] && UNITS[cardId].building), air: !!(UNITS[cardId] && UNITS[cardId].air) });
    p.elixir -= cost;
    p.plays[cardId] = (p.plays[cardId] || 0) + 1;
    this.placeLog.push({ t: this.elapsed(), lane: x < CX ? 0 : 1, cost, team: p.team });
    const i = p.hand.indexOf(cardId);
    // a champion leaves the cycle while it is alive; it returns when it dies
    if (!isChamp(cardId)) p.queue.push(cardId);
    p.hand[i] = p.queue.shift();
    return { ok: true };
  }

  spawn(team, id, x, y, lvl = 1, evo = false) {
    const U = SPAWN_UNITS[id] || UNITS[id], E = evo ? (EVO[id] || {}) : {};
    const m = (1 + 0.1 * (lvl - 1)) * (E.hpMul || 1);
    const u = {
      id: this.nextId++, cardId: id, team, x, y,
      hp: U.hp * m, maxHp: U.hp * m, baseHp: U.hp * (E.hpMul || 1), dmg: U.dmg * m * (E.dmgMul || 1),
      dmgScale: m, rate: U.rate, baseRate: U.rate, speed: U.speed * (E.speedMul || 1), range: U.range, sight: U.sight,
      kind: U.kind, buildingsOnly: !!U.buildingsOnly, air: !!U.air, jump: !!U.jump,
      towerDmgMul: U.towerDmgMul || 1,
      splash: (U.splash || 0) * (E.splashMul || 1), spin: !!U.spin,
      shield: E.shield || 0, shieldHp: (U.shieldHp || 0) * m, arrows: E.arrows || 1,
      guard: !!U.guard, guardUsed: false, rageDeath: !!U.rageDeath, bomber: !!U.bomber,
      balloon: !!U.balloon, bombDmg: (U.bombDmg || 0) * m, deathDmg: (U.deathDmg || 0) * m, bombCd: 0,
      charge: !!U.charge, chargeDist: 0, accel: !!U.accel, strikeStreak: 0, lastTarget: 0,
      summonId: U.summonId || null, summonCount: U.summonCount || 0, summonEvery: U.summonEvery || 0, summonT: U.summonEvery || 0,
      splitCount: U.splitCount || 0, splitHp: U.splitHp || 0,
      slowT: 0, boost: 1,
      champ: false, owner: null, abilityCd: 0, cloakT: 0, rageT: 0,
      cool: 0.3, frozenT: 0, alive: true, moving: false
    };
    this.units.push(u);
    return u;
  }

  // champion ability: the owner presses the button; cost and cooldown are checked here
  ability(playerId, unitId) {
    if (this.ended) return { ok: false, reason: 'ended' };
    const p = this.players[playerId];
    const u = this.units.find(x => x.id === unitId && x.alive && x.champ && x.owner === playerId);
    if (!p || !u) return { ok: false, reason: 'no champion on the field' };
    const A = ABILITY[u.cardId];
    if (u.abilityCd > 0) return { ok: false, reason: 'cooldown' };
    if (p.elixir < A.cost) return { ok: false, reason: 'not enough elixir' };
    p.elixir -= A.cost;
    u.abilityCd = A.cd;
    this.events.push({ type: 'ability', id: u.id, card: u.cardId, x: u.x, y: u.y, team: u.team });
    if (u.cardId === 'gknight') this.goldenDash(u);
    else if (u.cardId === 'aqueen') u.cloakT = 3.5;
    else if (u.cardId === 'bking') this.quake(u);
    else if (u.cardId === 'royalGiant') {
      for (let i = 0; i < 2; i++) this.spawn(u.team, 'guard', clamp(u.x + (i ? 18 : -18), 24, W - 24), u.y + 10, p.levels[u.cardId] || 1, false);
    }
    return { ok: true };
  }

  // golden knight: strikes the nearest enemy, then leaps from enemy to enemy (up to 5)
  goldenDash(u) {
    let cur = { x: u.x, y: u.y };
    const hit = new Set();
    for (let k = 0; k < 5; k++) {
      let best = null, bd = Infinity;
      for (const e of this.units) {
        if (!e.alive || e.team === u.team || hit.has(e)) continue;
        const d = Math.hypot(e.x - cur.x, e.y - cur.y);
        if (d < bd && d <= (k === 0 ? 220 : 90)) { bd = d; best = e; }
      }
      if (!best) break;
      hit.add(best);
      this.events.push({ type: 'chain', from: { x: cur.x, y: cur.y }, to: { x: best.x, y: best.y } });
      this.hitUnit(best, (UNITS.gknight.dashDmg || 310) * (u.dmgScale || 1));
      cur = { x: best.x, y: best.y };
    }
    if (hit.size) { u.x = cur.x; u.y = cur.y; }
  }

  // barbarian king: a shockwave pulls enemies in and hurts them; then he is enraged
  quake(u) {
    this.events.push({ type: 'quake', x: u.x, y: u.y, r: 110 });
    for (const e of this.units) {
      if (!e.alive || e.team === u.team) continue;
      const dx = u.x - e.x, dy = u.y - e.y, d = Math.hypot(dx, dy);
      if (d < 110) {
        const k = Math.min(60, d) / (d || 1);
        e.x += dx * k; e.y += dy * k;
        this.hitUnit(e, (UNITS.bking.quakeDmg || 320) * (u.dmgScale || 1));
      }
    }
    for (const t of this.towers) {                  // the quake also damages nearby enemy towers
      if (!t.alive || t.team === u.team) continue;
      if (Math.hypot(u.x - t.x, u.y - t.y) - t.r < 110) this.hitTower(t, (UNITS.bking.quakeDmg || 320) * (u.dmgScale || 1));
    }
    u.rageT = 6;
  }

  castSpell(team, id, x, y, evo = false, lvl = 1) {
    const S = SPELLS[id], E = evo ? (EVO[id] || {}) : {};
    const scale = 1 + 0.1 * (lvl - 1);
    const dmg = S.dmg * scale;
    const radius = S.radius * (E.radiusMul || 1);
    const towerDmg = dmg * TOWER_SPELL_MULT;
    this.events.push({ type: 'spell', id, x, y, radius, team });
    if (id === 'fireball') {
      for (const u of this.units) {
        if (u.alive && u.team !== team && dist(u, { x, y }) < radius) this.hitUnit(u, dmg);
      }
      for (const t of this.towers) {
        if (t.alive && t.team !== team && dist(t, { x, y }) < radius + t.r) this.hitTower(t, towerDmg);
      }
      for (const u of this.units) {                  // knockback away from the blast
        if (!u.alive || u.team === team) continue;
        const dx = u.x - x, dy = u.y - y, d = Math.hypot(dx, dy);
        if (d >= radius || d === 0) continue;
        const k = S.knock * (1 - d / radius) / d;
        u.x = clamp(u.x + dx * k, 0, W);
        u.y = clamp(u.y + dy * k, 0, H);
      }
    } else if (id === 'lightning') {
      const pool = this.targetsEnemy(team).filter(o => dist(o, { x, y }) < radius);
      pool.sort((a, b) => b.maxHp - a.maxHp);
      for (const o of pool.slice(0, E.targets || S.targets)) {
        if (o.isTower) this.hitTower(o, towerDmg); else this.hitUnit(o, dmg);
      }
    } else if (id === 'arrows') {
      this.zones.push({ id: this.nextId++, type: 'rain', team, x, y, r: 120, t: 0.6, acc: 0, dmg: dmg / 6, towerDmg: towerDmg / 6 });
    } else if (id === 'tornado') {
      this.zones.push({ id: this.nextId++, type: 'tornado', team, x, y, r: 90, t: 2.5, acc: 0, dmg: dmg / 5, towerDmg: towerDmg / 5 });
    } else if (id === 'freeze') {
      const duration = S.duration * (E.durMul || 1);
      for (const o of this.targetsEnemy(team)) {
        if (dist(o, { x, y }) < radius + (o.r || 0)) {
          o.frozenT = duration;
          if (o.isTower) this.hitTower(o, towerDmg); else this.hitUnit(o, dmg);
        }
      }
    } else if (id === 'theLog') {
      const dir = team === 0 ? -1 : 1;
      for (const u of this.units) {
        if (!u.alive || u.team === team || u.air) continue;
        const dx = u.x - x, dy = u.y - y;
        if (Math.abs(dx) < radius && Math.abs(dy) < 140) {
          this.hitUnit(u, dmg);
          u.y += dir * (S.knock || 60);
        }
      }
      for (const t of this.towers) {
        if (t.alive && t.team !== team && Math.abs(t.x - x) < radius + t.r && Math.abs(t.y - y) < 140) this.hitTower(t, towerDmg);
      }
    } else if (id === 'barbarianBarrel') {
      for (const u of this.units) {
        if (!u.alive || u.team === team) continue;
        const dx = u.x - x, dy = u.y - y, d = Math.hypot(dx, dy);
        if (d < radius) {
          this.hitUnit(u, dmg);
          if (d > 0) { u.x += dx / d * 24; u.y += dy / d * 24; }
        }
      }
      for (const t of this.towers) {
        if (t.alive && t.team !== team && dist(t, { x, y }) < radius + t.r) this.hitTower(t, towerDmg);
      }
      const n = S.spawnCount || 3;
      for (let i = 0; i < n; i++) {
        const ox = (i - (n - 1) / 2) * 14;
        this.spawn(team, S.spawn || 'barbGoblin', clamp(x + ox, 24, W - 24), y, lvl, false);
      }
    }
  }

  targetsEnemy(team) {
    return [
      ...this.units.filter(u => u.alive && u.team !== team),
      ...this.towers.filter(t => t.alive && t.team !== team)
    ];
  }

  // ---- damage --------------------------------------------------------------
  hitUnit(u, dmg) {
    if (!u.alive) return;
    if (u.shieldHp > 0) {                           // spear guards: 220 HP shield
      const absorb = Math.min(u.shieldHp, dmg);
      u.shieldHp -= absorb; dmg -= absorb;
      if (dmg <= 0) {
        this.events.push({ type: 'hit', id: u.id, x: u.x, y: u.y, dmg: 0, team: u.team, tower: false });
        return;
      }
    }
    if (u.guard && !u.guardUsed) {
      u.guardUsed = true;
      this.events.push({ type: 'hit', id: u.id, x: u.x, y: u.y, dmg: 0, team: u.team, tower: false });
      return;
    }
    if (u.shield && u.moving) dmg *= 1 - u.shield;   // evolved knight's shield
    u.hp -= dmg;
    this.events.push({ type: 'hit', id: u.id, x: u.x, y: u.y, dmg: Math.round(dmg), team: u.team, tower: false });
    if (u.hp <= 0) {
      u.alive = false;
      this.events.push({ type: 'unit_died', id: u.id, x: u.x, y: u.y, team: u.team });
      this.onUnitDeath(u);
    }
  }

  onUnitDeath(u) {
    if (u.champ) {
      const owner = this.players[u.owner];
      if (owner && owner.champUnit === u.id) {
        owner.champUnit = null;
        if (!owner.queue.includes(u.cardId) && !owner.hand.includes(u.cardId)) owner.queue.push(u.cardId);
      }
    }
    if (u.rageDeath) {        // lumberjack: a rage zone for its team
      this.zones.push({ id: this.nextId++, type: 'rage', team: u.team, x: u.x, y: u.y, r: 60, t: 4 });
    }
    if (u.balloon) {          // balloon: a last bomb after one second
      this.pendingBlasts.push({ x: u.x, y: u.y, team: u.team, t: 1.0, r: 50, dmg: u.deathDmg || 200, towerDmg: (u.deathDmg || 200) * TOWER_SPELL_MULT });
    }
    if (u.splitCount) {       // golem: splits into two smaller golems
      for (let i = 0; i < u.splitCount; i++) {
        this.pendingSpawns.push({ team: u.team, id: 'miniGolem', x: clamp(u.x + (i ? 16 : -16), 24, W - 24), y: u.y, lvlScale: (u.maxHp / (u.baseHp || UNITS[u.cardId].hp)) });
      }
    }
  }

  explode(x, y, team, r, unitDmg, towerDmg) {
    this.events.push({ type: 'explode', x, y, r });
    for (const u of this.units) {
      if (u.alive && u.team !== team && Math.hypot(u.x - x, u.y - y) < r) this.hitUnit(u, unitDmg);
    }
    for (const t of this.towers) {
      if (t.alive && t.team !== team && Math.hypot(t.x - x, t.y - y) < r + t.r) this.hitTower(t, towerDmg);
    }
  }

  hitTower(t, dmg) {
    if (!t.alive) return;
    t.hp -= dmg;
    this.events.push({ type: 'hit', id: t.id, x: t.x, y: t.y, dmg: Math.round(dmg), team: t.team, tower: true });
    if (t.kind === 'king' && !t.active) t.active = true;   // a hit wakes the king
    if (t.hp <= 0) this.destroyTower(t);
  }

  destroyTower(t) {
    if (!t.alive) return;
    t.alive = false;
    t.hp = 0;
    this.events.push({ type: 'tower_destroyed', id: t.id, kind: t.kind, team: t.team, x: t.x, y: t.y });
    if (t.kind === 'inferno') return;                       // buildings give no crowns
    const winner = 1 - t.team;
    if (t.kind === 'princess') {
      const k = this.towers.find(o => o.kind === 'king' && o.team === t.team && o.alive);
      if (k) k.active = true;                              // losing a princess wakes the king
    }
    this.crowns[winner] = Math.min(3, this.crowns[winner] + (t.kind === 'king' ? 3 : 1));
    if (this.mode === 'suddenDeath') return this.endMatch(winner, 'sudden');
    if (t.kind === 'king') return this.endMatch(winner, 'king');
    if (this.overtime) return this.endMatch(winner, 'overtime');
  }

  endMatch(winnerTeam, reason) {
    if (this.ended) return;
    this.ended = true;
    this.result = { winnerTeam, reason, crowns: this.crowns.slice() };
    this.events.push({ type: 'match_ended', winnerTeam, reason });
  }

  elapsed() { return this.duration - this.time; }

  regenMult() {
    if (this.mode === 'elixirMadness') return this.time <= 60 ? 3 : 2;
    if (this.mode === 'suddenDeath') return 2;
    if (this.mode === 'sevenElixir') return 7;
    if (this.mode === 'touchdown') return 2;
    if (this.mode === 'elixirCenter') return this.time <= 60 ? 2 : 1;
    return (this.overtime || this.time <= 60) ? 2 : 1;
  }

  // elixir clash in the center: every 4 seconds the team with more troops near the river gains +2 elixir
  updateCenterElixir(dt) {
    this.centerT += dt;
    if (this.centerT < 4) return;
    this.centerT -= 4;
    let c0 = 0, c1 = 0;
    for (const u of this.units) {
      if (!u.alive || u.air) continue;
      if (Math.abs(u.y - RIVER_MID) < 110) { if (u.team === 0) c0++; else c1++; }
    }
    if (c0 === c1) return;
    const wt = c0 > c1 ? 0 : 1;
    for (const p of Object.values(this.players)) if (p.team === wt) p.elixir = Math.min(10, p.elixir + 2);
    this.events.push({ type: 'center_elixir', team: wt, c0, c1 });
  }

  // sudden drop: every 12 seconds a free soldier lands at the middle of each team's bridge
  updateDrops(dt) {
    this.dropTimer -= dt;
    if (this.dropTimer > 0) return;
    this.dropTimer = 12;
    const pool = ['knight', 'pekka', 'skeletons'];
    const card = pool[Math.floor(Math.random() * pool.length)];
    for (const team of [0, 1]) {
      const x = BRIDGES[team], y = RIVER_MID;
      this.events.push({ type: 'drop', x, y, team, card });
      const n = UNITS[card].count || 1;
      for (let i = 0; i < n; i++) {
        this.spawn(team, card, clamp(x + (i % 3 - 1) * 16, 24, W - 24), y + (n === 1 ? 0 : Math.floor(i / 3) * 14 - 7), 1, false);
      }
    }
  }

  // A player left or gave up: their team loses.
  forfeit(playerId, reason = 'forfeit') {
    const p = this.players[playerId];
    if (!p || this.ended) return;
    this.endMatch(1 - p.team, reason);
  }

  // ---- simulation ----------------------------------------------------------
  tick(dt = DT) {
    if (this.ended) return;
    const mult = this.regenMult();
    for (const p of Object.values(this.players)) {
      p.elixir = Math.min(10, p.elixir + mult * (p.regen || 1) * dt / 2.8);
    }
    this.time -= dt;
    if (this.time <= 0) {
      this.time = 0;
      if (this.mode === 'suddenDeath') {
        return this.endMatch(this.crowns[0] === this.crowns[1] ? -1 : (this.crowns[0] > this.crowns[1] ? 0 : 1), 'time');
      }
      if (!this.overtime) {
        if (this.crowns[0] === this.crowns[1]) {
          this.overtime = true;
          this.time = OVERTIME_TIME;
          this.events.push({ type: 'overtime_started' });
        } else {
          return this.endMatch(this.crowns[0] > this.crowns[1] ? 0 : 1, 'time');
        }
      } else {
        return this.endMatch(-1, 'draw');
      }
    }
    if (this.mode === 'suddenDrop') this.updateDrops(dt);
    this.updateZones(dt);
    this.updateUnits(dt);
    if (this.mode === 'elixirCenter') this.updateCenterElixir(dt);
    this.updateTowers(dt);
    this.updateProjs(dt);
    this.updateBlasts(dt);
    this.updatePendingSpawns(dt);
    this.units = this.units.filter(u => u.alive);
  }

  updatePendingSpawns() {
    for (const s of this.pendingSpawns) {
      const u = this.spawn(s.team, s.id, s.x, s.y, 1, false);
      const f = Math.max(1, s.lvlScale || 1);
      u.hp = u.maxHp = (SPAWN_UNITS[s.id].hp) * f;
      u.dmg = SPAWN_UNITS[s.id].dmg * f;
      u.dmgScale = f;
    }
    this.pendingSpawns = [];
  }

  boostOf(u) {
    for (const z of this.zones) {
      if (z.type === 'rage' && z.team === u.team && Math.hypot(u.x - z.x, u.y - z.y) < z.r) return 1.35;
    }
    return 1;
  }

  updateZones(dt) {
    for (const z of this.zones) {
      z.t -= dt;
      if (z.type === 'rain') {
        z.acc += dt;
        if (z.acc >= 0.1) {
          z.acc -= 0.1;
          for (const u of this.units) {
            if (u.alive && u.team !== z.team && Math.hypot(u.x - z.x, u.y - z.y) < z.r) this.hitUnit(u, z.dmg || 50);
          }
          for (const t of this.towers) {
            if (t.alive && t.team !== z.team && Math.hypot(t.x - z.x, t.y - z.y) < z.r + t.r) this.hitTower(t, z.towerDmg || 17.5);
          }
        }
      } else if (z.type === 'tornado') {
        z.acc += dt;
        const hitNow = z.acc >= 0.5;
        if (hitNow) z.acc -= 0.5;
        for (const u of this.units) {
          if (!u.alive || u.team === z.team || u.air) continue;
          const dx = z.x - u.x, dy = z.y - u.y, d = Math.hypot(dx, dy);
          if (d < z.r) {
            const k = Math.min(40 * dt, d) / (d || 1);
            u.x += dx * k; u.y += dy * k;
            u.slowT = 0.2;
            if (hitNow) this.hitUnit(u, z.dmg || 32);
          }
        }
        if (hitNow) for (const t of this.towers) {
          if (t.alive && t.team !== z.team && Math.hypot(t.x - z.x, t.y - z.y) < z.r + t.r) this.hitTower(t, z.towerDmg || 11.2);
        }
      }
    }
    this.zones = this.zones.filter(z => z.t > 0);
  }

  updateBomber(u, dt) {
    let tgt = null, bd = Infinity;
    for (const t of this.towers) {
      if (!t.alive || t.team === u.team) continue;
      const dd = dist(u, t) - t.r;
      if (dd < bd) { bd = dd; tgt = t; }
    }
    if (!tgt) return;
    if (bd <= u.range) {
      this.explode(u.x, u.y, u.team, 46, 0, UNITS.goblin.bomb * (u.dmgScale || 1));
      u.alive = false;
      this.events.push({ type: 'unit_died', id: u.id, x: u.x, y: u.y, team: u.team });
      return;
    }
    this.steer(u, tgt.x, tgt.y, dt);
  }

  updateBalloon(u, dt) {
    u.moving = false;
    const tgt = this.laneTarget(u);
    if (!tgt) return;
    const ed = dist(u, tgt) - (tgt.r || 0);
    if (ed <= u.range) {
      u.bombCd -= dt;
      if (u.bombCd <= 0) {
        u.bombCd = 1.2;
        this.events.push({ type: 'bomb', x: tgt.x, y: tgt.y });
        this.hitTower(tgt, u.bombDmg);
      }
    } else {
      this.steer(u, tgt.x, tgt.y, dt);
    }
  }

  updateBlasts(dt) {
    for (const b of this.pendingBlasts) {
      b.t -= dt;
      if (b.t <= 0 && !b.done) {
        b.done = true;
        this.events.push({ type: 'explode', x: b.x, y: b.y, r: b.r });
        for (const u of this.units) {
          if (u.alive && u.team !== b.team && !u.air && Math.hypot(u.x - b.x, u.y - b.y) < b.r) this.hitUnit(u, b.dmg);
        }
        for (const t of this.towers) {
          if (t.alive && t.team !== b.team && Math.hypot(t.x - b.x, t.y - b.y) < b.r + t.r) this.hitTower(t, b.towerDmg || b.dmg * TOWER_SPELL_MULT);
        }
      }
    }
    this.pendingBlasts = this.pendingBlasts.filter(b => !b.done);
  }

  laneTarget(u) {
    const enemies = this.towers.filter(t => t.alive && t.team !== u.team);
    const princ = enemies.filter(t => t.kind === 'princess');
    const pool = princ.length ? princ : enemies;
    let best = null, bd = Infinity;
    for (const t of pool) {
      const dd = Math.abs(t.x - u.x) * 0.6 + Math.abs(t.y - u.y);
      if (dd < bd) { bd = dd; best = t; }
    }
    return best;
  }

  steer(u, gx, gy, dt) {
    let tx = gx, ty = gy;
    if (!u.air && !u.jump) {
      const crossing = (u.y < RIVER_MID) !== (gy < RIVER_MID);
      const inRiver = u.y > RIVER_TOP - 4 && u.y < RIVER_BOT + 4;
      if (inRiver) {
        const bx = nearestBridge(u.x);
        if (Math.abs(u.x - bx) > 6) { tx = bx; ty = u.y; }
      } else if (crossing) {
        tx = nearestBridge(u.x); ty = RIVER_MID;
      }
    }
    const dx = tx - u.x, dy = ty - u.y, L = Math.hypot(dx, dy) || 1;
    const s = Math.min(u.speed * dt * (u.boost || 1), L);
    u.x += dx / L * s; u.y += dy / L * s;
    if (u.charge) u.chargeDist = (u.chargeDist || 0) + s;
    u.moving = true;
  }

  updateUnits(dt) {
    const live = this.units.filter(u => u.alive);
    for (const u of live) {
      u.abilityCd = Math.max(0, u.abilityCd - dt);
      u.cloakT = Math.max(0, u.cloakT - dt);
      u.rageT = Math.max(0, u.rageT - dt);
      if (u.summonEvery && u.alive) {
        u.summonT -= dt;
        if (u.summonT <= 0) {
          u.summonT = u.summonEvery;
          const lvl = 1 + 0.1 * (u.dmgScale - 1);
          for (let i = 0; i < u.summonCount; i++) this.spawn(u.team, u.summonId, clamp(u.x + (i - 1) * 14, 24, W - 24), u.y + 10, lvl, false);
        }
      }
    }
    for (const u of live) {
      if (u.frozenT > 0) { u.frozenT -= dt; u.moving = false; continue; }
      u.boost = this.boostOf(u) * (u.slowT > 0 ? 0.6 : 1) * (u.cloakT > 0 ? 2 : 1);
      u.slowT = Math.max(0, u.slowT - dt);
      if (u.balloon) { this.updateBalloon(u, dt); continue; }
      u.cool -= dt * u.boost * (u.cloakT > 0 ? 2 : 1) * (u.rageT > 0 ? 1.5 : 1);
      u.moving = false;
      if (u.bomber) { this.updateBomber(u, dt); continue; }
      let tgt = null, bd = Infinity;
      if (!u.buildingsOnly) {
        for (const e of live) {
          if (!e.alive || e.team === u.team || e.cloakT > 0) continue;
          if (e.air && u.kind !== 'ranged') continue;     // only archers and wizards reach flyers
          const dd = dist(u, e);
          if (dd < u.sight && dd < bd) { bd = dd; tgt = e; }
        }
      }
      if (!tgt) {
        for (const t of this.towers) {
          if (!t.alive || t.team === u.team) continue;
          const dd = dist(u, t) - t.r;
          if (dd < u.sight && dd < bd) { bd = dd; tgt = t; }
        }
      }
      if (!tgt) tgt = this.laneTarget(u);
      if (!tgt) continue;
      const ed = dist(u, tgt) - (tgt.r || 0);
      if (ed <= u.range) this.strike(u, tgt);
      else this.steer(u, tgt.x, tgt.y, dt);
    }
    // keep units from stacking on top of each other
    for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
      const a = live[i], b = live[j];
      if (!a.alive || !b.alive) continue;
      const dx = b.x - a.x, dy = b.y - a.y, dd = Math.hypot(dx, dy);
      if (dd > 0 && dd < 14) {
        const p = (14 - dd) / 2, nx = dx / dd * p, ny = dy / dd * p;
        a.x -= nx; a.y -= ny; b.x += nx; b.y += ny;
      }
    }
  }

  strike(u, t) {
    if (u.cool > 0) return;
    let dmg = u.dmg;
    if (u.accel) {
      if (u.lastTarget !== t.id) { u.strikeStreak = 0; u.rate = u.baseRate; u.lastTarget = t.id; }
      u.rate = Math.max(0.25, u.baseRate * Math.pow(0.88, u.strikeStreak++));
    }
    if (u.charge && u.chargeDist >= 90) {
      dmg *= 2;                 // Prince charge: 280 -> 560
      u.chargeDist = 0;
      this.events.push({ type: 'charge', id: u.id, x: u.x, y: u.y, team: u.team });
    }
    u.cool = u.rate;
    if (u.kind === 'ranged') {
      for (let i = 0; i < u.arrows; i++) {
        const oy = (i - (u.arrows - 1) / 2) * 8;
        this.projs.push({ id: this.nextId++, x: u.x, y: u.y - 6 + oy, target: t, team: u.team, dmg, splash: u.splash, towerDmgMul: u.towerDmgMul });
      }
      return;
    }
    if (u.spin) {
      this.events.push({ type: 'strike', id: u.id, card: u.cardId, spin: true, x: u.x, y: u.y, tx: u.x, ty: u.y, team: u.team });
      for (const o of this.targetsEnemy(u.team)) {
        if (o.air) continue;
        if (dist(o, u) - (o.r || 0) <= 52) {
          if (o.isTower) this.hitTower(o, dmg * u.towerDmgMul); else this.hitUnit(o, dmg);
        }
      }
      return;
    }
    this.events.push({ type: 'strike', id: u.id, card: u.cardId, spin: false, x: u.x, y: u.y, tx: t.x, ty: t.y, team: u.team });
    if (t.isTower) this.hitTower(t, dmg * u.towerDmgMul); else this.hitUnit(t, dmg);
  }

  updateTowers(dt) {
    for (const t of this.towers) {
      if (!t.alive) continue;
      if (t.frozenT > 0) { t.frozenT -= dt; continue; }
      if (t.kind === 'inferno') { this.updateInferno(t, dt); continue; }
      if (!t.active) continue;
      t.cool -= dt;
      let tgt = null, bd = Infinity;
      for (const u of this.units) {
        if (!u.alive || u.team === t.team || u.cloakT > 0) continue;
        const dd = dist(t, u);
        if (dd < t.range && dd < bd) { bd = dd; tgt = u; }
      }
      if (tgt && t.cool <= 0) {
        t.cool = t.rate;
        this.projs.push({ id: this.nextId++, x: t.x, y: t.y - 20, target: tgt, team: t.team, dmg: t.dmg, splash: 0 });
      }
    }
  }

  updateInferno(t, dt) {
    t.hp -= t.decay * dt;
    if (t.hp <= 0) { this.destroyTower(t); return; }
    let tgt = null, bd = Infinity;
    for (const u of this.units) {
      if (!u.alive || u.team === t.team) continue;
      const dd = dist(t, u);
      if (dd < t.range && dd < bd) { bd = dd; tgt = u; }
    }
    if (!tgt) {
      for (const o of this.towers) {
        if (!o.alive || o.team === t.team || o === t) continue;
        const dd = dist(t, o) - o.r;
        if (dd < t.range && dd < bd) { bd = dd; tgt = o; }
      }
    }
    if (!tgt) { t.beamT = 0; t.beamTarget = null; return; }
    if (t.beamTarget !== tgt) { t.beamTarget = tgt; t.beamT = 0; t.cool = 0; }
    t.beamT += dt;
    t.cool -= dt;
    if (t.cool <= 0) {
      t.cool = t.rate;
      const ramp = Math.min(15, 1 + t.beamT * 2);
      const dmg = t.dmg * ramp;
      if (tgt.isTower) this.hitTower(tgt, dmg); else this.hitUnit(tgt, dmg);
    }
  }

  updateProjs(dt) {
    for (const p of this.projs) {
      if (p.dead) continue;
      if (p.target.alive) { p.tx = p.target.x; p.ty = p.target.y; }
      const dx = p.tx - p.x, dy = p.ty - p.y, L = Math.hypot(dx, dy), s = 320 * dt;
      if (L <= s + 4) {
        if (p.splash) {
          for (const u of this.units) {
            if (u.alive && u.team !== p.team && Math.hypot(u.x - p.tx, u.y - p.ty) < p.splash) this.hitUnit(u, p.dmg);
          }
        } else if (p.target.alive) {
          if (p.target.isTower) this.hitTower(p.target, p.dmg * (p.towerDmgMul || 1)); else this.hitUnit(p.target, p.dmg);
        }
        p.dead = true;
      } else {
        p.x += dx / L * s; p.y += dy / L * s;
      }
    }
    this.projs = this.projs.filter(p => !p.dead);
  }

  // ---- state for clients ---------------------------------------------------
  // Events are kept until clearEvents(), so no event is lost between two broadcasts.
  clearEvents() { this.events = []; }

  snapshot() {
    const r1 = v => Math.round(v * 10) / 10;
    return {
      time: r1(this.time),
      overtime: this.overtime,
      ended: this.ended,
      result: this.result,
      crowns: this.crowns.slice(),
      players: Object.values(this.players).map(p => ({
        id: p.id, team: p.team, elixir: Math.floor(p.elixir * 10) / 10,
        hand: p.hand.slice(), next: p.queue[0], plays: Object.assign({}, p.plays),
        champ: (() => { const c = this.units.find(u => u.alive && u.champ && u.owner === p.id); return c ? { unitId: c.id, card: c.cardId, cd: Math.round(c.abilityCd * 10) / 10, cost: ABILITY[c.cardId].cost } : null; })()
      })),
      towers: this.towers.map(t => ({
        id: t.id, kind: t.kind, team: t.team, x: t.x, y: t.y,
        hp: Math.max(0, Math.round(t.hp)), maxHp: t.maxHp,
        alive: t.alive, active: t.active, frozen: t.frozenT > 0
      })),
      units: this.units.filter(u => u.alive).map(u => ({
        id: u.id, card: u.cardId, team: u.team, x: r1(u.x), y: r1(u.y),
        hp: Math.max(0, Math.round(u.hp)), maxHp: Math.round(u.maxHp),
        air: u.air, frozen: u.frozenT > 0, moving: u.moving, champ: u.champ, cloak: u.cloakT > 0
      })),
      zones: this.zones.map(z => ({ id: z.id, type: z.type, team: z.team, x: z.x, y: z.y, r: z.r, t: Math.round(z.t * 100) / 100 })),
      projs: this.projs.map(p => ({ id: p.id, x: Math.round(p.x), y: Math.round(p.y), team: p.team, splash: p.splash })),
      events: this.events.slice()
    };
  }
}


// ---- AI opponent (team 1 in solo games, either team for online bots). It reads the battle and plays through the same rules as a player. ----
function createAI(battle, pid, opts) {
  const think = opts.think || 1.5;
  const tactics = opts.tactics || 0;      // 0 basic, 1 counters and defence, 2 full tactics
  let timer = 2;
  let push = null;                         // { unit, supported } for the current heavy push
  const P = () => battle.players[pid];
  const team = () => P().team;
  const has = id => P().hand.includes(id) && CARD_COST(id) <= P().elixir;
  const enemies = () => battle.units.filter(u => u.alive && u.team !== P().team);
  const cluster = (en, u, r) => en.filter(o => dist(o, u) < r);
  const centre = g => ({ x: g.reduce((s, o) => s + o.x, 0) / g.length, y: g.reduce((s, o) => s + o.y, 0) / g.length });

  // Team 1 (top) owns the small-y half and team 0 (bottom) owns the large-y half.
  // These helpers mirror every placement so online bots play correctly on BOTH teams.
  const ownY = y => team() === 0 ? clamp(y, RIVER_BOT + 10, H - 30) : clamp(y, 30, RIVER_TOP - 10);
  const behind = (y, d) => team() === 0 ? y + d : y - d;       // away from the river, towards own towers
  const inThreatZone = (u, extra = 0) => team() === 0
    ? u.y > RIVER_BOT - 90 - extra
    : u.y < RIVER_TOP + 90 + extra;
  const bridgePushY = () => team() === 0
    ? Math.min(H - 40, RIVER_BOT + 150)
    : Math.max(40, RIVER_TOP - 150);
  const bridgeRushY = () => team() === 0 ? RIVER_BOT + 120 : RIVER_TOP - 120;
  const fallbackY = () => team() === 0
    ? Math.min(H - 40, RIVER_BOT + 110)
    : Math.max(40, RIVER_TOP - 110);

  // units go on the AI's own half; spells may go anywhere on the field
  const play = (id, x, y) => {
    if (!has(id)) return false;
    if (SPELLS[id]) return battle.play(pid, id, clamp(x, 0, W), clamp(y, 20, H - 20)).ok;
    return battle.play(pid, id, clamp(x, 24, W - 24), ownY(y)).ok;
  };

  // the player's recent placements on each lane (for counterattacks)
  const counterLane = () => {
    const now = battle.elapsed(), cost = [0, 0];
    for (const r of battle.placeLog) if (r.team !== P().team && r.t >= now - 10) cost[r.lane] += r.cost;
    let open = -1;
    if (cost[0] >= 6 && cost[1] <= 1) open = 1;
    else if (cost[1] >= 6 && cost[0] <= 1) open = 0;
    if (open < 0) return false;
    const fast = ['hogrider', 'skeletons', 'goblin'].find(id => has(id));
    return fast ? play(fast, BRIDGES[open], bridgeRushY()) : false;
  };

  const spells = en => {
    for (const u of en) {
      const g4 = cluster(en, u, 120);
      if (g4.length >= 4 && has('arrows')) return play('arrows', centre(g4).x, centre(g4).y);
      const g3 = cluster(en, u, 90);
      if (g3.length >= 3 && has('tornado')) return play('tornado', centre(g3).x, centre(g3).y);
      const g3f = cluster(en, u, 70);
      if (g3f.length >= 3 && has('fireball')) return play('fireball', centre(g3f).x, centre(g3f).y);
    }
    const low = battle.towers.find(t => t.alive && t.team !== P().team && t.hp < 350);
    if (low && has('fireball')) return play('fireball', low.x, low.y);
    return false;
  };

  const counter = en => {
    const big = en.find(u => (u.cardId === 'giant' || u.cardId === 'pekka' || u.cardId === 'lumber') && inThreatZone(u));
    if (big) {
      if (has('spear')) return play('spear', big.x, behind(big.y, 40));
      if (has('inferno')) return play('inferno', big.x, team() === 0 ? RIVER_BOT + 110 : RIVER_TOP - 110);
      if (has('skeletons')) return play('skeletons', big.x, behind(big.y, 30));
    }
    const bal = en.find(u => u.balloon && inThreatZone(u, 30));
    if (bal && has('archer')) return play('archer', bal.x, behind(bal.y, 120));
    const crowd = en.find(u => cluster(en, u, 70).length >= 3);
    if (crowd && has('valkyrie')) return play('valkyrie', crowd.x, behind(crowd.y, 40));
    const rng = en.find(u => u.kind === 'ranged' && !u.air && inThreatZone(u, 10));
    if (rng && has('knight')) return play('knight', rng.x, behind(rng.y, 30));
    const hog = en.find(u => u.cardId === 'hogrider' && inThreatZone(u, 10));
    if (hog && has('knight')) return play('knight', hog.x, behind(hog.y, 30));
    const gob = en.find(u => u.bomber && inThreatZone(u, 10));
    if (gob && has('spear')) return play('spear', gob.x, behind(gob.y, 30));
    return false;
  };

  const defend = (incoming, en) => {
    const t = team();
    const threat = incoming.slice().sort((a, b) => t === 0 ? b.y - a.y : a.y - b.y)[0];
    const tw = battle.towers.filter(x => x.alive && x.team === P().team).sort((a, b) => dist(a, threat) - dist(b, threat))[0];
    if (!tw) return false;
    if (counter(en)) return true;
    const front = ['spear', 'knight', 'skeletons'].find(id => has(id));
    if (!front) return false;
    // place the defender between its tower and the river, just in front of the threat
    const frontY = t === 0
      ? Math.max(RIVER_BOT + 30, Math.min(tw.y - 50, threat.y + 40))
      : Math.min(RIVER_TOP - 30, Math.max(tw.y + 50, threat.y - 40));
    play(front, threat.x, frontY);
    const back = ['wizard', 'archer'].find(id => has(id));
    if (back) play(back, tw.x, behind(tw.y, 40));
    return true;
  };

  const pushAttack = () => {
    if (push && !push.unit.alive) push = null;
    const t = team();
    // support the heavy push while it is still on its way to the river
    const beforeRiver = push && (t === 0 ? push.unit.y > RIVER_BOT - 130 : push.unit.y < RIVER_TOP + 130);
    if (push && !push.supported && beforeRiver) {
      const sup = ['wizard', 'archer', 'knight'].find(id => has(id));
      if (sup) { push.supported = true; return play(sup, push.unit.x, behind(push.unit.y, 40)); }
    }
    if (!push && P().elixir >= 8) {
      const heavy = ['giant', 'pekka', 'balloon'].find(id => has(id));
      if (heavy) {
        play(heavy, BRIDGES[Math.random() < 0.5 ? 0 : 1], bridgePushY());
        const unit = battle.units.filter(u => u.alive && u.team === P().team && u.cardId === heavy).pop();
        if (unit) push = { unit, supported: false };
        return true;
      }
    }
    return false;
  };

  // the AI presses its champion's ability when the moment is right
  const useAbility = () => {
    const cu = battle.units.find(u => u.alive && u.champ && u.owner === pid);
    if (!cu || cu.abilityCd > 0 || P().elixir < ABILITY[cu.cardId].cost) return false;
    const en = enemies();
    let go = false;
    if (cu.cardId === 'gknight') go = en.some(e => dist(e, cu) < 200);
    else if (cu.cardId === 'royalGiant') go = en.some(e => dist(e, cu) < 160);
    else if (cu.cardId === 'bking') go = en.filter(e => dist(e, cu) < 110).length >= 2;
    else if (cu.cardId === 'aqueen') {
      const towerNear = battle.towers.some(t => t.alive && t.team === P().team && dist(t, cu) < 180);
      go = en.some(e => dist(e, cu) < 160) || (towerNear && en.length >= 2);
    }
    return go ? battle.ability(pid, cu.id).ok : false;
  };

  const act = () => {
    if (useAbility()) return;
    const en = enemies();
    const t = team();
    if (tactics >= 2 && spells(en)) return;
    const incoming = en.filter(u => inThreatZone(u));
    if (incoming.length && tactics >= 1 && defend(incoming, en)) return;
    if (tactics >= 2 && counterLane()) return;
    if (tactics >= 1 && pushAttack()) return;
    const floor = tactics >= 1 ? 9 : 7;
    if (P().elixir >= floor) {
      const ids = P().hand.filter(id => CARD_COST(id) <= P().elixir);
      if (ids.length) play(ids[Math.floor(Math.random() * ids.length)], W / 2 + (Math.random() - 0.5) * 200, fallbackY());
    }
  };

  return {
    step(dt) {
      timer -= dt;
      if (timer > 0) return;
      timer = think * (0.85 + Math.random() * 0.3);
      act();
    }
  };
}

module.exports = { Battle, createAI, ABILITY, W, H, RIVER_TOP, RIVER_BOT, RIVER_MID, BRIDGES, CARD_IDS, DT, UNITS, SPAWN_UNITS, SPELLS, EVO, TOWER_SPELL_MULT };

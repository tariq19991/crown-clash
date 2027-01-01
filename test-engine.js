'use strict';
const assert = require('assert');
const { Battle, W, H, RIVER_TOP, RIVER_BOT, BRIDGES } = require('./engine');
const mkPlayers = () => players().map(p => ({ ...p, levels: {} }));

const DECK = ['knight', 'archer', 'giant', 'pekka', 'wizard', 'skeletons', 'dragon', 'fireball'];
const players = () => [
  { id: 'a', team: 0, deck: DECK.slice() },
  { id: 'b', team: 0, deck: DECK.slice() },
  { id: 'c', team: 1, deck: DECK.slice() },
  { id: 'd', team: 1, deck: DECK.slice() }
];
const run = (b, seconds) => { const n = Math.round(seconds / 0.05); for (let i = 0; i < n && !b.ended; i++) b.tick(); };
const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('hand cycles: played card goes to the back, next card enters its slot', () => {
  const b = new Battle(mkPlayers());
  b.players.a.elixir = 10;
  const before = b.players.a.hand.slice();
  const next = b.players.a.queue[0];
  assert.deepStrictEqual(b.play('a', before[0], 100, H - 200), { ok: true });
  assert.strictEqual(b.players.a.hand[0], next);
  assert.strictEqual(b.players.a.queue[b.players.a.queue.length - 1], before[0]);
});

test('placement: each team only deploys on its own half, spells anywhere', () => {
  const b = new Battle(mkPlayers());
  b.players.a.elixir = 10; b.players.c.elixir = 10;
  assert.strictEqual(b.play('a', 'knight', 100, 100).ok, false);            // a (team 0) at the top
  assert.strictEqual(b.play('c', 'knight', 100, H - 100).ok, false);        // c (team 1) at the bottom
  assert.strictEqual(b.play('a', 'knight', 100, H - 200).ok, true);
  assert.strictEqual(b.play('c', 'knight', 100, 200).ok, true);
  b.players.a.hand = ['fireball', 'archer', 'giant', 'pekka']; b.players.a.elixir = 10;
  assert.strictEqual(b.play('a', 'fireball', 100, 300).ok, true);           // spells may be cast anywhere
});

test('elixir: regenerates 1 point every 2.8 seconds, capped at 10', () => {
  const b = new Battle(mkPlayers());
  const start = b.players.a.elixir;
  run(b, 2.8);
  assert.ok(Math.abs(b.players.a.elixir - (start + 1)) < 0.05, 'one point per 2.8s');
  run(b, 60);
  assert.ok(b.players.a.elixir <= 10);
});

test('cannot play a card that is not in hand or without enough elixir', () => {
  const b = new Battle(mkPlayers());
  b.players.a.elixir = 2;
  assert.strictEqual(b.play('a', 'knight', 100, H - 200).ok, false);        // knight costs 3
  assert.strictEqual(b.play('a', 'skeletons', 100, H - 200).reason, 'card not in hand');
});

test('ground unit walks over a bridge and destroys an enemy princess, crowns awarded', () => {
  const b = new Battle(mkPlayers());
  b.players.a.elixir = 10;
  b.play('a', 'giant', BRIDGES[0], H - 200);
  const g = b.units[0];
  g.hp = 1e6; g.maxHp = 1e6;     // a tanked giant, so the test checks the path and the attack, not the balance
  run(b, 120);
  const pr = b.towers.find(t => t.team === 1 && t.kind === 'princess' && t.x === BRIDGES[0]);
  assert.strictEqual(pr.alive, false, 'princess destroyed');
  assert.ok(b.crowns[0] >= 1, 'team 0 earned a crown');
});

test('enemy king stays asleep until hit or until a princess falls', () => {
  const b = new Battle(mkPlayers());
  const king = b.towers.find(t => t.team === 1 && t.kind === 'king');
  assert.strictEqual(king.active, false);
  run(b, 5);
  assert.strictEqual(king.active, false, 'does not wake by itself');
  b.hitTower(king, 1);
  assert.strictEqual(king.active, true, 'a hit wakes the king');
});

test('match timer: tie goes to overtime, first tower in overtime wins', () => {
  const b = new Battle(mkPlayers());
  run(b, 181);
  assert.strictEqual(b.overtime, true);
  assert.strictEqual(b.ended, false);
  const pr = b.towers.find(t => t.team === 1 && t.kind === 'princess');
  b.destroyTower(pr);
  assert.strictEqual(b.ended, true);
  assert.strictEqual(b.result.winnerTeam, 0);
  assert.strictEqual(b.result.reason, 'overtime');
});

test('timer without changes ends in a draw after overtime', () => {
  const b = new Battle(mkPlayers());
  run(b, 181 + 61);
  assert.strictEqual(b.ended, true);
  assert.strictEqual(b.result.winnerTeam, -1);
  assert.strictEqual(b.result.reason, 'draw');
});

test('freeze stops movement for about 3.5 seconds', () => {
  const b = new Battle(mkPlayers());
  const u = b.spawn(1, 'knight', 200, 300, 1);
  b.spawn(0, 'knight', 200, 500, 1);
  b.castSpell(0, 'freeze', 200, 300);
  const y0 = u.y;
  run(b, 2);
  assert.strictEqual(u.y, y0, 'frozen unit does not move');
  run(b, 3);
  assert.notStrictEqual(u.y, y0, 'unit moves again after the freeze');
});

test('ground melee cannot hit flying units; a dragon crosses the river straight', () => {
  const b = new Battle(mkPlayers());
  const dragon = b.spawn(1, 'dragon', BRIDGES[0] + 60, 360, 1);
  const knight = b.spawn(0, 'knight', BRIDGES[0] + 60, 380, 1);
  dragon.frozenT = 1000;           // keep the dragon still so only the knight could hit it
  const hp0 = dragon.hp;
  run(b, 3);
  assert.strictEqual(dragon.hp, hp0, 'knight cannot reach a flyer');

  // a flyer in the middle of the field crosses the river at once, with no bridge involved
  const b2 = new Battle(mkPlayers());
  const fly = b2.spawn(0, 'dragon', 260, RIVER_BOT + 40, 1);
  run(b2, 4);
  assert.ok(fly.y < RIVER_TOP, 'flyer crossed the river within 4s');
  // a ground unit in the same spot must walk to a bridge first
  const b3 = new Battle(mkPlayers());
  const gnd = b3.spawn(0, 'knight', 260, RIVER_BOT + 40, 1);
  run(b3, 0.5);
  assert.ok(gnd.x > 260, 'ground unit steers sideways toward the nearest bridge (BRIDGES[1] at this spot)');
});

test('same inputs give the same result (needed for server authority)', () => {
  const script = (b) => {
    b.players.a.elixir = 10; b.players.c.elixir = 10;
    b.play('a', 'giant', BRIDGES[0], H - 200);
    b.play('c', 'pekka', BRIDGES[1], 200);
    run(b, 40);
    return JSON.stringify(b.snapshot());
  };
  const s1 = script(new Battle(mkPlayers()));
  const s2 = script(new Battle(mkPlayers()));
  assert.strictEqual(s1, s2);
});

test('forfeit ends the match for the forfeiting team', () => {
  const b = new Battle(mkPlayers());
  b.forfeit('a', 'forfeit');
  assert.strictEqual(b.ended, true);
  assert.strictEqual(b.result.winnerTeam, 1);
  assert.strictEqual(b.result.reason, 'forfeit');
});

test('events stay until cleared, and placements produce a spell event', () => {
  const b = new Battle(mkPlayers());
  b.players.a.elixir = 10;
  b.players.a.hand = ['fireball', 'archer', 'giant', 'pekka'];
  b.play('a', 'fireball', 100, 300);
  assert.ok(b.snapshot().events.some(e => e.type === 'spell' && e.id === 'fireball'));
  b.clearEvents();
  assert.strictEqual(b.snapshot().events.length, 0);
});

let failed = 0;
for (const [name, fn] of tests) {
  try { fn(); console.log('PASS', name); }
  catch (e) { failed++; console.log('FAIL', name, '\n   ', e.message); }
}
console.log(failed ? `\n${failed} test(s) failed` : `\nAll ${tests.length} tests passed`);
process.exit(failed ? 1 : 0);

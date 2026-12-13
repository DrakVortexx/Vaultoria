'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const w = require('../warzone');

test('arena rules are fixed and finite', () => {
  assert.strictEqual(w.MAX_HP, 100);
  assert.strictEqual(w.ATTACK_DAMAGE, 10);
  assert.strictEqual(w.ATTACK_COOLDOWN_MS, 600);
  assert.strictEqual(w.TICK_MS, 50);
  assert.strictEqual(w.RECONNECT_GRACE_MS, 10000);
  assert.ok(w.ARENA_W > w.ARENA_H);
  assert.ok(w.MAX_HP % w.ATTACK_DAMAGE === 0);
});

test('money wagers use the allowed range', () => {
  assert.deepStrictEqual(w.normalizeWager({ type: 'money', amount: 5000 }, {}, () => true),
    { ok: true, wager: { type: 'money', amount: 5000 } });
  assert.strictEqual(w.normalizeWager({ type: 'money', amount: 999 }, {}, () => true).ok, false);
  assert.strictEqual(w.normalizeWager({ type: 'money', amount: 1e15 }, {}, () => true).ok, false);
  assert.strictEqual(w.normalizeWager({ type: 'money', amount: 'abc' }, {}, () => true).ok, false);
  assert.deepStrictEqual(w.normalizeWager(null, {}, () => true), { ok: true, wager: { type: 'none' } });
});

test('item wagers require ownership and a known item key', () => {
  const counts = { 'common:Iron Scrap': 7 };
  assert.deepStrictEqual(w.normalizeWager({ type: 'item', key: 'common:Iron Scrap', qty: 3 }, counts, () => true),
    { ok: true, wager: { type: 'item', key: 'common:Iron Scrap', qty: 3 } });
  assert.strictEqual(w.normalizeWager({ type: 'item', key: 'common:Iron Scrap', qty: 9 }, counts, () => true).ok, false);
  assert.strictEqual(w.normalizeWager({ type: 'item', key: 'fake:Thing', qty: 1 }, counts, () => true).ok, false);
  assert.strictEqual(w.normalizeWager({ type: 'item', key: 'common:Iron Scrap', qty: 0 }, counts, () => true).ok, false);
  assert.strictEqual(w.normalizeWager({ type: 'other' }, counts, () => true).ok, false);
});

test('wager application debits and credits item stacks', () => {
  const counts = { 'rare:Plasma Crystal': 5, 'common:Iron Scrap': 1 };
  const wager = { type: 'item', key: 'rare:Plasma Crystal', qty: 5 };
  w.applyWagerToCounts(counts, wager, -1);
  assert.strictEqual(counts['rare:Plasma Crystal'], undefined);
  w.applyWagerToCounts(counts, wager, 1);
  assert.strictEqual(counts['rare:Plasma Crystal'], 5);
  assert.strictEqual(w.moneyOf({ type: 'money', amount: 2500 }), 2500);
  assert.strictEqual(w.moneyOf(wager), 0);
});

test('movement stays inside the arena and diagonals are normalized', () => {
  const p = w.stepPosition({ x: 0, y: 0 }, 1, 1, 0.25);
  assert.ok(Math.abs(p.x - w.MOVE_SPEED * 0.25 / Math.SQRT2) < 1e-9);
  assert.ok(Math.abs(p.y - w.MOVE_SPEED * 0.25 / Math.SQRT2) < 1e-9);
  const corner = w.stepPosition({ x: w.ARENA_W, y: w.ARENA_H }, 5, 5, 1);
  assert.strictEqual(corner.x, w.ARENA_W - w.FIGHTER_W);
  assert.strictEqual(corner.y, w.ARENA_H - w.FIGHTER_H);
  assert.deepStrictEqual(w.stepPosition({ x: 10, y: 10 }, NaN, null, 1), { x: 10, y: 10 });
});

test('facing comes from movement input and hit tests respect it', () => {
  const fallback = { x: 0, y: 1 };
  assert.deepStrictEqual(w.facingFromInput(0, 0, fallback), fallback);
  const facing = w.facingFromInput(1, 0, fallback);
  assert.ok(Math.abs(facing.x - 1) < 1e-9);
  const attacker = { x: 100, y: 100, facing };
  assert.strictEqual(w.inAttackRange(attacker, { x: 140, y: 100 }), true);
  assert.strictEqual(w.inAttackRange(attacker, { x: 60, y: 100 }), false);
  assert.strictEqual(w.inAttackRange(attacker, { x: 300, y: 100 }), false);
});

test('overlapping fighters always take melee damage', () => {
  const attacker = { x: 200, y: 200, facing: { x: -1, y: 0 } };
  assert.strictEqual(w.inAttackRange(attacker, { x: 200, y: 200 }), true);
  assert.strictEqual(w.inAttackRange(attacker, { x: 205, y: 200 }), true);
  assert.strictEqual(w.inAttackRange({ x: 200, y: 200, facing: { x: 0, y: 0 } }, { x: 240, y: 200 }), true);
});

test('attack cooldown and fight timeout decisions', () => {
  assert.strictEqual(w.canAttack(1000, 0), true);
  assert.strictEqual(w.canAttack(1000, 500), false);
  assert.strictEqual(w.canAttack(1100, 500), true);
  assert.strictEqual(w.decideTimeout(60, 30), 'a');
  assert.strictEqual(w.decideTimeout(30, 60), 'b');
  assert.strictEqual(w.decideTimeout(50, 50), 'draw');
});

test('weapon definitions and normalization', () => {
  assert.strictEqual(w.WEAPON_SWORD, 'sword');
  assert.strictEqual(w.WEAPON_BOW, 'bow');
  assert.strictEqual(w.weaponDef('sword').melee, true);
  assert.strictEqual(w.weaponDef('sword').damage, w.ATTACK_DAMAGE);
  assert.strictEqual(w.weaponDef('bow').melee, false);
  assert.strictEqual(w.weaponDef('bow').damage, w.BOW_DAMAGE);
  assert.strictEqual(w.weaponDef('nonsense').id, w.WEAPON_SWORD);
  assert.strictEqual(w.normalizeWeapon('bow'), 'bow');
  assert.strictEqual(w.normalizeWeapon('nope'), 'sword');
});

test('attack cooldown gates melee and bow separately', () => {
  assert.strictEqual(w.canAttack(600, 0, w.ATTACK_COOLDOWN_MS), true);
  assert.strictEqual(w.canAttack(599, 0, w.ATTACK_COOLDOWN_MS), false);
  // The bow fires slower than the sword.
  assert.ok(w.BOW_COOLDOWN_MS > w.ATTACK_COOLDOWN_MS);
  assert.strictEqual(w.canAttack(700, 0, w.BOW_COOLDOWN_MS), false);
  assert.strictEqual(w.canAttack(w.BOW_COOLDOWN_MS, 0, w.BOW_COOLDOWN_MS), true);
  // No cooldown supplied falls back to the melee value.
  assert.strictEqual(w.canAttack(600, 0), true);
});

test('barrier layout is deterministic, in-bounds and clear of spawns', () => {
  const a = w.generateBarriers(w.BARRIER_COUNT, 12345);
  const b = w.generateBarriers(w.BARRIER_COUNT, 12345);
  assert.deepStrictEqual(a, b);
  assert.strictEqual(a.length, w.BARRIER_COUNT);
  assert.notDeepStrictEqual(a, w.generateBarriers(w.BARRIER_COUNT, 54321));
  const spawns = [
    { x: 120 + w.FIGHTER_W / 2, y: (w.ARENA_H - w.FIGHTER_H) / 2 },
    { x: w.ARENA_W - 120 - w.FIGHTER_W / 2, y: (w.ARENA_H - w.FIGHTER_H) / 2 }
  ];
  for (const r of a) {
    assert.ok(r.w >= w.BARRIER_MIN_W - 1 && r.w <= w.BARRIER_MAX_W);
    assert.ok(r.h >= w.BARRIER_MIN_H - 1 && r.h <= w.BARRIER_MAX_H);
    assert.ok(r.x >= 0 && r.x + r.w <= w.ARENA_W);
    assert.ok(r.y >= 0 && r.y + r.h <= w.ARENA_H);
    for (const s of spawns) {
      const cx = Math.max(r.x, Math.min(s.x, r.x + r.w));
      const cy = Math.max(r.y, Math.min(s.y, r.y + r.h));
      assert.ok(Math.hypot(cx - s.x, cy - s.y) >= w.SPAWN_CLEAR_RADIUS - 1e-9);
    }
  }
  for (let i = 0; i < a.length; i++) {
    for (let j = i + 1; j < a.length; j++) assert.strictEqual(w.rectsOverlap(a[i], a[j]), false);
  }
});

test('barriers block movement but fighters slide along cover', () => {
  const barriers = [{ x: 300, y: 100, w: 100, h: 100 }];
  assert.strictEqual(w.hitsBarrier(w.fighterBody(300, 100), barriers), true);
  assert.strictEqual(w.hitsBarrier(w.fighterBody(50, 50), barriers), false);
  // Walking straight into the barrier is refused.
  assert.strictEqual(w.resolveMove({ x: 280, y: 120 }, 1, 0, 0.2, barriers).x, 280);
  // Diagonally into it, the blocked axis stays put while the other slides.
  const slide = w.resolveMove({ x: 260, y: 150 }, 1, -1, 0.2, barriers);
  assert.strictEqual(slide.x, 260);
  assert.ok(slide.y < 150);
});

test('bow projectiles travel, collide and expire', () => {
  const p = w.makeProjectile(7, 100, 100, 1, 0, 1000);
  assert.strictEqual(p.ownerId, 7);
  assert.ok(Math.abs(p.vx - w.PROJECTILE_SPEED) < 1e-9);
  assert.ok(Math.abs(p.vy) < 1e-9);
  assert.strictEqual(p.expiresAt, 1000 + w.BOW_LIFETIME_MS);
  const s = w.stepProjectile(p, 0.5);
  assert.ok(Math.abs(s.x - (100 + w.PROJECTILE_SPEED * 0.5)) < 1e-6);
  assert.ok(Math.abs(s.y - 100) < 1e-6);
  assert.strictEqual(w.projectileExpired(p, 999), false);
  assert.strictEqual(w.projectileExpired(p, 1000 + w.BOW_LIFETIME_MS), true);
  assert.strictEqual(w.projectileOutOfArena({ x: 10, y: 10 }), false);
  assert.strictEqual(w.projectileOutOfArena({ x: w.ARENA_W + 50, y: 10 }), true);
  assert.strictEqual(w.projectileOutOfArena({ x: -50, y: 10 }), true);
  // Arbitrary aim vectors are normalized to the projectile speed.
  const d = w.makeProjectile(1, 0, 0, 3, 4, 0);
  assert.ok(Math.abs(Math.hypot(d.vx, d.vy) - w.PROJECTILE_SPEED) < 1e-6);
});

test('circle/rect hit detection is inclusive at the edge', () => {
  assert.strictEqual(w.circleRectHit(50, 50, 5, 40, 40, 20, 20), true);
  assert.strictEqual(w.circleRectHit(38, 50, 5, 40, 40, 20, 20), true);
  assert.strictEqual(w.circleRectHit(30, 50, 5, 40, 40, 20, 20), false);
});

test('server delegates warzone rules to the shared module', () => {
  const root = path.join(__dirname, '..');
  const server = fs.readFileSync(path.join(root, 'server.js'), 'utf8');
  const client = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(server, /require\('\.\/warzone'\)/);
  assert.match(server, /warzone\.normalizeWager\(/);
  assert.match(server, /warzone\.applyWagerToCounts\(/);
  assert.match(server, /warzone\.resolveMove\(/);
  assert.match(server, /warzone\.generateBarriers\(/);
  assert.match(server, /warzone\.makeProjectile\(/);
  assert.match(server, /warzone\.weaponDef\(/);
  assert.match(client, /warzoneStart/);
  assert.match(client, /warzoneInput/);
  assert.doesNotMatch(client, /\bATTACK_COOLDOWN_MS\b/);
});

'use strict';

const test = require('node:test');
const assert = require('node:assert');
const mg = require('../move-guard');

test('guard limits are sane', () => {
  assert.ok(mg.MAX_SPEED > 260, 'allowance sits above the real walk speed');
  assert.ok(mg.MAX_BURST >= 100 && mg.MAX_BURST <= 200);
  assert.ok(mg.MAX_X > mg.MIN_X && mg.MAX_Y > mg.MIN_Y);
});

test('clampToWorld keeps coordinates inside the playable area', () => {
  assert.deepStrictEqual(mg.clampToWorld(-9999, 99999), { x: mg.MIN_X, y: mg.MAX_Y });
  assert.deepStrictEqual(mg.clampToWorld(1000, 200), { x: 1000, y: 200 });
  assert.deepStrictEqual(mg.clampToWorld(NaN, undefined), { x: mg.MIN_X, y: mg.MIN_Y });
});

test('normal walking steps are accepted', () => {
  const r = mg.step({ x: 1400, y: 850 }, { x: 1418, y: 850 }, mg.MAX_BURST, 0.07);
  assert.strictEqual(r.x, 1418);
  assert.strictEqual(r.y, 850);
  assert.strictEqual(r.clamped, false);
  assert.ok(r.budget < mg.MAX_BURST);
});

test('a teleport is clamped to the burst allowance', () => {
  const prev = { x: 1400, y: 850 };
  const r = mg.step(prev, { x: 999999, y: -999999 }, mg.MAX_BURST, 0);
  const d = Math.hypot(r.x - prev.x, r.y - prev.y);
  assert.ok(d <= mg.MAX_BURST + 1e-6, 'moved ' + d);
  assert.strictEqual(r.clamped, true);
  assert.strictEqual(r.budget, 0);
});

test('step clamps to the world edge', () => {
  const r = mg.step({ x: mg.MIN_X, y: 850 }, { x: mg.MIN_X - 50, y: 850 }, mg.MAX_BURST, 0);
  assert.strictEqual(r.x, mg.MIN_X);
  assert.strictEqual(r.clamped, true);
});

test('sustained speed is capped near the allowance', () => {
  let pos = { x: 1400, y: 850 };
  let budget = mg.MAX_BURST;
  const dt = 0.05;
  let moved = 0;
  for (let i = 0; i < 20; i++) { // one second of a best-case speed hack
    const r = mg.step(pos, { x: pos.x + 100000, y: pos.y }, budget, dt);
    moved += Math.hypot(r.x - pos.x, r.y - pos.y);
    pos = { x: r.x, y: r.y };
    budget = r.budget;
  }
  assert.ok(moved <= mg.MAX_SPEED * 1 + mg.MAX_BURST + 1, 'moved ' + moved);
  assert.ok(moved > 0);
});

test('invalid coordinates fall back safely', () => {
  const r = mg.step({ x: 1400, y: 850 }, { x: 'abc', y: undefined }, mg.MAX_BURST, 0.05);
  assert.strictEqual(r.x, 1400);
  assert.strictEqual(r.y, 850);
});

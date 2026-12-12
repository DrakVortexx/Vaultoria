'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const inv = require('../investment');

test('investment quote is deterministic and within bounds', () => {
  const now = Date.UTC(2026, 0, 1, 12, 30, 0);
  const a = inv.quotePrice(10000, 5, 'Dragonheart Battery', now);
  const b = inv.quotePrice(10000, 5, 'Dragonheart Battery', now);
  assert.strictEqual(a, b);
  assert.ok(a >= Math.floor(10000 * inv.INVEST_FLOOR));
  assert.ok(a <= Math.floor(10000 * inv.INVEST_CAP));
});

test('investment never wipes to zero and has floor', () => {
  const now = Date.UTC(2026, 4, 1, 1, 0, 0);
  for (let i = 0; i < 50; i++) {
    const v = inv.quotePrice(1000 + i * 123, i % 10, 'Item' + i, now);
    assert.ok(v >= 1);
    assert.ok(v >= Math.floor((1000 + i * 123) * inv.INVEST_FLOOR));
  }
});

test('investment offers are stable within the same hour', () => {
  const R = [
    { key: 'common', color: '#aaa', weight: 1 },
    { key: 'rare', color: '#48f', weight: 1 },
    { key: 'epic', color: '#b5f', weight: 1 }
  ];
  const items = { common: ['Rock'], rare: ['Gem'], epic: ['Relic'] };
  const base = { Rock: 10, Gem: 100, Relic: 1000 };
  const t = Date.UTC(2026, 5, 1, 10, 5, 0);
  const a = inv.buildOffers(R, items, base, t);
  const b = inv.buildOffers(R, items, base, t + 10 * 60 * 1000);
  assert.deepStrictEqual(a, b);
  assert.strictEqual(a.length, 3);
});

test('client investment UI only uses client-side vault helpers', () => {
  // vaultUsed/vaultCap only exist in server.js. Calling them from index.html
  // throws a ReferenceError and blanks the Invest tab, so the client must use
  // its own helper (or state.used) instead.
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /function invVaultUsed\(/);
  assert.doesNotMatch(html, /\bvaultUsed\s*\(/);
  assert.doesNotMatch(html, /\bvaultCap\s*\(/);
});

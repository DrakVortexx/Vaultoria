'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const bp = require('../battlepass');

test('season has 50 tiers with a strictly increasing cumulative XP curve', () => {
  assert.strictEqual(bp.TIERS, 50);
  assert.strictEqual(bp.TIER_DATA.length, 50);
  assert.strictEqual(bp.cumXp(0), 0);
  let last = 0;
  for (let t = 1; t <= bp.TIERS; t++) {
    const xp = bp.cumXp(t);
    assert.ok(xp > last, 'tier ' + t + ' must cost more than the previous tier');
    assert.strictEqual(bp.TIER_DATA[t - 1].xp, xp);
    last = xp;
  }
});

test('tierForXp inverts cumXp at every boundary', () => {
  for (let t = 0; t <= bp.TIERS; t++) {
    const need = bp.cumXp(t);
    assert.strictEqual(bp.tierForXp(need), t);
    if (t < bp.TIERS) {
      assert.strictEqual(bp.tierForXp(need - 1), Math.max(0, t - 1));
    }
  }
  assert.strictEqual(bp.tierForXp(999999999), bp.TIERS);
  assert.strictEqual(bp.tierForXp(-5), 0);
});

test('every free-track cosmetic also appears on the paid tracks, but earlier', () => {
  for (let i = 0; i < bp.COSMETIC_REWARDS.length; i++) {
    const c = bp.COSMETIC_REWARDS[i];
    const freeTier = bp.FREE_COSMETIC_TIERS[i];
    const plusTier = bp.PLUS_COSMETIC_TIERS[i];
    const premiumTier = bp.PREMIUM_COSMETIC_TIERS[i];
    assert.ok(premiumTier < plusTier, 'premium must unlock before plus for ' + c.key);
    assert.ok(plusTier < freeTier, 'plus must unlock before free for ' + c.key);

    assert.deepStrictEqual(bp.rewardFor('free', freeTier), {
      type: 'cosmetic', key: c.key, kind: c.kind, id: c.id, name: c.name, icon: c.icon
    });
    assert.strictEqual(bp.rewardFor('plus', plusTier).key, c.key);
    assert.strictEqual(bp.rewardFor('premium', premiumTier).key, c.key);
  }
});

test('money rewards are positive and paid tracks pay more than free', () => {
  for (let t = 1; t <= bp.TIERS; t++) {
    const free = bp.moneyFor(t, 'free');
    const plus = bp.moneyFor(t, 'plus');
    const premium = bp.moneyFor(t, 'premium');
    assert.ok(free > 0 && plus > free && premium > plus, 'tier ' + t);
  }
});

test('every tier has a reward on every track', () => {
  for (const row of bp.TIER_DATA) {
    for (const track of bp.TRACKS) {
      const r = row[track];
      assert.ok(r && (r.type === 'money' || r.type === 'cosmetic'), 'tier ' + row.tier + ' ' + track);
      if (r.type === 'money') assert.ok(r.amount > 0);
    }
  }
});

test('product ids map to the expected reward track', () => {
  assert.strictEqual(bp.trackForProduct('battlepass-plus'), 'plus');
  assert.strictEqual(bp.trackForProduct('battlepass-premium'), 'premium');
  assert.strictEqual(bp.trackForProduct('golden-sparkle'), null);
});

test('generator upgrade cost matches between server and client (regression)', () => {
  const root = path.join(__dirname, '..');
  const server = fs.readFileSync(path.join(root, 'server.js'), 'utf8');
  const client = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

  // Both sides must use the same discounted-early / full-curve formula so the
  // price shown is the price charged.
  assert.match(server, /const baseCost = Number\(level\) < 8 \? 300 : 15000;/);
  assert.match(server, /return Math\.floor\(n \* n \* baseCost\);/);
  assert.match(client, /const baseCost = state\.level < 8 \? 300 : 15000;/);
  assert.match(client, /return Math\.floor\(n \* n \* baseCost\);/);
  assert.match(server, /require\('\.\/battlepass'\)/);
});

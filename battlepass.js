'use strict';

/*
 * Vaultoria Battle Pass (Season 1)
 * ---------------------------------------------------------------
 * Pure, server-authoritative definitions and helpers. Kept free of
 * database/HTTP code so it can be unit tested (see test/battlepass.test.js).
 *
 * Progress is earned from playtime: XP_PER_MINUTE is awarded for every
 * minute a keeper holds a live in-game connection. Tiers unlock at a
 * smooth, increasing XP curve.
 *
 * Every cosmetic is obtainable on the FREE track - paid tracks unlock
 * the same cosmetics earlier and pay bigger money bonuses.
 */

const SEASON = 1;
const SEASON_NAME = 'Season 1: Neon Ascension';
const TIERS = 50;
const XP_PER_MINUTE = 10;

const COSMETIC_REWARDS = [
  { key: 'trail:aurora', kind: 'trail', id: 'aurora', name: 'Aurora Trail', icon: '\uD83C\uDF0C' },
  { key: 'color:160', kind: 'color', id: '160', name: 'Teal Aura', icon: '\uD83D\uDC8E' },
  { key: 'trail:void', kind: 'trail', id: 'void', name: 'Void Trail', icon: '\uD83C\uDF11' },
  { key: 'color:330', kind: 'color', id: '330', name: 'Rose Aura', icon: '\uD83C\uDF39' },
  { key: 'trail:cosmic', kind: 'trail', id: 'cosmic', name: 'Cosmic Trail', icon: '\u2728' }
];

// Same cosmetic index i appears on every track; paid tracks simply hit it sooner.
const FREE_COSMETIC_TIERS = [10, 20, 30, 40, 50];
const PLUS_COSMETIC_TIERS = [5, 15, 25, 35, 45];
const PREMIUM_COSMETIC_TIERS = [1, 11, 21, 31, 41];

const TRACKS = ['free', 'plus', 'premium'];

function trackTiers(track) {
  if (track === 'premium') return PREMIUM_COSMETIC_TIERS;
  if (track === 'plus') return PLUS_COSMETIC_TIERS;
  return FREE_COSMETIC_TIERS;
}

// XP needed to move from tier-1 to tier.
function tierCost(tier) {
  const n = Math.max(1, Math.min(TIERS, Math.floor(Number(tier) || 1)));
  return 120 + (n - 1) * 4;
}

// Total XP needed to reach `tier` (tier 0 = 0 XP).
function cumXp(tier) {
  const n = Math.max(0, Math.min(TIERS, Math.floor(Number(tier) || 0)));
  // sum_{k=1..n} (120 + 4(k-1)) = 120n + 2n(n-1)
  return 120 * n + 2 * n * (n - 1);
}

// Highest tier fully unlocked for the given XP total (0..TIERS).
function tierForXp(xp) {
  const x = Math.max(0, Number(xp) || 0);
  let t = 0;
  while (t < TIERS && x >= cumXp(t + 1)) t++;
  return t;
}

function moneyFor(tier, track) {
  const n = Math.max(1, Math.min(TIERS, Math.floor(Number(tier) || 1)));
  const mult = track === 'premium' ? 2.4 : track === 'plus' ? 1.6 : 1;
  return Math.round(25000 * Math.pow(1.18, n - 1) * mult);
}

function cosmeticFor(track, tier) {
  const idx = trackTiers(track).indexOf(Number(tier));
  return idx === -1 ? null : (COSMETIC_REWARDS[idx] || null);
}

function rewardFor(track, tier) {
  const c = cosmeticFor(track, tier);
  if (c) {
    return { type: 'cosmetic', key: c.key, kind: c.kind, id: c.id, name: c.name, icon: c.icon };
  }
  return { type: 'money', amount: moneyFor(tier, track) };
}

const TIER_DATA = (() => {
  const out = [];
  for (let t = 1; t <= TIERS; t++) {
    out.push({
      tier: t,
      xp: cumXp(t),
      free: rewardFor('free', t),
      plus: rewardFor('plus', t),
      premium: rewardFor('premium', t)
    });
  }
  return out;
})();

// Which track a purchase id unlocks.
function trackForProduct(productId) {
  if (productId === 'battlepass-plus') return 'plus';
  if (productId === 'battlepass-premium') return 'premium';
  return null;
}

module.exports = {
  SEASON,
  SEASON_NAME,
  TIERS,
  XP_PER_MINUTE,
  COSMETIC_REWARDS,
  FREE_COSMETIC_TIERS,
  PLUS_COSMETIC_TIERS,
  PREMIUM_COSMETIC_TIERS,
  TRACKS,
  trackTiers,
  tierCost,
  cumXp,
  tierForXp,
  moneyFor,
  cosmeticFor,
  rewardFor,
  TIER_DATA,
  trackForProduct
};

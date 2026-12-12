'use strict';

const INVEST_RESET_MS = 60 * 60 * 1000;
const INVEST_OFFERS = 3;
const INVEST_FLOOR = 0.25;
const INVEST_CAP = 1.60;
const INVEST_EV = 0.95;
const INVEST_SPEND_MIN = 1000;
const INVEST_SPEND_PCT = 0.35;

function hash32(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rand01(seed) {
  return (hash32(seed) % 1000000) / 1000000;
}

function investHour(now) {
  return Math.floor(Number(now || Date.now()) / INVEST_RESET_MS);
}

function nextInvestReset(now) {
  return (investHour(now) + 1) * INVEST_RESET_MS;
}

function quoteMultiplier(buyPrice, rarityIndex, itemName, now) {
  const hour = investHour(now);
  const ri = Math.max(0, Math.min(20, Math.floor(Number(rarityIndex) || 0)));
  const base = Math.max(0, Math.floor(Number(buyPrice) || 0));
  const wave = (rand01('q|' + hour + '|' + ri + '|' + base + '|' + itemName) * 2) - 1;
  const rarityVol = Math.min(0.55, 0.18 + ri * 0.035);
  const raw = INVEST_EV + wave * rarityVol;
  return Math.max(INVEST_FLOOR, Math.min(INVEST_CAP, raw));
}

function quotePrice(buyPrice, rarityIndex, itemName, now) {
  const base = Math.max(0, Math.floor(Number(buyPrice) || 0));
  const mult = quoteMultiplier(base, rarityIndex, itemName, now);
  return Math.max(1, Math.floor(base * mult));
}

function spendLimit(money) {
  const m = Math.max(0, Number(money) || 0);
  return Math.max(INVEST_SPEND_MIN, Math.floor(m * INVEST_SPEND_PCT));
}

function canAffordInvest(money, buyPrice) {
  const m = Math.max(0, Number(money) || 0);
  const p = Math.max(0, Math.floor(Number(buyPrice) || 0));
  return m >= p && p <= spendLimit(m);
}

function buildOffers(RARITIES, ITEMS_BY_RARITY, ITEM_BASE, now) {
  const hour = investHour(now);
  const pool = [];
  for (let i = 0; i < RARITIES.length; i++) {
    const r = RARITIES[i];
    if (!r || r.weight <= 0) continue;
    const items = ITEMS_BY_RARITY[r.key] || [];
    for (const name of items) {
      const baseValue = Math.max(1, Math.floor(Number(ITEM_BASE[name]) || 0));
      pool.push({ name: name, rarity: r.key, rarityColor: r.color, rarityIndex: i, baseValue: baseValue });
    }
  }
  if (!pool.length) return [];
  const picked = [];
  const used = new Set();
  let cursor = hash32('offers|' + hour) % pool.length;
  for (let tries = 0; picked.length < INVEST_OFFERS && tries < pool.length * 2; tries++) {
    const it = pool[cursor % pool.length];
    cursor++;
    const key = it.rarity + '|' + it.name;
    if (used.has(key)) continue;
    if (picked.some(function (p) { return p.rarityIndex === it.rarityIndex; }) && tries < pool.length) continue;
    used.add(key);
    const buyMult = 0.9 + rand01('buy|' + hour + '|' + key) * 0.3;
    const buyPrice = Math.max(1, Math.floor(it.baseValue * buyMult));
    picked.push({
      id: 'inv_' + hour + '_' + it.rarityIndex + '_' + hash32(key).toString(36),
      name: it.name,
      rarity: it.rarity,
      rarityColor: it.rarityColor,
      rarityIndex: it.rarityIndex,
      baseValue: it.baseValue,
      buyPrice: buyPrice
    });
  }
  cursor = hash32('offers2|' + hour) % pool.length;
  for (let tries = 0; picked.length < INVEST_OFFERS && tries < pool.length * 2; tries++) {
    const it = pool[cursor % pool.length];
    cursor++;
    const key = it.rarity + '|' + it.name;
    if (used.has(key)) continue;
    used.add(key);
    const buyMult = 0.9 + rand01('buy|' + hour + '|' + key) * 0.3;
    const buyPrice = Math.max(1, Math.floor(it.baseValue * buyMult));
    picked.push({
      id: 'inv_' + hour + '_' + it.rarityIndex + '_' + hash32(key).toString(36),
      name: it.name,
      rarity: it.rarity,
      rarityColor: it.rarityColor,
      rarityIndex: it.rarityIndex,
      baseValue: it.baseValue,
      buyPrice: buyPrice
    });
  }
  return picked.slice(0, INVEST_OFFERS);
}

module.exports = {
  INVEST_RESET_MS: INVEST_RESET_MS,
  INVEST_OFFERS: INVEST_OFFERS,
  INVEST_FLOOR: INVEST_FLOOR,
  INVEST_CAP: INVEST_CAP,
  INVEST_EV: INVEST_EV,
  INVEST_SPEND_MIN: INVEST_SPEND_MIN,
  INVEST_SPEND_PCT: INVEST_SPEND_PCT,
  investHour: investHour,
  nextInvestReset: nextInvestReset,
  quoteMultiplier: quoteMultiplier,
  quotePrice: quotePrice,
  spendLimit: spendLimit,
  canAffordInvest: canAffordInvest,
  buildOffers: buildOffers
};

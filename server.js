'use strict';

/*
 * Vaultoria server
 * ---------------------------------------------------------------
 * - Serves the static game (index.html) from this folder.
 * - REST API for accounts, servers, bazaar, friends and saving progress.
 * - WebSocket presence so up to 8 players share a server world in real time.
 * - Uses a Neon Postgres database via DATABASE_URL.
 *
 * Deploy target: Render Web Service (Node). Configure DATABASE_URL and
 * JWT_SECRET as environment variables. See render.yaml.
 */

require('dotenv').config();

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const http = require('http');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
const { WebSocketServer } = require('ws');
const Stripe = require('stripe');
const luck = require('./luck');
const genTime = require('./genTime');
const warzone = require('./warzone');
const battlepass = require('./battlepass');
const moveGuard = require('./move-guard');
const investment = require('./investment');

const PORT = process.env.PORT || 3000;
// Never fall back to a hard-coded secret: a predictable key lets anyone forge
// a token (including the admin one). If the env var is missing we mint a random
// per-process secret instead, which only means sessions don't survive restarts.
const JWT_SECRET = process.env.JWT_SECRET || (() => {
  console.warn('[security] JWT_SECRET is not set — using a random secret for this run. ' +
    'Sessions will be invalidated on restart; set JWT_SECRET in production.');
  return crypto.randomBytes(48).toString('hex');
})();
const DATABASE_URL = process.env.DATABASE_URL || '';
const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || '';
const stripe = STRIPE_SECRET_KEY ? Stripe(STRIPE_SECRET_KEY) : null;
const SERVER_CAPACITY = 8;

/* ---------------------------------------------------------------
 * Server-authoritative economy
 * The client only ever sends intents; all money, item rolls, sells,
 * upgrades and achievement rewards are computed and stored here.
 * ------------------------------------------------------------- */
const RARITIES = [
  { key: 'common',     name: 'Common',     color: '#9aa0b4', weight: 45000 },
  { key: 'uncommon',   name: 'Uncommon',   color: '#5cd66b', weight: 28000 },
  { key: 'rare',       name: 'Rare',       color: '#4fa8ff', weight: 35000 },
  { key: 'epic',       name: 'Epic',       color: '#b15cff', weight: 15000 },
  { key: 'legendary',  name: 'Legendary',  color: '#ffb648', weight: 6000 },
  { key: 'mythic',     name: 'Mythic',     color: '#ff4d5e', weight: 3000 },
  { key: 'divine',     name: 'Divine',     color: '#fff3c0', weight: 1500 },
  { key: 'celestial',  name: 'Celestial',  color: '#5a7bff', weight: 800 },
  { key: 'eternal',    name: 'Eternal',    color: '#ff4fd8', weight: 400 },
  { key: 'omniversal', name: 'Omniversal', color: '#8affd8', weight: 200 },
  { key: 'rush',       name: 'Rush',       color: '#ff9f1c', weight: 0, eventKey: 'rush' },
  { key: 'christmas',  name: 'Christmas',  color: '#ff6b6b', weight: 0, eventKey: 'christmas' }
];
const ITEMS_BY_RARITY = {
  common: ["Iron Scrap","Cracked Stone","Copper Wire","Coal Chunk","Rusty Bolt","Glass Shard","Faded Circuit","Dust Crystal","Scrap Metal","Empty Power Cell"],
  uncommon: ["Refined Iron","Charged Battery","Polished Copper","Reinforced Gear","Emerald Circuit","Stable Energy Core","Quartz Lens","Dense Alloy","Neon Shard","Compressed Coal"],
  rare: ["Plasma Crystal","Quantum Circuit","Titanium Plate","Void Glass","Flux Capacitor","Synthetic Diamond","Magnetic Core","Arc Battery","Echo Fragment","Reinforced Data Chip"],
  epic: ["Rift Crystal","Quantum Battery","Phantom Alloy","Chrono Gear","Dimensional Lens","Singularity Dust","Astral Circuit","Void Battery","Gravity Core","Phase Fragment"],
  legendary: ["Solar Core","Golden Singularity","Phoenix Circuit","Celestial Alloy","Eternal Battery","Starforge Crystal","Timekeeper Gear","Royal Voidstone","Aether Engine","Crown Fragment"],
  mythic: ["Bloodmoon Core","Oblivion Shard","Infernal Reactor","Reality Fracture","Dragonheart Battery","Chaos Engine","Worldbreaker Alloy","Crimson Singularity","Godforge Fragment","Eclipse Relic"],
  divine: ["Heavenstone","Genesis Core","Seraphic Engine","Miracle Fragment","Dawn Singularity","Divine Circuit","Worldroot Crystal","Sacred Chrono Gear","Creation Battery","Halo of Eternity"],
  celestial: ["Nebula Heart","Galaxy Engine","Starborn Relic","Cosmic Prism","Astral Crown","Blackstar Core","Universe Fragment","Event Horizon Lens","Multiverse Battery","Celestial Throne"],
  eternal: ["Infinity Heart","Eternal Singularity","Timebreak Relic","Unending Engine","Immortal Prism","Endlessness Core","Absolute Chrono Gear","Evernight Crystal","Eternal Crown","Last Light of Time"],
  omniversal: ["Omniversal Seed","Reality's Last Spark","Infinite Paradox","The First Singularity","Multiverse Heart","Absolute Infinity","The Unwritten World","Omniscient Core","The Final Constant","The Omniversal"],
  rush: ["Rushlight Capacitor","Velocity Core","Blitz Circuit","Hyperdrive Prism","Tempest Rush Engine"],
  christmas: ["Candy Cane Shard","Frosted Circuit","Jingle Bell Alloy","Gingerbread Core","Snowglobe Prism","Tinsel Power Cell","Reindeer Flux Drive","North Star Fragment","Santa's Sigil","Christmas Miracle","Yuletide Crown","Frostfire Star"]
};
// Per-item base value in currency. Sell value = base * mutation multiplier.
const ITEM_BASE = {
  "Iron Scrap": 5, "Cracked Stone": 3, "Copper Wire": 8, "Coal Chunk": 6, "Rusty Bolt": 4, "Glass Shard": 7, "Faded Circuit": 12, "Dust Crystal": 10, "Scrap Metal": 9, "Empty Power Cell": 15,
  "Refined Iron": 25, "Charged Battery": 35, "Polished Copper": 30, "Reinforced Gear": 45, "Emerald Circuit": 60, "Stable Energy Core": 75, "Quartz Lens": 55, "Dense Alloy": 80, "Neon Shard": 90, "Compressed Coal": 40,
  "Plasma Crystal": 180, "Quantum Circuit": 240, "Titanium Plate": 200, "Void Glass": 300, "Flux Capacitor": 350, "Synthetic Diamond": 275, "Magnetic Core": 400, "Arc Battery": 450, "Echo Fragment": 500, "Reinforced Data Chip": 325,
  "Rift Crystal": 1000, "Quantum Battery": 1250, "Phantom Alloy": 1500, "Chrono Gear": 1800, "Dimensional Lens": 2000, "Singularity Dust": 2500, "Astral Circuit": 2200, "Void Battery": 3000, "Gravity Core": 3500, "Phase Fragment": 4000,
  "Solar Core": 8000, "Golden Singularity": 10000, "Phoenix Circuit": 12000, "Celestial Alloy": 15000, "Eternal Battery": 18000, "Starforge Crystal": 22000, "Timekeeper Gear": 25000, "Royal Voidstone": 30000, "Aether Engine": 35000, "Crown Fragment": 40000,
  "Bloodmoon Core": 75000, "Oblivion Shard": 90000, "Infernal Reactor": 110000, "Reality Fracture": 135000, "Dragonheart Battery": 160000, "Chaos Engine": 200000, "Worldbreaker Alloy": 250000, "Crimson Singularity": 300000, "Godforge Fragment": 400000, "Eclipse Relic": 500000,
  "Heavenstone": 1000000, "Genesis Core": 1250000, "Seraphic Engine": 1500000, "Miracle Fragment": 1800000, "Dawn Singularity": 2200000, "Divine Circuit": 2700000, "Worldroot Crystal": 3200000, "Sacred Chrono Gear": 4000000, "Creation Battery": 5000000, "Halo of Eternity": 7500000,
  "Nebula Heart": 10000000, "Galaxy Engine": 12500000, "Starborn Relic": 15000000, "Cosmic Prism": 20000000, "Astral Crown": 25000000, "Blackstar Core": 35000000, "Universe Fragment": 50000000, "Event Horizon Lens": 65000000, "Multiverse Battery": 85000000, "Celestial Throne": 100000000,
  "Infinity Heart": 150000000, "Eternal Singularity": 200000000, "Timebreak Relic": 250000000, "Unending Engine": 300000000, "Immortal Prism": 400000000, "Endlessness Core": 500000000, "Absolute Chrono Gear": 650000000, "Evernight Crystal": 800000000, "Eternal Crown": 1000000000, "Last Light of Time": 1500000000,
  "Omniversal Seed": 2000000000, "Reality's Last Spark": 3000000000, "Infinite Paradox": 5000000000, "The First Singularity": 7500000000, "Multiverse Heart": 10000000000, "Absolute Infinity": 15000000000, "The Unwritten World": 20000000000, "Omniscient Core": 30000000000, "The Final Constant": 50000000000, "The Omniversal": 100000000000,
  "Rushlight Capacitor": 50, "Velocity Core": 250, "Blitz Circuit": 1500, "Hyperdrive Prism": 12000, "Tempest Rush Engine": 150000,
  "Candy Cane Shard": 25, "Frosted Circuit": 60, "Jingle Bell Alloy": 150, "Gingerbread Core": 400, "Snowglobe Prism": 1000, "Tinsel Power Cell": 3000, "Reindeer Flux Drive": 10000, "North Star Fragment": 50000, "Santa's Sigil": 250000, "Christmas Miracle": 1000000, "Yuletide Crown": 240000000, "Frostfire Star": 40000000
};
const ITEM_RARITY = {};
RARITIES.forEach((r, i) => (ITEMS_BY_RARITY[r.key] || []).forEach(it => { ITEM_RARITY[it] = i; }));
// All luck/rarity math lives in luck.js (single source of truth).
const SELL_MULT = 1.25;
const MAX_LEVEL = luck.MAX_LEVEL;
const GEN_GRACE = 250;
const EVENTS = [
  { key: 'rush', rarityKey: 'rush', startMonth: 11, startDay: 20, endMonth: 11, endDay: 30, dropChance: 0.06, rushMutation: true },
  { key: 'christmas', rarityKey: 'christmas', startMonth: 12, startDay: 1, endMonth: 12, endDay: 25, dropChance: 0.08, rushMutation: false }
];
EVENTS.forEach(ev => { ev.rarityIndex = RARITIES.findIndex(r => r.key === ev.rarityKey); });
const LAST_NORMAL_RARITY_INDEX = RARITIES.findIndex(r => r.key === 'omniversal');
function eventWindowActive(ev, date = new Date()) {
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  return (m > ev.startMonth || (m === ev.startMonth && d >= ev.startDay)) &&
    (m < ev.endMonth || (m === ev.endMonth && d <= ev.endDay));
}
function activeEvent(date = new Date()) {
  return EVENTS.find(ev => eventWindowActive(ev, date)) || null;
}

function genCost(level) {
  const n = Number(level) + 1;
  // Must match genCost() in index.html exactly so keepers pay the price the
  // UI shows. Early levels are discounted; level 8+ uses the full curve.
  const baseCost = Number(level) < 8 ? 300 : 15000;
  return Math.floor(n * n * baseCost);
}
/* ---------------------------------------------------------------
 * Item mutations
 * A generated item can roll a mutation. Mutated items live in the
 * inventory under a composite key "<mutationId><SEP><itemName>" and
 * sell for `mult` times the base value.
 * ------------------------------------------------------------- */
const MUT_SEP = '\u241F';
const MUTATION_CHANCE = 0.08;
const RUSH_MUTATION_CHANCE = 0.05;
const MUTATIONS = [
  { id: 'gold',     name: 'Gold',     mult: 2, weight: 60 },
  { id: 'diamond',  name: 'Diamond',  mult: 3, weight: 30 },
  { id: 'rush',     name: 'Rush',     mult: 5, weight: 0 }
];
const MUT_BY_ID = {};
MUTATIONS.forEach(m => { MUT_BY_ID[m.id] = m; });
const ROLLABLE_MUTATIONS = MUTATIONS.filter(m => m.id !== 'rush');

function splitKey(key) {
  const s = String(key);
  const i = s.indexOf(MUT_SEP);
  if (i === -1) return { item: s, mut: null };
  // Composite keys are "<mutationId><MUT_SEP><itemName>".
  return { item: s.slice(i + 1), mut: s.slice(0, i) };
}
function baseName(key) { return splitKey(key).item; }
function mutationOf(key) { return MUT_BY_ID[splitKey(key).mut] || null; }
function makeKey(item, mut) { return mut ? (mut.id + MUT_SEP + item) : item; }
function itemValueFor(key) {
  const { item, mut } = splitKey(key);
  if (ITEM_RARITY[item] == null) return 0;
  const m = MUT_BY_ID[mut];
  return Math.round((ITEM_BASE[item] || 0) * (m ? m.mult : 1) * SELL_MULT);
}
function rollMutation(allowRush) {
  if (allowRush && Math.random() < RUSH_MUTATION_CHANCE) return MUT_BY_ID.rush;
  if (Math.random() >= MUTATION_CHANCE) return null;
  const pool = ROLLABLE_MUTATIONS;
  let roll = Math.random() * pool.reduce((a, b) => a + b.weight, 0);
  for (const m of pool) { roll -= m.weight; if (roll <= 0) return m; }
  return pool[0];
}

/* ---------------------------------------------------------------
 * Global world boss
 * Every generated item also damages the boss and adds its value to
 * the shared pool. When it dies, the pool (x BOSS_BONUS) is split
 * among contributors in proportion to damage dealt.
 * ------------------------------------------------------------- */
const BOSS_BONUS = 1.2;
const BOSS_BASE_HP = 5000;
const BOSS_HP_GROWTH = 1.6;
const BOSS_NAMES = [
  'The Trash Colossus', 'Lord of Leftovers', 'The Moldbringer',
  'Duke of Detritus', 'The Sock Devourer', 'Baron of Broken Things'
];

/* ---------------------------------------------------------------
 * Rebirths, vault capacity and the free timed shield.
 * Rebirth resets money/items/level to 1 but keeps stats, achievements,
 * rebirth count and shield. Each rebirth grows vault capacity (+1000) and
 * shield runtime (+1 min).
 * ------------------------------------------------------------- */
const REBIRTHS = [
  { name: 'Awakening',  rarity: 2, count: 1, cost: 25000 },
  { name: 'Ascension',  rarity: 3, count: 2, cost: 250000 },
  { name: 'Transcend', rarity: 4, count: 3, cost: 2500000 },
  { name: 'Apotheosis', rarity: 5, count: 4, cost: 25000000 },
  { name: 'Godhood',    rarity: 6, count: 5, cost: 250000000 }
];

const OFFLINE_REWARDS = [
  { level: 1,  name: 'Basic Generator',   cost: 10000000,      rate: 1000,    minRebirth: 1 },
  { level: 2,  name: 'Efficient Engine',  cost: 50000000,      rate: 5000,    minRebirth: 1 },
  { level: 3,  name: 'Auto-Miner',        cost: 250000000,     rate: 25000,   minRebirth: 2 },
  { level: 4,  name: 'Quantum Harvester', cost: 1000000000,    rate: 100000,  minRebirth: 2 },
  { level: 5,  name: 'Void Collector',    cost: 5000000000,    rate: 500000,  minRebirth: 3 },
  { level: 6,  name: 'Singularity Siphon', cost: 25000000000,   rate: 1000000, minRebirth: 3 },
  { level: 7,  name: 'Omniverse Pump',    cost: 100000000000,  rate: 2000000, minRebirth: 4 },
  { level: 8,  name: 'Eternal Flow',      cost: 500000000000,  rate: 3000000, minRebirth: 4 },
  { level: 9,  name: 'Infinity Stream',   cost: 2500000000000, rate: 4000000, minRebirth: 5 },
  { level: 10, name: 'Ultimate Generator', cost: 10000000000000, rate: 5000000, minRebirth: 5 }
];
const OFFLINE_MAX_HOURS = 24;
const VAULT_BASE_CAP = 1000;
const VAULT_CAP_PER_REBIRTH = 1000;
const SHIELD_BASE_SECONDS = 300;
const SHIELD_PER_REBIRTH = 60;
// New-player fairness: brand-new (and freshly reset) accounts get a small
// cash cushion and no shield. Keepers at or below NEWBIE_LEVEL cannot be
// breached by anyone (rich/high-level keepers included).
const STARTER_MONEY = 500;
const NEWBIE_LEVEL = 8;
function vaultCap(rebirths) { return VAULT_BASE_CAP + Number(rebirths || 0) * VAULT_CAP_PER_REBIRTH; }
function vaultUsed(counts) {
  let n = 0;
  for (const k in (counts || {})) n += Number(counts[k]) || 0;
  return n;
}
function shieldDuration(rebirths) { return SHIELD_BASE_SECONDS + Number(rebirths || 0) * SHIELD_PER_REBIRTH; }

/* ---------------------------------------------------------------
 * Market & Breach.
 * The Market sells shortcuts for cash. A Breach raids another
 * player's vault in your world: steal from one random stack plus
 * 1%-5% of their money based on the wealth gap. Shielded targets
 * cannot be breached at all and a failed attempt is NOT consumed.
 * ------------------------------------------------------------- */
const BREACH_PRICE_PER_LEVEL = 2500;
const BREACH_COOLDOWN_MS = 60000;
const lastBreach = new Map(); // userId -> timestamp of last successful breach
const BAZAAR_SELL_COOLDOWN_MS = 2000; // 2 second cooldown between bazaar listings
const lastBazaarSell = new Map(); // userId -> timestamp of last bazaar sell
function breachPrice(level) { return Math.max(1000, BREACH_PRICE_PER_LEVEL * Math.max(1, Number(level) || 1)); }
// Which world a user currently belongs to (in-memory) and their socket if online.
function worldOfUser(userId) {
  for (const w of worlds.values()) if (w.members.has(userId)) return w;
  return null;
}
function socketOfUser(userId) {
  // Check global sockets first (tracks all connections regardless of world)
  const ws = socketOfUserGlobal(userId);
  if (ws && ws.readyState === 1) return ws;
  // Fallback to world-based check
  for (const w of worlds.values()) {
    const room = presence.get(w.id);
    const e = room && room.get(userId);
    if (e && e.ws && e.ws.readyState === 1) return e.ws;
  }
  return null;
}

const WARZONE_RULES = {
  arenaW: warzone.ARENA_W,
  arenaH: warzone.ARENA_H,
  fighterW: warzone.FIGHTER_W,
  fighterH: warzone.FIGHTER_H,
  maxHp: warzone.MAX_HP,
  damage: warzone.ATTACK_DAMAGE,
  attackCooldownMs: warzone.ATTACK_COOLDOWN_MS,
  moveSpeed: warzone.MOVE_SPEED,
  fightTimeoutMs: warzone.FIGHT_TIMEOUT_MS,
  reconnectGraceMs: warzone.RECONNECT_GRACE_MS,
  lobbyTimeoutMs: warzone.LOBBY_TIMEOUT_MS,
  minMoneyWager: warzone.MIN_MONEY_WAGER,
  maxMoneyWager: warzone.MAX_MONEY_WAGER,
  maxItemQty: warzone.MAX_ITEM_QTY
};

/* ---------------------------------------------------------------
 * Login rewards + daily quests (calendar day boundaries, UTC)
 * ------------------------------------------------------------- */
const LOGIN_REWARDS = [100, 250, 500, 1000, 2000, 4000, 10000];
function todayStr() { return new Date().toISOString().slice(0, 10); }
function yesterdayStr() { return new Date(Date.now() - 86400000).toISOString().slice(0, 10); }
function defaultDaily() { return { date: todayStr(), prog: { gen: 0, sell: 0, earn: 0, boss: 0 }, claimed: [] }; }
function dailyOf(row) {
  let d = row && row.daily;
  if (!d || typeof d !== 'object' || Array.isArray(d) || d.date !== todayStr()) d = defaultDaily();
  if (!d.prog || typeof d.prog !== 'object') d.prog = { gen: 0, sell: 0, earn: 0, boss: 0 };
  if (!Array.isArray(d.claimed)) d.claimed = [];
  return d;
}
function dailyQuests(level) {
  const L = Math.max(1, Number(level) || 1);
  return [
    { id: 'gen',  name: 'Generate Items', desc: 'Feed the generator',   target: 25 + L * 5,       reward: 500 + L * 100 },
    { id: 'sell', name: 'Sell Items',     desc: 'Cash in your hoard',   target: 20 + L * 4,       reward: 750 + L * 150 },
    { id: 'earn', name: 'Earn Money',     desc: 'Rack up earnings',     target: 1000 * (1 + L),   reward: 1500 + L * 250 },
    { id: 'boss', name: 'Feed the Boss',  desc: 'Damage the world boss', target: 15 + L * 3,      reward: 1000 + L * 200 }
  ];
}

const ACH = [
  { id: 'first',  reward: 50,       check: v => (v.ig || 0) >= 1 },
  { id: 'c100',   reward: 250,      check: v => (v.ig || 0) >= 100 },
  { id: 'c500',   reward: 2000,     check: v => (v.ig || 0) >= 500 },
  { id: 's10k',   reward: 1000,     check: v => (v.earned || 0) >= 1e4 },
  { id: 's1m',    reward: 10000,    check: v => (v.earned || 0) >= 1e6 },
  { id: 's10m',   reward: 1000000,  check: v => (v.earned || 0) >= 1e7 },
  { id: 'l10',    reward: 2000,     check: v => (v.level || 1) >= 10 },
  { id: 'l25',    reward: 10000,    check: v => (v.level || 1) >= 25 },
  { id: 'l100',   reward: 10000000, check: v => (v.level || 1) >= 100 },
  { id: 'r1',     reward: 1000,     check: v => (v.best == null ? -1 : v.best) >= 2 },
  { id: 'e1',     reward: 5000,     check: v => (v.best == null ? -1 : v.best) >= 3 },
  { id: 'l1',     reward: 50000,    check: v => (v.best == null ? -1 : v.best) >= 4 },
  { id: 'm1',     reward: 1000000,  check: v => (v.best == null ? -1 : v.best) >= 5 },
  { id: 'd1',     reward: 5000000,   check: v => (v.best == null ? -1 : v.best) >= 6 },
  { id: 'ce1',    reward: 25000000,  check: v => (v.best == null ? -1 : v.best) >= 7 },
  { id: 'et1',    reward: 100000000, check: v => (v.best == null ? -1 : v.best) >= 8 },
  { id: 'om1',    reward: 500000000, check: v => (v.best == null ? -1 : v.best) >= 9 },
  { id: 'col10',  reward: 1000,     check: v => (v.seen || []).length >= 10 },
  { id: 'col50',  reward: 50000,    check: v => (v.seen || []).length >= 50 },
  { id: 'trader', reward: 2500,     check: v => (v.trades || 0) >= 1 }
];

function defaultStats() { return { ig: 0, earned: 0, seen: [], best: -1, trades: 0 }; }
function statsOf(row) {
  const s = Object.assign(defaultStats(), row && row.stats ? row.stats : {});
  if (!Array.isArray(s.seen)) s.seen = [];
  return s;
}
// Awards every newly satisfied achievement (cascades), mutating stats/achievements.
function evaluateAch(stats, level, achievements) {
  const have = new Set(achievements);
  const earned = [];
  let reward = 0, changed = true;
  while (changed) {
    changed = false;
    const v = Object.assign({}, stats, { level });
    for (const a of ACH) {
      if (have.has(a.id)) continue;
      if (a.check(v)) {
        have.add(a.id); achievements.push(a.id);
        stats.earned = (stats.earned || 0) + a.reward; reward += a.reward;
        earned.push(a.id); changed = true;
      }
    }
  }
  return { earned, reward };
}

/* ---------------------------------------------------------------
 * In-memory worlds. World names persist, but memberships are only
 * live while a player is connected and must not survive a restart.
 * ------------------------------------------------------------- */
const worlds = new Map(); // id -> { id, name, members: Map<userId, slot> }
let nextWorldId = 1;
const lastGen = new Map(); // userId -> timestamp of last generate
const lastChat = new Map(); // userId -> timestamp of last chat message
const banCache = new Map();  // userId -> { until (epoch ms), at }
const muteCache = new Map(); // userId -> { until (epoch ms), at }
// Sentinel expiry used for "permanent" bans/mutes issued by admins.
const PERMANENT_UNTIL = new Date('9999-12-31T23:59:59Z').getTime();

// Rate limiting: endpoint -> (userId -> { count, resetAt })
const rateLimits = new Map();

function checkRateLimit(userId, endpoint, maxRequests, windowMs) {
  const key = endpoint + ':' + userId;
  const now = Date.now();
  let entry = rateLimits.get(key);

  if (!entry || now > entry.resetAt) {
    entry = { count: 0, resetAt: now + windowMs };
    rateLimits.set(key, entry);
  }

  entry.count++;
  return entry.count <= maxRequests;
}

function rateLimit(endpoint, maxRequests, windowMs) {
  return (req, res, next) => {
    if (!checkRateLimit(req.user.id, endpoint, maxRequests, windowMs)) {
      return res.status(429).json({ error: 'Too many requests. Please slow down.' });
    }
    next();
  };
}

const BAD_WORDS = ['fuck', 'shit', 'bitch', 'cunt', 'dick', 'pussy', 'whore', 'slut', 'bastard',
  'asshole', 'nigger', 'nigga', 'fag', 'faggot', 'retard', 'kill yourself', 'nazi', 'kkk'];
function filterBad(text) {
  if (!text) return text;
  let out = String(text);
  for (const w of BAD_WORDS) {
    const re = new RegExp('(?<![a-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z])', 'gi');
    out = out.replace(re, m => '*'.repeat(m.length));
  }
  return out;
}

// Usernames are public, so screen them too (including separator/leetspeak tricks).
function usernameHasBadWord(name) {
  const lower = String(name || '').toLowerCase();
  const squeezed = lower.replace(/[^a-z]/g, '');
  for (const w of BAD_WORDS) {
    const clean = w.replace(/[^a-z]/g, '');
    if (!clean) continue;
    const re = new RegExp('(^|[^a-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z]|$)', 'i');
    if (re.test(lower)) return true;
    if (clean.length >= 4 && squeezed.includes(clean)) return true;
  }
  return false;
}

// Lightweight (25s TTL) memoised lookup so auth/chat can check ban/mute
// status without a database query on every request.
async function cachedUntil(cache, userId, col) {
  const hit = cache.get(userId);
  if (hit && Date.now() - hit.at < 25000) return hit.until;
  let until = 0;
  try {
    const { rows } = await pool.query(
      'SELECT ' + (col === 'muted_until' ? 'muted_until' : 'banned_until') + ' AS t FROM users WHERE id = $1',
      [userId]
    );
    if (rows[0] && rows[0].t) until = new Date(rows[0].t).getTime();
  } catch (e) {}
  cache.set(userId, { until, at: Date.now() });
  return until;
}

function createWorld(name) {
  const id = nextWorldId++;
  const w = { id, name: (String(name || '').trim().slice(0, 40) || ('World ' + id)), members: new Map() };
  worlds.set(id, w);
  persistWorld(w);
  return w;
}

async function persistWorld(w) {
  if (!DATABASE_URL) return;
  try {
    await pool.query(
      'INSERT INTO worlds (id) VALUES ($1) ON CONFLICT (id) DO NOTHING',[w.id]
    );
  } catch (e) { console.error('[worlds save]', e.message); }
}

async function persistWorldMember(sid, userId, slot) {
  if (!DATABASE_URL) return;
  try {
    if (slot == null) {
      await pool.query('DELETE FROM world_members WHERE world_id = $1 AND user_id = $2', [sid, userId]);
    } else {
      await pool.query(
        'INSERT INTO world_members (world_id, user_id, slot) VALUES ($1, $2, $3) ' +
        'ON CONFLICT (world_id, user_id) DO UPDATE SET slot = EXCLUDED.slot',
        [sid, userId, slot]
      );
    }
  } catch (e) { console.error('[world_members save]', e.message); }
}

// Remove a user from their current world and clear their live avatar.
function removeFromWorld(uid) {
  for (const [sid, w] of worlds) {
    const room = presence.get(sid);
    if (room) room.delete(uid);
    if (w.members.delete(uid)) {
      persistWorldMember(sid, uid, null);
      broadcastMembers(sid).catch(() => {});
    }
  }
}
function worldPublic(w) {
  return { id: w.id, members: w.members.size, capacity: SERVER_CAPACITY };
}
function freeSlot(w) {
  const used = new Set(w.members.values());
  for (let i = 0; i < SERVER_CAPACITY; i++) if (!used.has(i)) return i;
  return -1;
}

// Log the DATABASE_URL (with password masked) for debugging
if (DATABASE_URL) {
  const masked = DATABASE_URL.replace(/:([^@]+)@/, ':****@');
  console.log('[vaultoria] DATABASE_URL:', masked);
} else {
  console.log('[vaultoria] DATABASE_URL is not set');
}

const pool = new Pool({
  connectionString: DATABASE_URL || undefined,
  ssl: DATABASE_URL && !/localhost|127\.0\.0\.1/.test(DATABASE_URL)
    ? { rejectUnauthorized: false }
    : false
});
pool.on('error', err => console.error('[vaultoria] idle pg error:', err.message));

// Never let a single failed request take the whole game offline. Without this
// an unhandled error in an async route crashes the process and Render answers
// with a 502 until it finishes restarting.
process.on('unhandledRejection', err => {
  console.error('[vaultoria] unhandled rejection:', (err && err.stack) || err);
});

const app = express();
app.use(express.json({ limit: '1mb' }));

/* ---------------------------------------------------------------
 * Database bootstrap
 * ------------------------------------------------------------- */
async function initDb() {
  if (!DATABASE_URL) {
    console.warn('[vaultoria] DATABASE_URL is not set. Add your Neon connection string to start the game.');
    if (!worlds.size) createWorld('The Grand Bazaar');
    return;
  }
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(sql);

  try { await purgeLegacyItems(); } catch (e) { console.error('[purge]', e.message); }
  try { await recoverWarzoneMatches(); } catch (e) { console.error('[warzone recovery]', e.message); }

  // Worlds are no longer loaded from database on startup.
  // They are only created when players click play/join.
  // Clear any old seat records from previous sessions.
  try {
    await pool.query('DELETE FROM world_members');
  } catch (e) { console.error('[world_members cleanup]', e.message); }

  console.log('[vaultoria] database ready');
}

// The item catalog was fully replaced; drop any items/listings that are no
// longer valid so inventories and the bazaar stay consistent. Idempotent.
async function purgeLegacyItems() {
  const valid = new Set(Object.keys(ITEM_BASE));
  const { rows } = await pool.query('SELECT user_id, counts FROM player_state');
  for (const row of rows) {
    const counts = row.counts || {};
    let changed = false;
    for (const key of Object.keys(counts)) {
      if (!valid.has(baseName(key))) { delete counts[key]; changed = true; }
    }
    if (changed) {
      await pool.query('UPDATE player_state SET counts = $2 WHERE user_id = $1', [row.user_id, JSON.stringify(counts)]);
    }
  }
  await pool.query('DELETE FROM bazaar_listings WHERE NOT (item_name = ANY($1::text[]))', [[...valid]]);
}

function dbReady(req, res, next) {
  if (!DATABASE_URL) return res.status(503).json({ error: 'Database not configured. Set DATABASE_URL on the server.' });
  next();
}

/* ---------------------------------------------------------------
 * Small helpers
 * ------------------------------------------------------------- */
function signToken(user) {
  return jwt.sign({ id: user.id, username: user.username, isAdmin: !!user.is_admin }, JWT_SECRET, { expiresIn: '30d' });
}

function auth(req, res, next) {
  const hdr = req.headers.authorization || '';
  let token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null;
  if (!token && req.query && req.query.token) token = String(req.query.token);
  if (!token) return res.status(401).json({ error: 'Not signed in' });
  let user;
  try {
    user = jwt.verify(token, JWT_SECRET);
  } catch (e) {
    return res.status(401).json({ error: 'Session expired, please sign in again' });
  }
  req.user = user;
  if (!DATABASE_URL) return next();
  cachedUntil(banCache, user.id, 'banned_until').then(until => {
    if (until > Date.now()) {
      const mins = Math.ceil((until - Date.now()) / 60000);
      return res.status(403).json({ error: 'You are banned. Try again in ' + mins + ' min.' });
    }
    next();
  }).catch(() => next());
}

function isAdmin(req, res, next) {
  // Only allow admin for the specific user 'knowkey'
  if (req.user && req.user.isAdmin && req.user.username === 'knowkey') return next();
  res.status(403).json({ error: 'Not authorized' });
}

const clampInt = (v, min, max, dflt) => {
  const n = Math.floor(Number(v));
  if (!Number.isFinite(n)) return dflt;
  return Math.max(min, Math.min(max, n));
};

const clampNum = (v, min, max, dflt) => {
  const n = Number(v);
  if (!Number.isFinite(n)) return dflt;
  return Math.max(min, Math.min(max, n));
};

async function stateFor(client, userId) {
  const q = c => c.query('SELECT * FROM player_state WHERE user_id = $1', [userId]);
  let { rows } = await q(client);
  if (!rows[0]) {
    await client.query('INSERT INTO player_state (user_id) VALUES ($1) ON CONFLICT DO NOTHING', [userId]);
    ({ rows } = await q(client));
  }
  return rows[0];
}

// Same as stateFor but takes a row lock so concurrent economy actions serialize.
async function stateForUpdate(client, userId) {
  let { rows } = await client.query('SELECT * FROM player_state WHERE user_id = $1 FOR UPDATE', [userId]);
  if (!rows[0]) {
    await client.query('INSERT INTO player_state (user_id) VALUES ($1) ON CONFLICT DO NOTHING', [userId]);
    ({ rows } = await client.query('SELECT * FROM player_state WHERE user_id = $1 FOR UPDATE', [userId]));
  }
  return rows[0];
}

function bpClaimedOf(row) {
  const base = { free: [], plus: [], premium: [] };
  const raw = row && row.bp_claimed;
  if (raw && typeof raw === 'object') {
    for (const track of battlepass.TRACKS) {
      if (Array.isArray(raw[track])) {
        base[track] = raw[track].map(Number).filter(t => Number.isFinite(t) && t > 0);
      }
    }
  }
  return base;
}

function bpCosmeticsOf(row) {
  const raw = row && row.bp_cosmetics;
  return Array.isArray(raw) ? raw.map(String) : [];
}

function publicState(row) {
  const counts = row.counts || {};
  const bpXp = Number(row.bp_xp || 0);
  return {
    money: Number(row.money || 0),
    level: Number(row.level || 1),
    luckBonus: luck.levelLuckBonus(row.level),
    genTime: genTime.genTimeMs(row.rebirths),
    counts,
    stats: row.stats || defaultStats(),
    achievements: row.achievements || [],
    tutorialDone: !!row.tutorial_done,
    px: Number(row.px || 0),
    py: Number(row.py || 0),
    rebirths: Number(row.rebirths || 0),
    capacity: vaultCap(row.rebirths),
    used: vaultUsed(counts),
    shieldUntil: row.shield_until ? new Date(row.shield_until).getTime() : 0,
    tradePrivacy: row.trade_privacy || 'everyone',
    breaches: Number(row.breaches || 0),
    customColor: row.custom_color || '47',
    customTrail: row.custom_trail || 'none',
    customGlow: row.custom_glow || 'none',
    bpSeason: Number(row.bp_season || battlepass.SEASON),
    bpXp,
    bpTier: battlepass.tierForXp(bpXp),
    bpPlus: !!row.bp_plus,
    bpPremium: !!row.bp_premium,
    bpClaimed: bpClaimedOf(row),
    bpCosmetics: bpCosmeticsOf(row),
    wzWins: Number(row.wz_wins || 0),
    wzLosses: Number(row.wz_losses || 0),
    wzMoneyWon: Number(row.wz_money_won || 0)
  };
}

// Shared helper: persist a mutated player_state row plus any newly earned achievements.
async function persistProgress(client, userId, st, counts, stats, achievements, money, daily) {
  const level = Number(st.level || 1);
  const res = evaluateAch(stats, level, achievements);
  money += res.reward;
  if (daily) {
    await client.query(
      `UPDATE player_state SET money = $2, counts = $3, stats = $4, achievements = $5, daily = $6, updated_at = NOW()
        WHERE user_id = $1`,
      [userId, money, JSON.stringify(counts), JSON.stringify(stats), JSON.stringify(achievements), JSON.stringify(daily)]
    );
  } else {
    await client.query(
      `UPDATE player_state SET money = $2, counts = $3, stats = $4, achievements = $5, updated_at = NOW()
        WHERE user_id = $1`,
      [userId, money, JSON.stringify(counts), JSON.stringify(stats), JSON.stringify(achievements)]
    );
  }
  return res.earned;
}

/* ---------------------------------------------------------------
 * Boss persistence helpers (must be called inside a transaction)
 * ------------------------------------------------------------- */
async function ensureBoss(client) {
  await client.query('SELECT pg_advisory_xact_lock(918273)');
  let { rows } = await client.query('SELECT * FROM bosses WHERE defeated_at IS NULL ORDER BY id DESC LIMIT 1');
  if (rows[0]) return rows[0];
  const c = await client.query('SELECT COUNT(*)::int AS n FROM bosses');
  const n = Number(c.rows[0] && c.rows[0].n) || 0;
  const hp = Math.floor(BOSS_BASE_HP * Math.pow(BOSS_HP_GROWTH, n));
  const base = BOSS_NAMES[n % BOSS_NAMES.length];
  const name = n >= BOSS_NAMES.length ? (base + ' ' + (Math.floor(n / BOSS_NAMES.length) + 1)) : base;
  const ins = await client.query(
    'INSERT INTO bosses (name, hp, max_hp) VALUES ($1, $2, $3) RETURNING *',
    [name, hp, hp]
  );
  return ins.rows[0];
}

// Deal `dmg` to the active boss, add `value` to the pool and record the
// contribution. If the boss dies, pay every contributor their share.
// Returns { summary, myPayout, defeated }.
async function contributeToBoss(client, userId, dmg, value) {
  const boss = await ensureBoss(client);
  const hp = Math.max(0, Number(boss.hp) - dmg);
  const poolValue = Number(boss.pool_value) + value;
  await client.query('UPDATE bosses SET hp = $2, pool_value = $3 WHERE id = $1', [boss.id, hp, poolValue]);
  await client.query(
    `INSERT INTO boss_contributions (boss_id, user_id, damage, value) VALUES ($1, $2, $3, $4)
       ON CONFLICT (boss_id, user_id)
       DO UPDATE SET damage = boss_contributions.damage + EXCLUDED.damage,
                     value  = boss_contributions.value  + EXCLUDED.value`,
    [boss.id, userId, dmg, value]
  );

  let myPayout = 0;
  let defeated = null;
  if (hp <= 0) {
    const { rows } = await client.query('SELECT user_id, damage, value FROM boss_contributions WHERE boss_id = $1', [boss.id]);
    const totalDamage = rows.reduce((a, r) => a + Number(r.damage), 0) || 1;
    const poolTotal = rows.reduce((a, r) => a + Number(r.value), 0);
    const others = [];
    for (const r of rows) {
      const amt = Math.floor((poolTotal * BOSS_BONUS) * (Number(r.damage) / totalDamage));
      if (amt <= 0) continue;
      if (Number(r.user_id) === Number(userId)) myPayout += amt;
      else others.push([r.user_id, amt]);
    }
    for (const [uid, amt] of others) {
      await client.query('UPDATE player_state SET money = money + $2, updated_at = NOW() WHERE user_id = $1', [uid, amt]);
    }
    await client.query('UPDATE bosses SET hp = 0, defeated_at = NOW() WHERE id = $1', [boss.id]);
    defeated = { id: boss.id, name: boss.name, pool: poolTotal, bonus: BOSS_BONUS };
  }

  return {
    summary: { id: boss.id, name: boss.name, hp, maxHp: Number(boss.max_hp), poolValue, bonus: BOSS_BONUS },
    myPayout,
    defeated
  };
}

/* ---------------------------------------------------------------
 * CrazyGames account integration
 * ------------------------------------------------------------- */
// Verifies a CrazyGames user token with their public auth endpoint.
// Returns { userId, username } on success, or null on any failure.
async function verifyCrazyGamesToken(token) {
  if (typeof fetch !== 'function') return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const resp = await fetch('https://sdk.crazygames.com/authenticate?token=' + encodeURIComponent(token), { signal: ctrl.signal });
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!data || !data.userId) return null;
    return { userId: String(data.userId), username: String(data.username || '') };
  } catch (e) {
    console.error('[crazygames verify]', e.message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// Turn a CrazyGames display name into a game-legal username (3-20 chars, A-Za-z0-9_).
function cgUsernameBase(name) {
  const s = String(name || '').replace(/[^A-Za-z0-9_]/g, '_').replace(/_+/g, '_').replace(/^_+|_+$/g, '').slice(0, 20);
  if (s.length < 3 || usernameHasBadWord(s)) return ('Keeper_' + Math.floor(1000 + Math.random() * 9000));
  return s;
}

// Find an unused username derived from `base`, appending a number if taken.
async function pickFreeUsername(base) {
  for (let i = 0; i < 50; i++) {
    const candidate = i === 0 ? base : (base.slice(0, 20 - String(i).length) + i);
    const taken = await pool.query('SELECT 1 FROM users WHERE lower(username) = lower($1)', [candidate]);
    if (!taken.rowCount) return candidate;
  }
  return ('Keeper_' + Math.floor(100000 + Math.random() * 900000));
}

/* ---------------------------------------------------------------
 * Auth routes
 * ------------------------------------------------------------- */
app.post('/api/register', dbReady, async (req, res) => {
  try {
    const username = String((req.body && req.body.username) || '').trim();
    const password = String((req.body && req.body.password) || '');
    if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) {
      return res.status(400).json({ error: 'Username must be 3-20 letters, numbers or underscores' });
    }
    if (usernameHasBadWord(username)) {
      return res.status(400).json({ error: 'Please choose a friendlier username' });
    }
    if (password.length < 4) {
      return res.status(400).json({ error: 'Password must be at least 4 characters' });
    }
    const taken = await pool.query('SELECT 1 FROM users WHERE lower(username) = lower($1)', [username]);
    if (taken.rowCount) return res.status(409).json({ error: 'That username is already taken' });

    const hash = await bcrypt.hash(password, 10);
    const isAdmin = (username.toLowerCase() === 'knowkey');
    const { rows } = await pool.query(
      'INSERT INTO users (username, password_hash, is_admin) VALUES ($1, $2, $3) RETURNING id, username, is_admin',
      [username, hash, isAdmin]
    );
    // New keepers start with a small cushion and no shield.
    await pool.query(
      'INSERT INTO player_state (user_id, money) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [rows[0].id, STARTER_MONEY]
    );
    res.json({ token: signToken(rows[0]), user: { id: rows[0].id, username: rows[0].username, isAdmin: !!rows[0].is_admin } });
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'That username is already taken' });
    console.error('[register]', e.message);
    res.status(500).json({ error: 'Could not create account' });
  }
});

app.post('/api/login', dbReady, async (req, res) => {
  try {
    const username = String((req.body && req.body.username) || '').trim();
    const password = String((req.body && req.body.password) || '');
    const { rows } = await pool.query('SELECT * FROM users WHERE lower(username) = lower($1)', [username]);
    if (!rows[0]) return res.status(401).json({ error: 'Wrong username or password' });
    const ok = await bcrypt.compare(password, rows[0].password_hash);
    if (!ok) return res.status(401).json({ error: 'Wrong username or password' });
    // Banned players cannot sign in.
    if (rows[0].banned_until && new Date(rows[0].banned_until).getTime() > Date.now()) {
      const mins = Math.ceil((new Date(rows[0].banned_until).getTime() - Date.now()) / 60000);
      return res.status(403).json({ error: 'You are banned. Try again in ' + mins + ' min.' });
    }
    // Override admin flag for knowkey
    if (rows[0].username.toLowerCase() === 'knowkey') {
      if (!rows[0].is_admin) {
        await pool.query('UPDATE users SET is_admin = TRUE WHERE id = $1', [rows[0].id]);
        rows[0].is_admin = true;
      }
    }
    res.json({ token: signToken(rows[0]), user: { id: rows[0].id, username: rows[0].username, isAdmin: !!rows[0].is_admin } });
  } catch (e) {
    console.error('[login]', e.message);
    res.status(500).json({ error: 'Could not sign in' });
  }
});

// Sign in (or auto-register) with a CrazyGames account. The game account is
// tied to the CrazyGames user id, so the same CG player always gets the same
// keeper. Required for CrazyGames account-integration approval.
app.post('/api/auth/crazygames', dbReady, async (req, res) => {
  try {
    const cgToken = String((req.body && req.body.token) || '').trim();
    if (!cgToken) return res.status(400).json({ error: 'Missing CrazyGames token' });
    const info = await verifyCrazyGamesToken(cgToken);
    if (!info) return res.status(401).json({ error: 'Could not verify your CrazyGames account' });

    const { rows } = await pool.query(
      'SELECT id, username, is_admin, banned_until FROM users WHERE crazygames_id = $1',
      [info.userId]
    );
    let user = rows[0];
    let created = false;

    if (!user) {
      const username = await pickFreeUsername(cgUsernameBase(info.username));
      const hash = await bcrypt.hash(crypto.randomBytes(24).toString('hex'), 10);
      const ins = await pool.query(
        'INSERT INTO users (username, password_hash, is_admin, crazygames_id) VALUES ($1, $2, FALSE, $3) RETURNING id, username, is_admin, banned_until',
        [username, hash, info.userId]
      );
      user = ins.rows[0];
      created = true;
      await pool.query(
        'INSERT INTO player_state (user_id, money) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [user.id, STARTER_MONEY]
      );
    }

    if (user.banned_until && new Date(user.banned_until).getTime() > Date.now()) {
      const mins = Math.ceil((new Date(user.banned_until).getTime() - Date.now()) / 60000);
      return res.status(403).json({ error: 'You are banned. Try again in ' + mins + ' min.' });
    }

    res.json({
      token: signToken(user),
      user: { id: user.id, username: user.username, isAdmin: !!user.is_admin },
      created
    });
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'Could not link CrazyGames account, please try again' });
    console.error('[crazygames auth]', e.message);
    res.status(500).json({ error: 'Could not sign in with CrazyGames' });
  }
});

app.get('/api/me', dbReady, auth, async (req, res) => {
  try {
    const st = await stateFor(pool, req.user.id);

    // Login reward: granted once per calendar day, streak-aware.
    let login = null;
    const today = todayStr();
    if (st.last_login !== today) {
      const streak = (st.last_login === yesterdayStr()) ? (Number(st.login_streak) || 0) + 1 : 1;
      const day = ((streak - 1) % LOGIN_REWARDS.length) + 1;
      const reward = LOGIN_REWARDS[day - 1];
      const money = Number(st.money || 0) + reward;
      await pool.query(
        'UPDATE player_state SET money = $2, last_login = $3, login_streak = $4, updated_at = NOW() WHERE user_id = $1',
        [req.user.id, money, today, streak]
      );
      st.money = money; st.last_login = today; st.login_streak = streak;
      login = { isNew: true, streak, day, reward };
    }

    const d = dailyOf(st);
    const pub = publicState(st);
    pub.ownedProducts = await ownedProducts(req.user.id);
    res.json({
      user: { id: req.user.id, username: req.user.username, isAdmin: !!req.user.isAdmin },
      state: pub,
      login,
      daily: { quests: dailyQuests(st.level), prog: d.prog, claimed: d.claimed }
    });
  } catch (e) {
    console.error('[me]', e.message);
    res.status(500).json({ error: 'Could not load profile' });
  }
});

app.post('/api/save', dbReady, auth, async (req, res) => {
  try {
    const b = req.body || {};
    // Only non-economic fields are client-controllable. Money, items, level,
    // stats and achievements are server-authoritative and never trusted here.
    await pool.query(
      `UPDATE player_state SET px = $2, py = $3, tutorial_done = $4, updated_at = NOW()
        WHERE user_id = $1`,
      [
        req.user.id,
        clampNum(b.px, 0, 100000, 0),
        clampNum(b.py, 0, 100000, 0),
        !!b.tutorialDone
      ]
    );
    res.json({ ok: true });
  } catch (e) {
    console.error('[save]', e.message);
    res.status(500).json({ error: 'Could not save' });
  }
});

/* ---------------------------------------------------------------
 * Economy actions (server-authoritative)
 * ------------------------------------------------------------- */
app.post('/api/generate', dbReady, auth, rateLimit('generate', 60, 60000), async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const now = Date.now();
    const last = lastGen.get(req.user.id) || 0;
    // Enforce minimum 1.5s cooldown regardless of rebirths to prevent autoclicking
    const minCooldown = 1500;
    const cooldown = genTime.genTimeMs(st.rebirths);
    const effectiveCooldown = Math.max(cooldown, minCooldown);
    if (now - last < effectiveCooldown - GEN_GRACE) {
      await client.query('ROLLBACK');
      return res.status(429).json({ error: 'Generator still cooling down' });
    }
    if (vaultUsed(st.counts) + 1 > vaultCap(st.rebirths)) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Vault full \u2014 sell items to make room' });
    }
    const level = Number(st.level || 1);
    const currentEvent = activeEvent();
    let ri;
    // Check for guaranteed rarity (admin feature)
    if (st.guarantee_rarity) {
      const guaranteedIndex = RARITIES.findIndex(r => r.key === st.guarantee_rarity);
      if (guaranteedIndex >= 0) {
        ri = guaranteedIndex;
        // Clear the guarantee after use
        await client.query('UPDATE player_state SET guarantee_rarity = NULL WHERE user_id = $1', [req.user.id]);
      } else {
        ri = currentEvent && Math.random() < currentEvent.dropChance
          ? currentEvent.rarityIndex
          : luck.pickRarityIndex(level);
      }
    } else {
      ri = currentEvent && Math.random() < currentEvent.dropChance
        ? currentEvent.rarityIndex
        : luck.pickRarityIndex(level);
    }
    const itemPool = ITEMS_BY_RARITY[RARITIES[ri].key];
    const item = itemPool[Math.floor(Math.random() * itemPool.length)];
    const mut = rollMutation(!!(currentEvent && currentEvent.rushMutation));
    const key = makeKey(item, mut);
    const value = itemValueFor(key);

    const counts = Object.assign({}, st.counts || {});
    counts[key] = Number(counts[key] || 0) + 1;
    const stats = statsOf(st);
    stats.ig = (stats.ig || 0) + 1;
    if (stats.seen.indexOf(item) === -1) stats.seen.push(item);
    if (stats.best == null) stats.best = -1;
    if (ri <= LAST_NORMAL_RARITY_INDEX && ri > stats.best) stats.best = ri;

    // Every generated item also hits the world boss and feeds its pool.
    const bossTier = Math.min(ri + 1, LAST_NORMAL_RARITY_INDEX + 1);
    const bossRes = await contributeToBoss(client, req.user.id, bossTier, value);

    const daily = dailyOf(st);
    daily.prog.gen = (daily.prog.gen || 0) + 1;
    daily.prog.boss = (daily.prog.boss || 0) + 1;

    let money = Number(st.money || 0) + bossRes.myPayout;
    const achievements = Array.isArray(st.achievements) ? st.achievements.slice() : [];
    const newAch = await persistProgress(client, req.user.id, st, counts, stats, achievements, money, daily);
    await client.query('COMMIT');
    lastGen.set(req.user.id, now);

    const fresh = await stateFor(pool, req.user.id);

    maybeBossBroadcast(bossRes.summary);
    if (bossRes.defeated) broadcastAll({ type: 'bossDefeated', boss: bossRes.defeated });

    // Omniversal pull - broadcast special animation
    if (RARITIES[ri].key === 'omniversal') {
      broadcastAll({
        type: 'omniversalPull',
        username: req.user.username,
        item: item,
        mutation: mut ? mut.id : null
      });
    }

    res.json({
      ok: true, item, rarity: RARITIES[ri].key, mutation: mut ? mut.id : null,
      state: publicState(fresh), newAch,
      daily: { prog: daily.prog, claimed: daily.claimed },
      boss: bossRes.summary, bossDefeated: bossRes.defeated
    });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[generate]', e.message);
    res.status(500).json({ error: 'Could not generate item' });
  } finally {
    client.release();
  }
});

app.post('/api/sell', dbReady, auth, rateLimit('sell', 30, 60000), async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const counts = Object.assign({}, st.counts || {});
    const body = req.body || {};
    let gain = 0;
    let sold = 0;

    if (body.all) {
      for (const key in counts) {
        // Check if it's a speculative item
        if (key.startsWith('SPEC|')) {
          const parts = key.split('|');
          const purchasePrice = Number(parts[1]);
          const rarityIndex = Number(parts[2]);
          const itemName = parts.slice(3).join('|');
          const c = Number(counts[key] || 0);
          const sellPrice = getCurrentSellPrice(purchasePrice, 0, rarityIndex, itemName);
          gain += sellPrice * c;
          sold += c;
          delete counts[key];
        } else {
          // Regular item
          const ri = ITEM_RARITY[baseName(key)];
          if (ri == null) continue;
          const c = Number(counts[key] || 0);
          gain += itemValueFor(key) * c;
          sold += c;
          delete counts[key];
        }
      }
    } else {
      const key = String(body.item || '');
      
      // Check if it's a speculative item
      if (key.startsWith('SPEC|')) {
        const parts = key.split('|');
        const purchasePrice = Number(parts[1]);
        const rarityIndex = Number(parts[2]);
        const itemName = parts.slice(3).join('|');
        const c = Number(counts[key] || 0);
        if (c <= 0) {
          await client.query('ROLLBACK');
          return res.status(400).json({ error: 'You do not have that item' });
        }
        const sellPrice = getCurrentSellPrice(purchasePrice, 0, rarityIndex, itemName);
        gain += sellPrice * c;
        sold += c;
        delete counts[key];
      } else {
        // Regular item
        const ri = ITEM_RARITY[baseName(key)];
        if (ri == null) {
          await client.query('ROLLBACK');
          return res.status(400).json({ error: 'Unknown item' });
        }
        const c = Number(counts[key] || 0);
        if (c <= 0) {
          await client.query('ROLLBACK');
          return res.status(400).json({ error: 'You do not have that item' });
        }
        gain += itemValueFor(key) * c;
        sold += c;
        delete counts[key];
      }
    }
    
    if (gain <= 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Nothing to sell' });
    }

    const stats = statsOf(st);
    stats.earned = (stats.earned || 0) + gain;
    const daily = dailyOf(st);
    daily.prog.sell = (daily.prog.sell || 0) + sold;
    daily.prog.earn = (daily.prog.earn || 0) + gain;
    const achievements = Array.isArray(st.achievements) ? st.achievements.slice() : [];
    const newAch = await persistProgress(client, req.user.id, st, counts, stats, achievements, Number(st.money || 0) + gain, daily);
    await client.query('COMMIT');

    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, gain, state: publicState(fresh), newAch, daily: { prog: daily.prog, claimed: daily.claimed } });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[sell]', e.message);
    res.status(500).json({ error: 'Could not sell items' });
  } finally {
    client.release();
  }
});

app.post('/api/upgrade', dbReady, auth, rateLimit('upgrade', 30, 10000), async (req, res) => {
  let client;
  try {
    client = await pool.connect();
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const level = Number(st.level || 1);
    if (level >= MAX_LEVEL) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Maximum level reached' });
    }
    const cost = genCost(level);
    const money = Number(st.money || 0);
    if (money < cost) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Not enough money' });
    }
    const counts = Object.assign({}, st.counts || {});
    const stats = statsOf(st);
    const achievements = Array.isArray(st.achievements) ? st.achievements.slice() : [];
    const newLevel = level + 1;
    const newMoney = money - cost;
    
    // Evaluate achievements with the new level
    const achResult = evaluateAch(stats, newLevel, achievements);
    const finalMoney = newMoney + achResult.reward;
    
    // Single update with level and money
    await client.query(
      `UPDATE player_state SET level = $2, money = $3, counts = $4, stats = $5, achievements = $6, updated_at = NOW()
        WHERE user_id = $1`,
      [req.user.id, newLevel, finalMoney, JSON.stringify(counts), JSON.stringify(stats), JSON.stringify(achievements)]
    );
    await client.query('COMMIT');

    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, level: newLevel, cost, state: publicState(fresh), newAch: achResult.earned });
  } catch (e) {
    if (client) await client.query('ROLLBACK').catch(() => {});
    console.error('[upgrade]', e.message);
    res.status(500).json({ error: 'Could not upgrade' });
  } finally {
    if (client) client.release();
  }
});

app.post('/api/rebirth', dbReady, auth, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const rb = Number(st.rebirths || 0);
    if (rb >= REBIRTHS.length) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Maximum rebirth reached' });
    }
    const tier = REBIRTHS[rb];
    const money = Number(st.money || 0);
    if (money < tier.cost) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'You need $' + tier.cost + ' for the ' + tier.name + ' rebirth' });
    }
    const counts = Object.assign({}, st.counts || {});
    // Sacrifice the cheapest items of the required rarity (lowest base value first).
    const keys = Object.keys(counts)
      .filter(k => ITEM_RARITY[baseName(k)] === tier.rarity && Number(counts[k]) > 0)
      .sort((a, b) => itemValueFor(a) - itemValueFor(b));
    let have = 0;
    for (const k of keys) have += Number(counts[k]);
    if (have < tier.count) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Need ' + tier.count + ' ' + RARITIES[tier.rarity].name + ' items to rebirth' });
    }
    let need = tier.count;
    for (const k of keys) {
      if (need <= 0) break;
      const take = Math.min(need, Number(counts[k]));
      counts[k] = Number(counts[k]) - take;
      if (counts[k] <= 0) delete counts[k];
      need -= take;
    }
    const stats = statsOf(st);
    const achievements = Array.isArray(st.achievements) ? st.achievements.slice() : [];
    const rbAch = evaluateAch(stats, 1, achievements);
    const newRb = rb + 1;
    await client.query(
      `UPDATE player_state SET rebirths = $2, money = $3, level = 1, counts = $4, stats = $5, achievements = $6, updated_at = NOW()
        WHERE user_id = $1`,
      [req.user.id, newRb, rbAch.reward, JSON.stringify(counts), JSON.stringify(stats), JSON.stringify(achievements)]
    );
    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, rebirths: newRb, state: publicState(fresh), newAch: rbAch.earned });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[rebirth]', e.message);
    res.status(500).json({ error: 'Could not rebirth' });
  } finally {
    client.release();
  }
});

/* ---------------------------------------------------------------
 * Offline Rewards
 * ------------------------------------------------------------- */
app.get('/api/offline', dbReady, auth, async (req, res) => {
  try {
    const st = await stateFor(pool, req.user.id);
    const rb = Number(st.rebirths || 0);
    const ol = Number(st.offline_level || 0);
    const available = OFFLINE_REWARDS.filter(r => r.minRebirth <= rb);
    const current = available.find(r => r.level === ol) || null;
    const next = available.find(r => r.level === ol + 1) || null;
    res.json({
      current,
      next,
      available,
      offlineLevel: ol,
      rebirths: rb
    });
  } catch (e) {
    console.error('[offline]', e.message);
    res.status(500).json({ error: 'Could not load offline rewards' });
  }
});

app.post('/api/offline/upgrade', dbReady, auth, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const rb = Number(st.rebirths || 0);
    const ol = Number(st.offline_level || 0);
    const next = OFFLINE_REWARDS.find(r => r.level === ol + 1 && r.minRebirth <= rb);
    if (!next) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'No upgrade available. Need more rebirths.' });
    }
    const money = Number(st.money || 0);
    if (money < next.cost) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'You need $' + fmtNumber(next.cost) + ' for this upgrade' });
    }
    await client.query(
      'UPDATE player_state SET offline_level = $2, money = money - $3, updated_at = NOW() WHERE user_id = $1',
      [req.user.id, next.level, next.cost]
    );
    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, level: next.level, state: publicState(fresh) });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[offline upgrade]', e.message);
    res.status(500).json({ error: 'Could not upgrade offline rewards' });
  } finally {
    client.release();
  }
});

app.post('/api/offline/claim', dbReady, auth, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const ol = Number(st.offline_level || 0);
    if (ol === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'No offline rewards unlocked' });
    }
    const reward = OFFLINE_REWARDS.find(r => r.level === ol);
    if (!reward) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Invalid offline level' });
    }
    const lastOffline = st.last_offline ? new Date(st.last_offline).getTime() : 0;
    const now = Date.now();
    const offlineSeconds = Math.max(0, Math.floor((now - lastOffline) / 1000));
    if (offlineSeconds < 60) {
      await client.query('ROLLBACK');
      return res.status(429).json({ error: 'Must be offline for at least 1 minute to claim' });
    }
    const offlineHours = Math.min(offlineSeconds / 3600, OFFLINE_MAX_HOURS);
    const earnings = Math.floor(reward.rate * offlineHours);
    if (earnings <= 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'No earnings yet' });
    }
    await client.query(
      'UPDATE player_state SET money = money + $2, last_offline = $3, updated_at = NOW() WHERE user_id = $1',
      [req.user.id, earnings, new Date(now)]
    );
    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, earnings, hours: offlineHours, state: publicState(fresh) });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[offline claim]', e.message);
    res.status(500).json({ error: 'Could not claim offline rewards' });
  } finally {
    client.release();
  }
});

function fmtNumber(n) {
  if (n >= 1e12) return (n / 1e12).toFixed(1) + 'T';
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return n.toString();
}

// Deterministic investment quote (no RNG / no refresh exploit). Used for SPEC| items.
function getCurrentSellPrice(purchasePrice, _ageMs, rarityIndex, itemName) {
  const base = Math.max(0, Math.floor(Number(purchasePrice) || 0));
  const ri = Math.max(0, Math.min(RARITIES.length - 1, Math.floor(Number(rarityIndex) || 0)));
  const name = String(itemName || '');
  return investment.quotePrice(base, ri, name, Date.now());
}

app.post('/api/shield', dbReady, auth, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const now = Date.now();
    // Check if shield is already active
    if (st.shield_until && new Date(st.shield_until).getTime() > now) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Shield is already active' });
    }
    const secs = shieldDuration(st.rebirths);
    const until = new Date(now + secs * 1000);
    await client.query('UPDATE player_state SET shield_until = $2, updated_at = NOW() WHERE user_id = $1', [req.user.id, until]);
    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    const w = worldOfUser(req.user.id);
    if (w) broadcastMembers(w.id).catch(() => {});
    res.json({ ok: true, seconds: secs, state: publicState(fresh) });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[shield]', e.message);
    res.status(500).json({ error: 'Could not activate shield' });
  } finally {
    client.release();
  }
});

function currentInvestOffers(now) {
  return investment.buildOffers(RARITIES, ITEMS_BY_RARITY, ITEM_BASE, now || Date.now());
}

app.get('/api/market', dbReady, auth, async (req, res) => {
  try {
    const st = await stateFor(pool, req.user.id);
    const now = Date.now();
    const nextOk = (lastBreach.get(req.user.id) || 0) + BREACH_COOLDOWN_MS;
    const cooldown = nextOk > now ? nextOk - now : 0;
    const offers = currentInvestOffers(now);

    res.json({
      items: [{
        id: 'breach',
        name: 'Breach',
        desc: 'Raid another player\u2019s vault in your world. Shielded targets are immune (breach is not spent). Steals part of one item stack + 1-5% of their money.',
        price: breachPrice(st.level),
        owned: Number(st.breaches || 0),
        cooldown
      }],
      investments: {
        offers: offers,
        nextReset: investment.nextInvestReset(now),
        floor: investment.INVEST_FLOOR,
        cap: investment.INVEST_CAP,
        ev: investment.INVEST_EV,
        spendPct: investment.INVEST_SPEND_PCT,
        spendMin: investment.INVEST_SPEND_MIN
      }
    });
  } catch (e) {
    console.error('[market]', e.message);
    res.status(500).json({ error: 'Could not load the Market' });
  }
});

app.post('/api/market/buy', dbReady, auth, rateLimit('market_buy', 10, 60000), async (req, res) => {
  const client = await pool.connect();
  try {
    const body = req.body || {};
    const item = String(body.item || '');
    if (item !== 'breach') return res.status(400).json({ error: 'Unknown shop item' });
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const price = breachPrice(st.level);
    if (Number(st.money || 0) < price) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Not enough money' });
    }
    await client.query('UPDATE player_state SET money = money - $2, breaches = breaches + 1, updated_at = NOW() WHERE user_id = $1', [req.user.id, price]);
    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, price, state: publicState(fresh) });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[market-buy]', e.message);
    res.status(500).json({ error: 'Could not complete purchase' });
  } finally {
    client.release();
  }
});

app.post('/api/market/invest/buy', dbReady, auth, rateLimit('market_invest', 20, 60000), async (req, res) => {
  const client = await pool.connect();
  try {
    const offerId = String((req.body || {}).offerId || '');
    const offers = currentInvestOffers(Date.now());
    const offer = offers.find(o => o.id === offerId);
    if (!offer) return res.status(400).json({ error: 'That investment is no longer available (market refreshed)' });

    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const money = Number(st.money || 0);
    const price = Math.max(1, Math.floor(Number(offer.buyPrice) || 0));
    const limit = investment.spendLimit(money);
    if (price > limit) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Spend limit for this deal is $' + fmtNumber(limit) + ' (protects your balance). Try a smaller deal or earn more.' });
    }
    if (money < price) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Not enough money' });
    }
    const counts = Object.assign({}, st.counts || {});
    if (vaultUsed(counts) + 1 > vaultCap(st.rebirths)) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Vault full \u2014 sell items to make room' });
    }
    const key = 'SPEC|' + price + '|' + offer.rarityIndex + '|' + offer.name;
    counts[key] = Number(counts[key] || 0) + 1;
    await client.query('UPDATE player_state SET money = money - $2, counts = $3, updated_at = NOW() WHERE user_id = $1', [req.user.id, price, JSON.stringify(counts)]);
    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, offerId: offer.id, price: price, state: publicState(fresh) });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[market-invest-buy]', e.message);
    res.status(500).json({ error: 'Could not buy investment' });
  } finally {
    client.release();
  }
});

app.post('/api/breach', dbReady, auth, async (req, res) => {
  const targetId = Math.floor(Number((req.body || {}).userId));
  if (!Number.isFinite(targetId) || targetId <= 0 || targetId === Number(req.user.id)) {
    return res.status(400).json({ error: 'Pick a valid target' });
  }
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const atk = await stateForUpdate(client, req.user.id);
    if (Number(atk.breaches || 0) <= 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'You have no Breach to use \u2014 buy one at the Market' });
    }
    const now = Date.now();
    const nextOk = (lastBreach.get(req.user.id) || 0) + BREACH_COOLDOWN_MS;
    if (now < nextOk) {
      await client.query('ROLLBACK');
      return res.status(429).json({ error: 'Breach on cooldown \u2014 wait ' + Math.ceil((nextOk - now) / 1000) + 's' });
    }
    const atkW = worldOfUser(req.user.id);
    const tgtW = worldOfUser(targetId);
    if (!atkW || !tgtW || atkW.id !== tgtW.id) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Target is not in your world' });
    }
    // Check if attacker is in a warzone duel
    const atkInWarzone = [...warzoneMatches.values()].some(m =>
      (m.state === 'lobby' || m.state === 'fighting') &&
      (m.a.userId === req.user.id || m.b.userId === req.user.id)
    );
    if (atkInWarzone) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'You are in a Warzone duel \u2014 cannot breach while dueling' });
    }
    if (!socketOfUserGlobal(targetId)) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Target is not online' });
    }
    // Check if target is in a warzone duel
    const inWarzone = [...warzoneMatches.values()].some(m =>
      (m.state === 'lobby' || m.state === 'fighting') &&
      (m.a.userId === targetId || m.b.userId === targetId)
    );
    if (inWarzone) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Target is in a Warzone duel \u2014 your Breach is not consumed' });
    }
    const vic = await stateForUpdate(client, targetId);
    if (vic.shield_until && new Date(vic.shield_until).getTime() > now) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Target is shielded \u2014 your Breach is not consumed' });
    }
    // New-player fairness: keepers at or below NEWBIE_LEVEL are protected
    // from everyone. There is no "too weak" rule \u2014 anyone may raid an
    // eligible target regardless of wealth or level.
    const vicLvl = Number(vic.level || 1);
    if (vicLvl <= NEWBIE_LEVEL) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'That keeper is a rookie (Level ' + NEWBIE_LEVEL + ' or below) \u2014 your Breach is not consumed' });
    }

    const vicCounts = Object.assign({}, vic.counts || {});
    const stackKeys = Object.keys(vicCounts).filter(k => Number(vicCounts[k]) > 0);
    const vicMoney = Number(vic.money || 0);
    if (!stackKeys.length && vicMoney <= 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Nothing to steal \u2014 your Breach is not consumed' });
    }

    let stolenItem = null;
    if (stackKeys.length) {
      const key = stackKeys[Math.floor(Math.random() * stackKeys.length)];
      const stack = Number(vicCounts[key]);
      const qty = 1 + Math.floor(Math.random() * Math.floor(stack / 2));
      vicCounts[key] = stack - qty;
      if (vicCounts[key] <= 0) delete vicCounts[key];
      stolenItem = { key, qty };
    }
    let stolenMoney = 0;
    if (vicMoney > 0) {
      const gap = Math.log10(vicMoney / Math.max(1, Number(atk.money || 1))) / 3;
      const pct = Math.min(0.05, Math.max(0.01, 0.01 + 0.04 * gap));
      stolenMoney = Math.floor(vicMoney * pct);
    }

    const atkCounts = Object.assign({}, atk.counts || {});
    if (stolenItem) {
      atkCounts[stolenItem.key] = Number(atkCounts[stolenItem.key] || 0) + stolenItem.qty;
    }
    await client.query(
      'UPDATE player_state SET counts = $2, money = money + $3, breaches = breaches - 1, updated_at = NOW() WHERE user_id = $1',
      [req.user.id, JSON.stringify(atkCounts), stolenMoney]
    );
    await client.query(
      'UPDATE player_state SET counts = $2, money = money - $3, updated_at = NOW() WHERE user_id = $1',
      [targetId, JSON.stringify(vicCounts), stolenMoney]
    );
    lastBreach.set(req.user.id, now);
    await client.query('COMMIT');

    const vicWs = socketOfUser(targetId);
    if (vicWs && vicWs.readyState === 1) {
      vicWs.send(JSON.stringify({
        type: 'breached',
        byName: req.user.username,
        item: stolenItem ? { name: baseName(stolenItem.key), mutation: mutationOf(stolenItem.key), qty: stolenItem.qty } : null,
        money: stolenMoney
      }));
    }

    const fresh = await stateFor(pool, req.user.id);
    res.json({
      ok: true,
      stolen: {
        item: stolenItem ? { name: baseName(stolenItem.key), mutation: mutationOf(stolenItem.key), qty: stolenItem.qty } : null,
        money: stolenMoney
      },
      state: publicState(fresh)
    });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[breach]', e.message);
    res.status(500).json({ error: 'Could not complete the breach' });
  } finally {
    client.release();
  }
});

/* ---------------------------------------------------------------
 * Trading (cross-world via the global websocket registry).
 * ------------------------------------------------------------- */
const TRADE_REQUEST_TTL = 60000;
const TRADE_TIMEOUT_MS = 120000;
const TRADE_MAX_ITEMS = 12;
const tradeRequests = new Map(); // id -> request
const tradeSessions = new Map();  // id -> session
let nextTradeReqId = 1;
let nextTradeSessionId = 1;

// Global online registry: scan every live socket (any world or lobby).
function socketOfUserGlobal(userId) {
  for (const c of wss.clients) {
    if (c.userId === userId && c.readyState === 1) return c;
  }
  return null;
}
function pushTo(userId, obj) {
  const c = socketOfUserGlobal(userId);
  if (c) { try { c.send(JSON.stringify(obj)); } catch (e) {} }
}
function tradeRole(s, userId) {
  if (s.a.userId === userId) return 'a';
  if (s.b.userId === userId) return 'b';
  return null;
}

app.get('/api/online', dbReady, (req, res) => {
  const seen = new Map();
  for (const c of wss.clients) {
    if (c.readyState !== 1 || !c.userId) continue;
    if (!seen.has(c.userId)) seen.set(c.userId, c.username || '?');
  }
  res.json({ online: [...seen.entries()].map(([id, username]) => ({ id, username })) });
});

app.post('/api/settings', dbReady, auth, async (req, res) => {
  const v = String((req.body || {}).tradePrivacy || '');
  if (!['everyone', 'friends', 'off'].includes(v)) return res.status(400).json({ error: 'Invalid setting' });
  try {
    await pool.query('UPDATE player_state SET trade_privacy = $2, updated_at = NOW() WHERE user_id = $1', [req.user.id, v]);
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, state: publicState(fresh) });
  } catch (e) {
    console.error('[settings]', e.message);
    res.status(500).json({ error: 'Could not save settings' });
  }
});

const CUSTOMIZATION = {
  colors: [
    { id: '47', name: 'Default', price: 0 },
    { id: '0', name: 'Red', price: 5000 },
    { id: '120', name: 'Green', price: 5000 },
    { id: '200', name: 'Blue', price: 5000 },
    { id: '280', name: 'Purple', price: 10000 },
    { id: '60', name: 'Gold', price: 25000 },
    { id: '180', name: 'Cyan', price: 50000 },
    { id: '300', name: 'Magenta', price: 100000 },
    { id: '160', name: 'Teal Aura', price: 0, battlepass: 'color:160' },
    { id: '330', name: 'Rose Aura', price: 0, battlepass: 'color:330' },
  ],
  trails: [
    { id: 'none', name: 'None', price: 0 },
    { id: 'sparkle', name: 'Sparkle', price: 25000 },
    { id: 'fire', name: 'Fire', price: 100000 },
    { id: 'rainbow', name: 'Rainbow', price: 500000 },
    { id: 'golden', name: 'Golden Sparkle', price: 0, store: 'golden-sparkle' },
    { id: 'aurora', name: 'Aurora Trail', price: 0, battlepass: 'trail:aurora' },
    { id: 'void', name: 'Void Trail', price: 0, battlepass: 'trail:void' },
    { id: 'cosmic', name: 'Cosmic Trail', price: 0, battlepass: 'trail:cosmic' },
  ],
  glows: [
    { id: 'none', name: 'None', price: 0 },
    { id: 'soft', name: 'Soft Glow', price: 50000 },
    { id: 'bright', name: 'Bright Glow', price: 250000 },
    { id: 'pulsing', name: 'Pulsing Glow', price: 1000000 },
  ]
};

app.post('/api/customize', dbReady, auth, rateLimit('customize', 5, 60000), async (req, res) => {
  const b = req.body || {};
  const type = String(b.type || '');
  const id = String(b.id || '');

  if (!['color', 'trail', 'glow'].includes(type)) {
    return res.status(400).json({ error: 'Invalid customization type' });
  }

  const options = type === 'color' ? CUSTOMIZATION.colors : type === 'trail' ? CUSTOMIZATION.trails : CUSTOMIZATION.glows;
  const option = options.find(o => o.id === id);

  if (!option) {
    return res.status(400).json({ error: 'Invalid option' });
  }

  try {
    const { rows } = await pool.query('SELECT money, custom_trail, bp_cosmetics FROM player_state WHERE user_id = $1', [req.user.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Player not found' });

    // Battle Pass cosmetics can only be equipped once claimed/unlocked.
    if (option.battlepass) {
      const owned = bpCosmeticsOf(rows[0]);
      if (!owned.includes(option.battlepass)) {
        return res.status(400).json({ error: 'Unlock this reward in the Battle Pass first' });
      }
      const column = type === 'color' ? 'custom_color' : type === 'trail' ? 'custom_trail' : 'custom_glow';
      await pool.query(
        'UPDATE player_state SET ' + column + ' = $2, updated_at = NOW() WHERE user_id = $1',
        [req.user.id, id]
      );
      const fresh = await stateFor(pool, req.user.id);
      return res.json({ ok: true, state: publicState(fresh) });
    }

    // Store-bought options can only be equipped by owners; they cost no in-game money.
    if (option.store) {
      const own = await pool.query('SELECT 1 FROM store_purchases WHERE user_id = $1 AND product = $2 LIMIT 1', [req.user.id, option.store]);
      if (!own.rows[0]) return res.status(400).json({ error: 'That item is in the Store' });
      const column = type === 'color' ? 'custom_color' : type === 'trail' ? 'custom_trail' : 'custom_glow';
      await pool.query(
        'UPDATE player_state SET ' + column + ' = $2, updated_at = NOW() WHERE user_id = $1',
        [req.user.id, id]
      );
      const fresh = await stateFor(pool, req.user.id);
      return res.json({ ok: true, state: publicState(fresh) });
    }

    const money = Number(rows[0].money || 0);
    if (money < option.price) {
      return res.status(400).json({ error: 'Not enough money' });
    }

    const column = type === 'color' ? 'custom_color' : type === 'trail' ? 'custom_trail' : 'custom_glow';
    await pool.query(
      'UPDATE player_state SET ' + column + ' = $2, money = money - $3, updated_at = NOW() WHERE user_id = $1',
      [req.user.id, id, option.price]
    );

    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, state: publicState(fresh) });
  } catch (e) {
    console.error('[customize]', e.message);
    res.status(500).json({ error: 'Could not save customization' });
  }
});

/* ---------------------------------------------------------------
 * Store (Stripe Checkout)
 * ------------------------------------------------------------- */
const STORE_PRODUCTS = {
  'golden-sparkle': {
    id: 'golden-sparkle',
    name: 'Golden Sparkle',
    description: 'A golden sparkling trail that follows you as you walk.',
    trail: 'golden',
    priceCents: 299
  },
  'battlepass-plus': {
    id: 'battlepass-plus',
    name: 'Battle Pass Plus',
    description: 'Unlock the Plus reward track for Season 1 - earlier cosmetics and bigger money bonuses.',
    category: 'battlepass',
    bpTrack: 'plus',
    priceCents: 299
  },
  'battlepass-premium': {
    id: 'battlepass-premium',
    name: 'Battle Pass Premium',
    description: 'Unlock the Premium reward track for Season 1 - the earliest cosmetics and the biggest money bonuses. Includes Plus.',
    category: 'battlepass',
    bpTrack: 'premium',
    priceCents: 499
  }
};

async function ownedProducts(userId) {
  try {
    const { rows } = await pool.query('SELECT product FROM store_purchases WHERE user_id = $1', [userId]);
    return rows.map(r => r.product);
  } catch (e) {
    return [];
  }
}

app.get('/api/store', dbReady, auth, async (req, res) => {
  const owned = await ownedProducts(req.user.id);
  res.json({
    products: Object.values(STORE_PRODUCTS)
      .filter(p => p.category !== 'battlepass')
      .map(p => ({
        id: p.id, name: p.name, description: p.description,
        priceCents: p.priceCents, owned: owned.includes(p.id)
      })),
    stripeReady: !!stripe
  });
});

app.post('/api/store/checkout', dbReady, auth, rateLimit('store_checkout', 10, 60000), async (req, res) => {
  if (!stripe) return res.status(503).json({ error: 'Store is not configured on the server' });
  const productId = String((req.body || {}).productId || '');
  const product = STORE_PRODUCTS[productId];
  if (!product) return res.status(400).json({ error: 'Unknown product' });
  if (product.category === 'battlepass') {
    const { rows } = await pool.query('SELECT bp_plus, bp_premium FROM player_state WHERE user_id = $1', [req.user.id]);
    const s = rows[0] || {};
    if (product.bpTrack === 'plus' && (s.bp_plus || s.bp_premium)) {
      return res.status(400).json({ error: 'You already own this Battle Pass' });
    }
    if (product.bpTrack === 'premium' && s.bp_premium) {
      return res.status(400).json({ error: 'You already own this Battle Pass' });
    }
  }
  const origin = String(req.headers.origin || req.headers.referer || '').replace(/\/$/, '').split('/').slice(0, 3).join('/');
  const base = origin || ('https://' + (req.headers.host || 'localhost:' + PORT));
  try {
    const sessionParams = {
      mode: 'payment',
      client_reference_id: String(req.user.id),
      line_items: [{
        quantity: 1,
        price_data: {
          currency: 'usd',
          unit_amount: product.priceCents,
          product_data: { name: product.name, description: product.description }
        }
      }],
      metadata: { userId: String(req.user.id), productId: product.id },
      payment_intent_data: { metadata: { userId: String(req.user.id), productId: product.id } },
      allow_promotion_codes: false,
      success_url: base + '/store?purchase=success&session_id={CHECKOUT_SESSION_ID}' + (product.category === 'battlepass' ? '&tab=pass' : ''),
      cancel_url: base + '/store' + (product.category === 'battlepass' ? '?tab=pass' : '')
    };
    const session = await stripe.checkout.sessions.create(sessionParams);
    res.json({ url: session.url });
  } catch (e) {
    console.error('[store-checkout]', e.message);
    res.status(500).json({ error: 'Could not start checkout' });
  }
});

app.get('/api/store/verify', dbReady, auth, async (req, res) => {
  if (!stripe) return res.status(503).json({ error: 'Store is not configured on the server' });
  const sessionId = String((req.query || {}).session_id || '');
  if (!sessionId.startsWith('cs_')) return res.status(400).json({ error: 'Missing session' });
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const paid = session.payment_status === 'paid' || session.payment_status === 'no_payment_required';
    if (!paid || session.status !== 'complete') {
      return res.status(402).json({ error: 'Payment not completed' });
    }
    const metaUser = Number(session.metadata && session.metadata.userId);
    const productId = String(session.metadata && session.metadata.productId || '');
    const product = STORE_PRODUCTS[productId];
    if (!product || (metaUser && metaUser !== Number(req.user.id))) {
      return res.status(403).json({ error: 'Session does not belong to this account' });
    }
    await pool.query(
      `INSERT INTO store_purchases (user_id, product, stripe_session_id)
       VALUES ($1, $2, $3) ON CONFLICT (user_id, product) DO NOTHING`,
      [req.user.id, product.id, session.id]
    );
    // Equip the trail right away so the purchase is visible immediately.
    if (product.trail) {
      await pool.query('UPDATE player_state SET custom_trail = $2, updated_at = NOW() WHERE user_id = $1', [req.user.id, product.trail]);
    }
    // Battle Pass purchases unlock the matching reward track immediately.
    if (product.bpTrack === 'plus') {
      await pool.query('UPDATE player_state SET bp_plus = TRUE, updated_at = NOW() WHERE user_id = $1', [req.user.id]);
    } else if (product.bpTrack === 'premium') {
      await pool.query('UPDATE player_state SET bp_plus = TRUE, bp_premium = TRUE, updated_at = NOW() WHERE user_id = $1', [req.user.id]);
    }
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, state: publicState(fresh), battlepass: bpPublic(fresh), ownedProducts: await ownedProducts(req.user.id) });
  } catch (e) {
    console.error('[store-verify]', e.message);
    res.status(500).json({ error: 'Could not verify purchase' });
  }
});

/* ---------------------------------------------------------------
 * Battle Pass
 * XP is earned from playtime (tracked off live websocket sessions).
 * All cosmetics exist on the free track; paid tracks unlock them
 * earlier and add bigger money bonuses.
 * ------------------------------------------------------------- */
function bpPublic(st) {
  const xp = Number(st.bp_xp || 0);
  const tier = battlepass.tierForXp(xp);
  const curXp = battlepass.cumXp(tier);
  const nextXp = battlepass.cumXp(Math.min(battlepass.TIERS, tier + 1));
  return {
    season: battlepass.SEASON,
    seasonName: battlepass.SEASON_NAME,
    maxTier: battlepass.TIERS,
    xpPerMinute: battlepass.XP_PER_MINUTE,
    xp,
    tier,
    xpInto: Math.max(0, xp - curXp),
    xpForNext: Math.max(0, nextXp - curXp),
    nextXp,
    plus: !!st.bp_plus,
    premium: !!st.bp_premium,
    claimed: bpClaimedOf(st),
    cosmetics: bpCosmeticsOf(st),
    tiers: battlepass.TIER_DATA,
    stripeReady: !!stripe,
    products: ['battlepass-plus', 'battlepass-premium']
      .map(id => STORE_PRODUCTS[id])
      .filter(Boolean)
      .map(p => ({
        id: p.id, name: p.name, description: p.description, priceCents: p.priceCents,
        track: p.bpTrack,
        owned: p.bpTrack === 'plus' ? (!!st.bp_plus || !!st.bp_premium) : !!st.bp_premium
      }))
  };
}

app.get('/api/battlepass', dbReady, auth, async (req, res) => {
  try {
    const st = await stateFor(pool, req.user.id);
    res.json(bpPublic(st));
  } catch (e) {
    console.error('[battlepass]', e.message);
    res.status(500).json({ error: 'Could not load Battle Pass' });
  }
});

app.post('/api/battlepass/claim', dbReady, auth, rateLimit('bp_claim', 30, 60000), async (req, res) => {
  const body = req.body || {};
  const track = String(body.track || '');
  if (!battlepass.TRACKS.includes(track)) {
    return res.status(400).json({ error: 'Invalid reward track' });
  }
  let client;
  try {
    client = await pool.connect();
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);

    if (track === 'premium' && !st.bp_premium) {
      await client.query('ROLLBACK');
      return res.status(403).json({ error: 'Unlock the Premium Battle Pass to claim this track' });
    }
    if (track === 'plus' && !st.bp_plus && !st.bp_premium) {
      await client.query('ROLLBACK');
      return res.status(403).json({ error: 'Unlock the Plus Battle Pass to claim this track' });
    }

    const currentTier = battlepass.tierForXp(Number(st.bp_xp || 0));
    const claimed = bpClaimedOf(st);
    const claimedSet = new Set(claimed[track]);
    let toClaim = [];

    if (body.all) {
      for (let t = 1; t <= currentTier; t++) {
        if (!claimedSet.has(t)) toClaim.push(t);
      }
      if (!toClaim.length) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: 'Nothing to claim on this track yet' });
      }
    } else {
      const tier = Math.floor(Number(body.tier));
      if (!Number.isFinite(tier) || tier < 1 || tier > battlepass.TIERS) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: 'Invalid tier' });
      }
      if (tier > currentTier) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: 'Reach tier ' + tier + ' to claim this reward' });
      }
      if (claimedSet.has(tier)) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: 'Already claimed' });
      }
      toClaim = [tier];
    }

    let money = 0;
    const ownedCosmetics = new Set(bpCosmeticsOf(st));
    const newCosmetics = [];
    for (const t of toClaim) {
      const reward = battlepass.rewardFor(track, t);
      if (reward.type === 'money') {
        money += reward.amount;
      } else if (reward.type === 'cosmetic' && !ownedCosmetics.has(reward.key)) {
        ownedCosmetics.add(reward.key);
        newCosmetics.push(reward);
      }
      claimedSet.add(t);
    }
    claimed[track] = [...claimedSet].sort((a, b) => a - b);

    await client.query(
      `UPDATE player_state
          SET money = money + $2, bp_claimed = $3, bp_cosmetics = $4, updated_at = NOW()
        WHERE user_id = $1`,
      [req.user.id, money, JSON.stringify(claimed), JSON.stringify([...ownedCosmetics])]
    );

    // Auto-equip the newest cosmetic for each kind so the reward is visible.
    const equip = {};
    for (const c of newCosmetics) equip[c.kind] = c.id;
    if (equip.color != null) {
      await client.query('UPDATE player_state SET custom_color = $2 WHERE user_id = $1', [req.user.id, equip.color]);
    }
    if (equip.trail != null) {
      await client.query('UPDATE player_state SET custom_trail = $2 WHERE user_id = $1', [req.user.id, equip.trail]);
    }
    if (equip.glow != null) {
      await client.query('UPDATE player_state SET custom_glow = $2 WHERE user_id = $1', [req.user.id, equip.glow]);
    }

    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    res.json({
      ok: true,
      claimed: toClaim,
      money,
      newCosmetics,
      state: publicState(fresh),
      battlepass: bpPublic(fresh)
    });
  } catch (e) {
    if (client) await client.query('ROLLBACK').catch(() => {});
    console.error('[battlepass-claim]', e.message);
    res.status(500).json({ error: 'Could not claim reward' });
  } finally {
    if (client) client.release();
  }
});

app.post('/api/trade/request', dbReady, auth, rateLimit('trade_request', 5, 60000), async (req, res) => {
  try {
    const b = req.body || {};
    let toId = Math.floor(Number(b.toUserId));
    if (!Number.isFinite(toId) || toId <= 0) {
      const name = String(b.toUsername || '').trim().slice(0, 20);
      if (!name) return res.status(400).json({ error: 'Pick a trade partner' });
      const { rows } = await pool.query('SELECT id FROM users WHERE lower(username) = lower($1)', [name]);
      if (!rows[0]) return res.status(400).json({ error: 'No player with that username' });
      toId = Number(rows[0].id);
    }
    if (toId === Number(req.user.id)) return res.status(400).json({ error: 'You cannot trade with yourself' });
    const tgt = await stateFor(pool, toId);
    const priv = tgt.trade_privacy || 'everyone';
    if (priv === 'off') return res.status(400).json({ error: 'That player has trades turned off' });
    if (priv === 'friends') {
      const f = await pool.query(
        `SELECT 1 FROM friendships WHERE status = 'accepted' AND
          ((user_id = $1 AND friend_id = $2) OR (user_id = $2 AND friend_id = $1)) LIMIT 1`,
        [req.user.id, toId]
      );
      if (!f.rows[0]) return res.status(400).json({ error: 'That player only trades with friends' });
    }
    if (!socketOfUserGlobal(toId)) return res.status(400).json({ error: 'That player is not online' });
    for (const r of tradeRequests.values()) {
      if (r.fromId === req.user.id && r.toId === toId) return res.status(400).json({ error: 'Request already sent \u2014 wait for a reply' });
    }
    const id = nextTradeReqId++;
    tradeRequests.set(id, { id, fromId: req.user.id, fromName: req.user.username, toId, createdAt: Date.now() });
    pushTo(toId, { type: 'tradeRequest', requestId: id, fromId: req.user.id, fromName: req.user.username });
    res.json({ ok: true });
  } catch (e) {
    console.error('[trade-request]', e.message);
    res.status(500).json({ error: 'Could not send trade request' });
  }
});

app.post('/api/trade/request/:id/accept', dbReady, auth, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const r = tradeRequests.get(id);
  if (!r || Number(r.toId) !== Number(req.user.id) || Date.now() - r.createdAt > TRADE_REQUEST_TTL) {
    tradeRequests.delete(id);
    return res.status(404).json({ error: 'Request expired or not for you' });
  }
  try {
    const [aRow, bRow] = await Promise.all([stateFor(pool, r.fromId), stateFor(pool, r.toId)]);
    const sid = nextTradeSessionId++;
    const mk = (uid, username) => ({ userId: uid, username, items: {}, money: 0, locked: false, ready: false });
    const session = {
      id: sid,
      a: mk(Number(r.fromId), r.fromName),
      b: mk(Number(req.user.id), req.user.username),
      createdAt: Date.now(),
      state: 'open'
    };
    tradeSessions.set(sid, session);
    tradeRequests.delete(id);
    pushTo(r.fromId, { type: 'tradeOpened', sessionId: sid, otherName: req.user.username });
    const role = tradeRole(session, req.user.id);
    const o = role === 'a' ? 'b' : 'a';
    res.json({
      sessionId: sid,
      trade: {
        id: session.id,
        state: session.state,
        you: { username: session[role].username, items: session[role].items, money: session[role].money, locked: session[role].locked, ready: session[role].ready },
        other: { username: session[o].username, items: session[o].items, money: session[o].money, locked: session[o].locked, ready: session[o].ready }
      }
    });
  } catch (e) {
    console.error('[trade-accept]', e.message);
    res.status(500).json({ error: 'Could not start trade' });
  }
});

app.post('/api/trade/request/:id/decline', dbReady, auth, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const r = tradeRequests.get(id);
  if (r && Number(r.toId) === Number(req.user.id)) {
    tradeRequests.delete(id);
    pushTo(r.fromId, { type: 'tradeDeclined', fromName: req.user.username });
  }
  res.json({ ok: true });
});

app.get('/api/trade/:id', dbReady, auth, (req, res) => {
  const s = tradeSessions.get(parseInt(req.params.id, 10));
  if (!s) return res.status(404).json({ error: 'Trade session not found' });
  const role = tradeRole(s, req.user.id);
  if (!role) return res.status(403).json({ error: 'Not part of this trade' });
  const o = role === 'a' ? 'b' : 'a';
  res.json({
    id: s.id,
    state: s.state,
    trade: {
      id: s.id,
      state: s.state,
      you: { username: s[role].username, items: s[role].items, money: s[role].money, locked: s[role].locked, ready: s[role].ready },
      other: { username: s[o].username, items: s[o].items, money: s[o].money, locked: s[o].locked, ready: s[o].ready }
    }
  });
});

app.post('/api/trade/:id/offer', dbReady, auth, async (req, res) => {
  const s = tradeSessions.get(parseInt(req.params.id, 10));
  if (!s || s.state !== 'open') return res.status(404).json({ error: 'Not an active trade' });
  const role = tradeRole(s, req.user.id);
  if (!role) return res.status(403).json({ error: 'Not part of this trade' });
  if (s[role].locked) return res.status(400).json({ error: 'Your offer is locked \u2014 unlock it to change' });
  try {
    const body = req.body || {};
    const money = Math.max(0, Math.floor(Number(body.money) || 0));
    const items = {};
    if (body.items && typeof body.items === 'object') {
      let added = 0;
      for (const k in body.items) {
        const q = Math.floor(Number(body.items[k]) || 0);
        if (q <= 0) continue;
        if (ITEM_RARITY[baseName(k)] == null) continue;
        items[k] = q;
        if (++added > TRADE_MAX_ITEMS) break;
      }
    }
    const st = await stateFor(pool, req.user.id);
    const counts = st.counts || {};
    for (const k in items) {
      if (Number(counts[k] || 0) < items[k]) return res.status(400).json({ error: 'You do not have enough of one offered item' });
    }
    if (money > Number(st.money || 0)) return res.status(400).json({ error: 'Not enough money for that offer' });
    s[role].items = items;
    s[role].money = money;
    s[role].ready = false;
    const o = role === 'a' ? 'b' : 'a';
    res.json({
      ok: true,
      trade: {
        id: s.id,
        state: s.state,
        you: { username: s[role].username, items: s[role].items, money: s[role].money, locked: s[role].locked, ready: s[role].ready },
        other: { username: s[o].username, items: s[o].items, money: s[o].money, locked: s[o].locked, ready: s[o].ready }
      }
    });
  } catch (e) {
    console.error('[trade-offer]', e.message);
    res.status(500).json({ error: 'Could not update offer' });
  }
});

app.post('/api/trade/:id/lock', dbReady, auth, (req, res) => {
  const s = tradeSessions.get(parseInt(req.params.id, 10));
  if (!s || s.state !== 'open') return res.status(404).json({ error: 'Not an active trade' });
  const role = tradeRole(s, req.user.id);
  if (!role) return res.status(403).json({ error: 'Not part of this trade' });
  s[role].locked = true;
  const o = role === 'a' ? 'b' : 'a';
  res.json({
    ok: true,
    trade: {
      id: s.id,
      state: s.state,
      you: { username: s[role].username, items: s[role].items, money: s[role].money, locked: s[role].locked, ready: s[role].ready },
      other: { username: s[o].username, items: s[o].items, money: s[o].money, locked: s[o].locked, ready: s[o].ready }
    }
  });
});
app.post('/api/trade/:id/unlock', dbReady, auth, (req, res) => {
  const s = tradeSessions.get(parseInt(req.params.id, 10));
  if (!s || s.state !== 'open') return res.status(404).json({ error: 'Not an active trade' });
  const role = tradeRole(s, req.user.id);
  if (!role) return res.status(403).json({ error: 'Not part of this trade' });
  s[role].locked = false;
  s[role].ready = false;
  const o = role === 'a' ? 'b' : 'a';
  res.json({
    ok: true,
    trade: {
      id: s.id,
      state: s.state,
      you: { username: s[role].username, items: s[role].items, money: s[role].money, locked: s[role].locked, ready: s[role].ready },
      other: { username: s[o].username, items: s[o].items, money: s[o].money, locked: s[o].locked, ready: s[o].ready }
    }
  });
});
app.post('/api/trade/:id/cancel', dbReady, auth, (req, res) => {
  const s = tradeSessions.get(parseInt(req.params.id, 10));
  if (s) {
    const role = tradeRole(s, req.user.id);
    if (role && s.state === 'open') {
      s.state = 'cancelled';
      pushTo(s[role === 'a' ? 'b' : 'a'].userId, { type: 'tradeCancelled', sessionId: s.id });
    }
  }
  res.json({ ok: true });
});

app.post('/api/trade/:id/confirm', dbReady, auth, async (req, res) => {
  const s = tradeSessions.get(parseInt(req.params.id, 10));
  if (!s || s.state !== 'open') return res.status(404).json({ error: 'Not an active trade' });
  const role = tradeRole(s, req.user.id);
  if (!role) return res.status(403).json({ error: 'Not part of this trade' });
  if (!s[role].locked) return res.status(400).json({ error: 'Lock your offer first' });
  s[role].ready = true;
  const canSwap = s.a.ready && s.b.ready && s.a.locked && s.b.locked;
  if (!canSwap) {
    res.json({ ok: true, waiting: true });
    pushTo(s[role === 'a' ? 'b' : 'a'].userId, { type: 'tradeUpdate', sessionId: s.id });
    return;
  }
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const A = await stateForUpdate(client, s.a.userId);
    const B = await stateForUpdate(client, s.b.userId);
    const validate = (st, off) => {
      for (const k in off.items) if (Number((st.counts || {})[k] || 0) < off.items[k]) return 'offer-invalid';
      if (Number(st.money || 0) < off.money) return 'offer-invalid';
      return null;
    };
    if (validate(A, s.a) || validate(B, s.b)) throw new Error('offer-invalid');
    const inA = Object.values(s.b.items).reduce((x, y) => x + y, 0);
    const inB = Object.values(s.a.items).reduce((x, y) => x + y, 0);
    if (vaultUsed(A.counts) + inA > vaultCap(A.rebirths)) throw new Error('a-full');
    if (vaultUsed(B.counts) + inB > vaultCap(B.rebirths)) throw new Error('b-full');

    const A2 = Object.assign({}, A.counts || {});
    const B2 = Object.assign({}, B.counts || {});
    for (const k in s.a.items) { A2[k] = Number(A2[k] || 0) - s.a.items[k]; if (A2[k] <= 0) delete A2[k]; }
    for (const k in s.b.items) { B2[k] = Number(B2[k] || 0) - s.b.items[k]; if (B2[k] <= 0) delete B2[k]; }
    for (const k in s.b.items) { A2[k] = Number(A2[k] || 0) + s.b.items[k]; }
    for (const k in s.a.items) { B2[k] = Number(B2[k] || 0) + s.a.items[k]; }
    const newAMoney = Number(A.money || 0) - s.a.money + s.b.money;
    const newBMoney = Number(B.money || 0) - s.b.money + s.a.money;
    const statsA = statsOf(A); statsA.trades = (statsA.trades || 0) + 1;
    const statsB = statsOf(B); statsB.trades = (statsB.trades || 0) + 1;
    await client.query('UPDATE player_state SET counts = $2, money = $3, stats = $4, updated_at = NOW() WHERE user_id = $1',
      [s.a.userId, JSON.stringify(A2), newAMoney, JSON.stringify(statsA)]);
    await client.query('UPDATE player_state SET counts = $2, money = $3, stats = $4, updated_at = NOW() WHERE user_id = $1',
      [s.b.userId, JSON.stringify(B2), newBMoney, JSON.stringify(statsB)]);
    await client.query('COMMIT');
    tradeSessions.delete(s.id);
    const frA = await stateFor(pool, s.a.userId);
    const frB = await stateFor(pool, s.b.userId);
    pushTo(s.a.userId, { type: 'tradeDone', state: publicState(frA) });
    pushTo(s.b.userId, { type: 'tradeDone', state: publicState(frB) });
    res.json({ ok: true, done: true, state: publicState(frA) });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    const msg = e && e.message;
    if (msg === 'offer-invalid' || msg === 'a-full' || msg === 'b-full') {
      s.state = 'failed';
      pushTo(s.a.userId, { type: 'tradeCancelled', reason: 'Trade could not be completed \u2014 offers are no longer valid' });
      pushTo(s.b.userId, { type: 'tradeCancelled', reason: 'Trade could not be completed \u2014 offers are no longer valid' });
      res.status(400).json({ error: 'Trade failed \u2014 one of you can no longer cover the offer' });
      return;
    }
    console.error('[trade-confirm]', e.message);
    res.status(500).json({ error: 'Could not complete trade' });
  } finally {
    client.release();
  }
});

// Expire stale requests/sessions.
setInterval(() => {
  const now = Date.now();
  for (const [id, r] of tradeRequests) if (now - r.createdAt > TRADE_REQUEST_TTL) tradeRequests.delete(id);
  for (const [id, s] of tradeSessions) {
    if (s.state === 'open' && now - s.createdAt > TRADE_TIMEOUT_MS) {
      s.state = 'cancelled';
      pushTo(s.a.userId, { type: 'tradeCancelled', reason: 'Trade timed out' });
      pushTo(s.b.userId, { type: 'tradeCancelled', reason: 'Trade timed out' });
    }
    if (s.state !== 'open') tradeSessions.delete(id);
  }
  for (const [k, v] of rateLimits) {
    if (!v || now > v.resetAt + 60000) rateLimits.delete(k);
  }
}, 15000);

const warzoneQueue = new Map();
const warzoneMatches = new Map();
const warzoneChallenges = new Map();
let nextWarzoneId = 1;
let nextWarzoneChallengeId = 1;

function wzNameOf(userId) {
  const s = socketOfUserGlobal(userId);
  return (s && s.username) || ('Player ' + userId);
}
function wzValidItem(key) {
  const parts = splitKey(key);
  return !!ITEM_BASE[parts.item] && (!parts.mut || !!MUT_BY_ID[parts.mut]);
}
function wzRole(m, userId) {
  if (!m) return null;
  if (m.a.userId === Number(userId)) return 'a';
  if (m.b.userId === Number(userId)) return 'b';
  return null;
}
function wzOther(m, p) { return p === m.a ? m.b : m.a; }
function wzInMatch(userId) {
  for (const m of warzoneMatches.values()) {
    if ((m.state === 'lobby' || m.state === 'fighting') && (m.a.userId === userId || m.b.userId === userId)) return m;
  }
  return null;
}
function wzFighterView(p) {
  return {
    id: p.userId, username: p.username, wager: p.wager, confirmed: p.confirmed,
    connected: !p.disconnectedAt, hp: p.hp, x: p.x, y: p.y,
    facing: p.facing, moving: p.moving, attackAt: p.attackAt || 0
  };
}
function wzFighterLive(p) {
  return {
    id: p.userId, hp: p.hp, x: p.x, y: p.y, facing: p.facing,
    moving: p.moving, attackAt: p.attackAt || 0, connected: !p.disconnectedAt
  };
}
function wzPublic(m, viewerId) {
  const role = wzRole(m, viewerId);
  return {
    matchId: m.id, dbId: m.dbId || null, state: m.state, source: m.source, role,
    you: role ? wzFighterView(m[role]) : null,
    opponent: role ? wzFighterView(wzOther(m, m[role])) : null,
    a: wzFighterView(m.a), b: wzFighterView(m.b),
    rules: WARZONE_RULES,
    deadline: m.state === 'lobby' ? m.createdAt + warzone.LOBBY_TIMEOUT_MS : null,
    startedAt: m.startedAt || null,
    winnerId: m.winnerId || null, outcome: m.outcome || null, result: m.result || null
  };
}
function wzNotify(m, obj) {
  notifyUser(m.a.userId, obj);
  notifyUser(m.b.userId, obj);
}
function wzMakeMatch(aId, bId, source) {
  const id = nextWarzoneId++;
  const mk = (userId, x, facing) => ({
    userId: Number(userId), username: wzNameOf(userId), wager: { type: 'none' },
    confirmed: false, hp: warzone.MAX_HP,
    x, y: (warzone.ARENA_H - warzone.FIGHTER_H) / 2, facing,
    moving: false, ix: 0, iy: 0, attackQueued: false, attackAt: 0,
    lastAttackAt: 0, lastInputAt: 0, graceTimer: null, disconnectedAt: 0
  });
  const m = {
    id, dbId: null, state: 'lobby', source, createdAt: Date.now(), startedAt: 0, endedAt: 0,
    a: mk(aId, 120, { x: 1, y: 0 }),
    b: mk(bId, warzone.ARENA_W - 120 - warzone.FIGHTER_W, { x: -1, y: 0 }),
    timer: null, tickCount: 0, winnerId: null, outcome: null, result: null
  };
  warzoneMatches.set(id, m);
  return m;
}
function wzAnnounceMatch(m) {
  for (const p of [m.a, m.b]) {
    const other = wzOther(m, p);
    pushTo(p.userId, {
      type: 'warzoneMatched', matchId: m.id, source: m.source,
      opponentId: other.userId, opponentName: other.username
    });
  }
}
function wzTryPair() {
  const ids = [...warzoneQueue.keys()];
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const a = ids[i], b = ids[j];
      if (!socketOfUserGlobal(a) || !socketOfUserGlobal(b) || wzInMatch(a) || wzInMatch(b)) {
        if (!socketOfUserGlobal(a) || wzInMatch(a)) warzoneQueue.delete(a);
        if (!socketOfUserGlobal(b) || wzInMatch(b)) warzoneQueue.delete(b);
        continue;
      }
      warzoneQueue.delete(a);
      warzoneQueue.delete(b);
      const m = wzMakeMatch(a, b, 'queue');
      wzAnnounceMatch(m);
      return m;
    }
  }
  return null;
}
function wzCancelLobby(m, reason) {
  if (!m || m.state !== 'lobby') return;
  m.state = 'cancelled';
  m.endedAt = Date.now();
  for (const p of [m.a, m.b]) if (p.graceTimer) { clearTimeout(p.graceTimer); p.graceTimer = null; }
  wzNotify(m, { type: 'warzoneCancelled', matchId: m.id, reason: reason || 'Match cancelled' });
  warzoneMatches.delete(m.id);
}

async function wzEscrow(m) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const byId = new Map();
    for (const uid of [m.a.userId, m.b.userId].sort((x, y) => x - y)) {
      byId.set(uid, await stateForUpdate(client, uid));
    }
    for (const p of [m.a, m.b]) {
      const st = byId.get(p.userId);
      const check = warzone.normalizeWager(p.wager, st.counts || {}, wzValidItem);
      if (!check.ok) throw new Error(check.error);
      const counts = Object.assign({}, st.counts || {});
      warzone.applyWagerToCounts(counts, p.wager, -1);
      const money = Number(st.money || 0) - warzone.moneyOf(p.wager);
      if (money < 0) throw new Error('Not enough money for that wager');
      await client.query(
        'UPDATE player_state SET money = $2, counts = $3, updated_at = NOW() WHERE user_id = $1',
        [p.userId, money, JSON.stringify(counts)]
      );
    }
    const ins = await client.query(
      'INSERT INTO warzone_matches (player_a, player_b, wager_a, wager_b) VALUES ($1, $2, $3, $4) RETURNING id',
      [m.a.userId, m.b.userId, JSON.stringify(m.a.wager), JSON.stringify(m.b.wager)]
    );
    m.dbId = ins.rows[0].id;
    await client.query('COMMIT');
    return true;
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[warzone escrow]', e.message);
    return false;
  } finally {
    client.release();
  }
}

async function wzRefundDbRow(dbId) {
  const { rows } = await pool.query("SELECT * FROM warzone_matches WHERE id = $1 AND state = 'fighting'", [dbId]);
  const row = rows[0];
  if (!row) return false;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const byId = new Map();
    for (const uid of [Number(row.player_a), Number(row.player_b)].sort((x, y) => x - y)) {
      byId.set(uid, await stateForUpdate(client, uid));
    }
    for (const [col, uid] of [['wager_a', Number(row.player_a)], ['wager_b', Number(row.player_b)]]) {
      const st = byId.get(uid);
      const wager = row[col] && row[col].type ? row[col] : { type: 'none' };
      const counts = Object.assign({}, st.counts || {});
      warzone.applyWagerToCounts(counts, wager, 1);
      await client.query(
        'UPDATE player_state SET money = $2, counts = $3, updated_at = NOW() WHERE user_id = $1',
        [uid, Number(st.money || 0) + warzone.moneyOf(wager), JSON.stringify(counts)]
      );
    }
    await client.query("UPDATE warzone_matches SET state = 'refunded', ended_at = NOW() WHERE id = $1", [row.id]);
    await client.query('COMMIT');
    return true;
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    throw e;
  } finally {
    client.release();
  }
}

async function recoverWarzoneMatches() {
  const { rows } = await pool.query("SELECT id FROM warzone_matches WHERE state = 'fighting'");
  for (const r of rows) {
    try { await wzRefundDbRow(r.id); } catch (e) { console.error('[warzone recovery]', r.id, e.message); }
  }
}

async function wzSettle(m, winnerRole, outcome, result, dbState) {
  if (!m || m.state === 'finished' || m.state === 'cancelled' || m.state === 'settling') return false;
  const prev = m.state;
  m.state = 'settling';
  if (m.timer) { clearInterval(m.timer); m.timer = null; }
  for (const p of [m.a, m.b]) if (p.graceTimer) { clearTimeout(p.graceTimer); p.graceTimer = null; }
  const winner = winnerRole === 'a' ? m.a : winnerRole === 'b' ? m.b : null;
  const loser = winnerRole === 'a' ? m.b : winnerRole === 'b' ? m.a : null;

  if (prev === 'fighting' && m.dbId) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const byId = new Map();
      for (const uid of [m.a.userId, m.b.userId].sort((x, y) => x - y)) {
        byId.set(uid, await stateForUpdate(client, uid));
      }
      for (const p of [m.a, m.b]) {
        const st = byId.get(p.userId);
        const counts = Object.assign({}, st.counts || {});
        warzone.applyWagerToCounts(counts, p.wager, 1);
        let money = Number(st.money || 0) + warzone.moneyOf(p.wager);
        let won = Number(st.wz_money_won || 0);
        if (winner && loser && p.userId === winner.userId) {
          warzone.applyWagerToCounts(counts, loser.wager, 1);
          money += warzone.moneyOf(loser.wager);
          won += warzone.moneyOf(loser.wager);
        }
        const wins = Number(st.wz_wins || 0) + (winner && p.userId === winner.userId ? 1 : 0);
        const losses = Number(st.wz_losses || 0) + (loser && p.userId === loser.userId ? 1 : 0);
        await client.query(
          `UPDATE player_state SET money = $2, counts = $3, wz_wins = $4, wz_losses = $5, wz_money_won = $6, updated_at = NOW()
            WHERE user_id = $1`,
          [p.userId, money, JSON.stringify(counts), wins, losses, won]
        );
      }
      await client.query(
        'UPDATE warzone_matches SET state = $2, winner_id = $3, ended_at = NOW(), result = $4 WHERE id = $1',
        [m.dbId, dbState || 'completed', winner ? winner.userId : null, JSON.stringify(result || {})]
      );
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK').catch(() => {});
      console.error('[warzone settle]', e.message);
      m.state = prev;
      if (prev === 'fighting' && !m.timer) m.timer = setInterval(() => wzTick(m), warzone.TICK_MS);
      return false;
    } finally {
      client.release();
    }
  }

  m.state = 'finished';
  m.endedAt = Date.now();
  m.winnerId = winner ? winner.userId : null;
  m.outcome = outcome;
  m.result = result || {};
  for (const p of [m.a, m.b]) {
    let fresh = null;
    try { fresh = publicState(await stateFor(pool, p.userId)); } catch (e) {}
    pushTo(p.userId, {
      type: 'warzoneResult', matchId: m.id, dbId: m.dbId,
      winnerId: m.winnerId, outcome, result: m.result, state: fresh
    });
  }
  return true;
}

async function wzStartFight(m) {
  if (!m || m.state !== 'lobby') return false;
  if (!(await wzEscrow(m))) {
    m.state = 'cancelled';
    m.endedAt = Date.now();
    wzNotify(m, { type: 'warzoneCancelled', matchId: m.id, reason: 'Could not lock both wagers' });
    warzoneMatches.delete(m.id);
    return false;
  }
  m.state = 'fighting';
  m.startedAt = Date.now();
  m.tickCount = 0;
  for (const p of [m.a, m.b]) {
    p.hp = warzone.MAX_HP;
    p.ix = 0; p.iy = 0;
    p.attackQueued = false; p.attackAt = 0; p.lastAttackAt = 0;
  }
  for (const p of [m.a, m.b]) {
    pushTo(p.userId, { type: 'warzoneStart', match: wzPublic(m, p.userId) });
  }
  m.timer = setInterval(() => wzTick(m), warzone.TICK_MS);
  return true;
}

function wzTick(m) {
  if (m.state !== 'fighting') return;
  const now = Date.now();
  for (const p of [m.a, m.b]) {
    if (p.disconnectedAt) continue;
    const pos = warzone.stepPosition(p, p.ix, p.iy, warzone.TICK_MS / 1000);
    p.x = pos.x;
    p.y = pos.y;
    p.moving = !!(p.ix || p.iy);
    if (p.attackQueued) {
      p.attackQueued = false;
      if (warzone.canAttack(now, p.lastAttackAt)) {
        p.lastAttackAt = now;
        p.attackAt = now;
        const other = wzOther(m, p);
        if (!other.disconnectedAt && warzone.inAttackRange(p, other)) {
          other.hp = Math.max(0, other.hp - warzone.ATTACK_DAMAGE);
          if (other.hp <= 0) {
            wzSettle(m, p === m.a ? 'a' : 'b', 'ko', {
              hpA: m.a.hp, hpB: m.b.hp, durationMs: now - m.startedAt
            });
            return;
          }
        }
      }
    }
  }
  if (now - m.startedAt >= warzone.FIGHT_TIMEOUT_MS) {
    const result = { hpA: m.a.hp, hpB: m.b.hp, durationMs: now - m.startedAt };
    const leader = warzone.decideTimeout(m.a.hp, m.b.hp);
    wzSettle(m, leader === 'draw' ? null : leader, leader === 'draw' ? 'draw' : 'timeout', result);
    return;
  }
  const data = JSON.stringify({
    type: 'warzoneState', matchId: m.id, tick: ++m.tickCount, now,
    players: [wzFighterLive(m.a), wzFighterLive(m.b)]
  });
  for (const p of [m.a, m.b]) {
    const c = socketOfUserGlobal(p.userId);
    if (c && c.readyState === 1) { try { c.send(data); } catch (e) {} }
  }
}

app.post('/api/warzone/queue', dbReady, auth, rateLimit('warzone_queue', 6, 60000), async (req, res) => {
  const uid = Number(req.user.id);
  const action = String((req.body || {}).action || 'join');
  if (action === 'leave') {
    warzoneQueue.delete(uid);
    return res.json({ ok: true, queued: false });
  }
  if (action !== 'join') return res.status(400).json({ error: 'Invalid queue action' });
  if (wzInMatch(uid)) return res.status(409).json({ error: 'You are already in a match' });
  if (warzoneQueue.has(uid)) return res.json({ ok: true, queued: true });
  warzoneQueue.set(uid, Date.now());
  const m = wzTryPair();
  res.json({
    ok: true, queued: warzoneQueue.has(uid),
    matched: !!m, matchId: m ? m.id : null,
    opponent: m ? { id: m.b.userId, username: m.b.username } : null
  });
});

app.post('/api/warzone/challenge', dbReady, auth, rateLimit('warzone_challenge', 5, 60000), async (req, res) => {
  try {
    const b = req.body || {};
    let toId = Math.floor(Number(b.toUserId));
    if (!Number.isFinite(toId) || toId <= 0) {
      const name = String(b.toUsername || '').trim().slice(0, 20);
      if (!name) return res.status(400).json({ error: 'Pick an opponent' });
      const { rows } = await pool.query('SELECT id FROM users WHERE lower(username) = lower($1)', [name]);
      if (!rows[0]) return res.status(400).json({ error: 'No player with that username' });
      toId = Number(rows[0].id);
    }
    const uid = Number(req.user.id);
    if (toId === uid) return res.status(400).json({ error: 'You cannot challenge yourself' });
    if (!socketOfUserGlobal(toId)) return res.status(400).json({ error: 'That player is not online' });
    if (wzInMatch(uid) || wzInMatch(toId)) return res.status(409).json({ error: 'One of you is already in a match' });
    for (const c of warzoneChallenges.values()) {
      if ((c.fromId === uid && c.toId === toId) || (c.fromId === toId && c.toId === uid)) {
        return res.status(400).json({ error: 'A challenge is already pending' });
      }
    }
    const id = nextWarzoneChallengeId++;
    warzoneChallenges.set(id, { id, fromId: uid, toId, createdAt: Date.now() });
    pushTo(toId, { type: 'warzoneChallenge', challengeId: id, fromId: uid, fromName: req.user.username });
    res.json({ ok: true, challengeId: id });
  } catch (e) {
    console.error('[warzone challenge]', e.message);
    res.status(500).json({ error: 'Could not send challenge' });
  }
});

app.post('/api/warzone/challenge/:id/accept', dbReady, auth, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const c = warzoneChallenges.get(id);
  if (!c || c.toId !== Number(req.user.id) || Date.now() - c.createdAt > warzone.CHALLENGE_TTL_MS) {
    warzoneChallenges.delete(id);
    return res.status(404).json({ error: 'Challenge expired or not for you' });
  }
  if (wzInMatch(c.fromId) || wzInMatch(c.toId)) {
    warzoneChallenges.delete(id);
    return res.status(409).json({ error: 'One of you is already in a match' });
  }
  warzoneChallenges.delete(id);
  warzoneQueue.delete(c.fromId);
  warzoneQueue.delete(c.toId);
  const m = wzMakeMatch(c.fromId, c.toId, 'challenge');
  wzAnnounceMatch(m);
  res.json({ ok: true, matchId: m.id, opponentId: m.a.userId, opponentName: m.a.username });
});

app.post('/api/warzone/challenge/:id/decline', dbReady, auth, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const c = warzoneChallenges.get(id);
  if (c && c.toId === Number(req.user.id)) {
    warzoneChallenges.delete(id);
    pushTo(c.fromId, { type: 'warzoneChallengeDeclined', challengeId: id, fromName: req.user.username });
  }
  res.json({ ok: true });
});

app.post('/api/warzone/:id/wager', dbReady, auth, rateLimit('warzone_wager', 20, 60000), async (req, res) => {
  const m = warzoneMatches.get(parseInt(req.params.id, 10));
  if (!m || m.state !== 'lobby') return res.status(404).json({ error: 'Match lobby not found' });
  const role = wzRole(m, req.user.id);
  if (!role) return res.status(403).json({ error: 'Not in this match' });
  try {
    const st = await stateFor(pool, req.user.id);
    const normalized = warzone.normalizeWager((req.body || {}).wager, st.counts || {}, wzValidItem);
    if (!normalized.ok) return res.status(400).json({ error: normalized.error });
    m[role].wager = normalized.wager;
    m.a.confirmed = false;
    m.b.confirmed = false;
    for (const p of [m.a, m.b]) {
      pushTo(p.userId, { type: 'warzoneLobby', match: wzPublic(m, p.userId), updatedBy: req.user.username });
    }
    res.json({ ok: true, match: wzPublic(m, req.user.id) });
  } catch (e) {
    console.error('[warzone wager]', e.message);
    res.status(500).json({ error: 'Could not set wager' });
  }
});

app.post('/api/warzone/:id/confirm', dbReady, auth, async (req, res) => {
  const m = warzoneMatches.get(parseInt(req.params.id, 10));
  if (!m || m.state !== 'lobby') return res.status(404).json({ error: 'Match lobby not found' });
  const role = wzRole(m, req.user.id);
  if (!role) return res.status(403).json({ error: 'Not in this match' });
  m[role].confirmed = true;
  for (const p of [m.a, m.b]) pushTo(p.userId, { type: 'warzoneLobby', match: wzPublic(m, p.userId) });
  if (!m.a.confirmed || !m.b.confirmed) return res.json({ ok: true, match: wzPublic(m, req.user.id) });
  if (!(await wzStartFight(m))) return res.status(409).json({ error: 'Could not lock both wagers' });
  res.json({ ok: true, match: wzPublic(m, req.user.id) });
});

app.post('/api/warzone/:id/cancel', dbReady, auth, (req, res) => {
  const m = warzoneMatches.get(parseInt(req.params.id, 10));
  if (!m || !wzRole(m, req.user.id)) return res.status(404).json({ error: 'Match not found' });
  if (m.state === 'lobby') wzCancelLobby(m, req.user.username + ' left the lobby');
  else if (m.state === 'fighting') wzSettle(m, null, 'cancelled', { reason: 'Cancelled by player' }, 'refunded');
  res.json({ ok: true });
});

app.get('/api/warzone', dbReady, auth, async (req, res) => {
  const uid = Number(req.user.id);
  try {
    const st = await stateFor(pool, uid);
    const { rows } = await pool.query(
      `SELECT m.id, m.player_a, m.wager_a, m.wager_b, m.state, m.winner_id, m.started_at, m.ended_at, m.result,
              CASE WHEN m.player_a = $1 THEN m.player_b ELSE m.player_a END AS opponent_id,
              CASE WHEN m.player_a = $1 THEN ub.username ELSE ua.username END AS opponent_name
         FROM warzone_matches m
         JOIN users ua ON ua.id = m.player_a
         JOIN users ub ON ub.id = m.player_b
        WHERE m.player_a = $1 OR m.player_b = $1
        ORDER BY m.started_at DESC LIMIT 20`,
      [uid]
    );
    const active = wzInMatch(uid);
    res.json({
      stats: {
        wins: Number(st.wz_wins || 0),
        losses: Number(st.wz_losses || 0),
        moneyWon: Number(st.wz_money_won || 0)
      },
      queued: warzoneQueue.has(uid),
      activeMatch: active ? wzPublic(active, uid) : null,
      history: rows.map(r => ({
        id: r.id, state: r.state, winnerId: r.winner_id,
        startedAt: r.started_at ? new Date(r.started_at).getTime() : 0,
        endedAt: r.ended_at ? new Date(r.ended_at).getTime() : 0,
        opponent: { id: r.opponent_id, username: r.opponent_name },
        wagerA: r.wager_a, wagerB: r.wager_b, result: r.result || {},
        yourWager: Number(r.player_a) === uid ? r.wager_a : r.wager_b,
        won: Number(r.winner_id) === uid
      }))
    });
  } catch (e) {
    console.error('[warzone history]', e.message);
    res.status(500).json({ error: 'Could not load warzone history' });
  }
});



setInterval(() => {
  const now = Date.now();
  for (const [id, c] of warzoneChallenges) if (now - c.createdAt > warzone.CHALLENGE_TTL_MS) warzoneChallenges.delete(id);
  for (const [id, m] of warzoneMatches) {
    if (m.state === 'lobby' && now - m.createdAt > warzone.LOBBY_TIMEOUT_MS) wzCancelLobby(m, 'Wager lobby timed out');
    if (m.state === 'finished' && m.endedAt && now - m.endedAt > 60000) warzoneMatches.delete(id);
    if (m.state === 'cancelled') warzoneMatches.delete(id);
  }
}, 5000);

/* ---------------------------------------------------------------
 * Electric Event endpoints + scheduler.
 * ------------------------------------------------------------- */


/* ---------------------------------------------------------------
 * Worlds (in-memory, never written to the database)
 * ------------------------------------------------------------- */
app.get('/api/servers', dbReady, auth, (req, res) => {
  res.json({ servers: [...worlds.values()].map(worldPublic) });
});

app.post('/api/servers', dbReady, auth, isAdmin, (req, res) => {
  const name = String((req.body && req.body.name) || 'My Server').trim().slice(0, 40) || 'My Server';
  const w = createWorld(name);
  res.json({ server: worldPublic(w) });
});

// Auto-join: finds an available server or creates one if all are full
app.post('/api/servers/join', dbReady, auth, async (req, res) => {
  // Remove user from any existing world first
  removeFromWorld(req.user.id);

  // Find a server with free space (skip peaceful worlds unless you're the owner)
  for (const w of worlds.values()) {
    const slot = freeSlot(w);
    if (slot >= 0) {
      w.members.set(req.user.id, slot);
      persistWorldMember(w.id, req.user.id, slot);
      try {
        await pool.query('UPDATE player_state SET shield_until = NOW() + INTERVAL \'110 seconds\', updated_at = NOW() WHERE user_id = $1', [req.user.id]);
      } catch (e) {
        console.error('[join shield set]', e.message);
      }
      return res.json({ ok: true, slot, serverId: w.id });
    }
  }

  // All servers are full, create a new one
  const newW = createWorld('World ' + nextWorldId);
  const newSlot = freeSlot(newW);
  newW.members.set(req.user.id, newSlot);
  persistWorldMember(newW.id, req.user.id, newSlot);
  try {
    await pool.query('UPDATE player_state SET shield_until = NOW() + INTERVAL \'110 seconds\', updated_at = NOW() WHERE user_id = $1', [req.user.id]);
  } catch (e) {
    console.error('[join shield set]', e.message);
  }
  res.json({ ok: true, slot: newSlot, serverId: newW.id });
});

app.post('/api/servers/:id/join', dbReady, auth, async (req, res) => {
  const sid = parseInt(req.params.id, 10);
  const w = worlds.get(sid);
  if (!w) return res.status(404).json({ error: 'That world is unavailable' });

  let slot = w.members.get(req.user.id);
  if (slot == null) {
    slot = freeSlot(w);
    if (slot < 0) {
      // Server is full - auto-create a new one only if this was the last server
      const allFull = [...worlds.values()].every(world => freeSlot(world) < 0);
      if (!allFull) {
        return res.status(409).json({ error: 'That world is full (8/8)' });
      }
      // All servers are full, create a new one
      const newW = createWorld('World ' + nextWorldId);
      const newSlot = freeSlot(newW);
      newW.members.set(req.user.id, newSlot);
      persistWorldMember(newW.id, req.user.id, newSlot);
      try {
        await pool.query('UPDATE player_state SET shield_until = NOW() + INTERVAL \'110 seconds\', updated_at = NOW() WHERE user_id = $1', [req.user.id]);
      } catch (e) {
        console.error('[join shield set]', e.message);
      }
      return res.json({ ok: true, slot: newSlot, serverId: newW.id });
    }
    w.members.set(req.user.id, slot);
    persistWorldMember(sid, req.user.id, slot);
  }
  // Set shield to 1:50 when joining/rejoining a server
  try {
    await pool.query('UPDATE player_state SET shield_until = NOW() + INTERVAL \'110 seconds\', updated_at = NOW() WHERE user_id = $1', [req.user.id]);
  } catch (e) {
    console.error('[join shield set]', e.message);
  }
  res.json({ ok: true, slot });
});

app.post('/api/servers/:id/leave', dbReady, auth, (req, res) => {
  const sid = parseInt(req.params.id, 10);
  const w = worlds.get(sid);
  if (w && w.members.has(req.user.id)) {
    w.members.delete(req.user.id);
    persistWorldMember(sid, req.user.id, null);
  }
  broadcastMembers(sid).catch(() => {});
  res.json({ ok: true });
});

app.get('/api/servers/:id/members', dbReady, auth, async (req, res) => {
  const sid = parseInt(req.params.id, 10);
  const w = worlds.get(sid);
  if (!w) return res.json({ members: [] });
  try {
    const ids = [...w.members.keys()];
    const byId = new Map();
    if (ids.length) {
      const { rows } = await pool.query(
        `SELECT u.id, u.username, ps.money, ps.level, ps.shield_until
           FROM users u
           LEFT JOIN player_state ps ON ps.user_id = u.id
          WHERE u.id = ANY($1::int[])`,
        [ids]
      );
      for (const r of rows) byId.set(r.id, r);
    }
    const room = presence.get(sid) || new Map();
    res.json({
      members: [...w.members.entries()].map(([id, slot]) => {
        const r = byId.get(id) || {};
        return {
          id, username: r.username || '?', slot,
          money: Number(r.money || 0), level: Number(r.level || 1),
          online: room.has(id),
          shielded: !!(r.shield_until && new Date(r.shield_until).getTime() > Date.now()),
          shieldUntil: r.shield_until ? new Date(r.shield_until).getTime() : 0
        };
      })
    });
  } catch (e) {
    console.error('[members]', e.message);
    res.status(500).json({ error: 'Could not load members' });
  }
});

/* ---------------------------------------------------------------
 * Bazaar
 * ------------------------------------------------------------- */
app.get('/api/bazaar', dbReady, auth, async (req, res) => {
  try {
    const q = String((req.query && req.query.q) || '').trim().slice(0, 40);
    const params = [];
    let where = 'b.sold = FALSE AND b.quantity > 0';
    if (q) { params.push('%' + q + '%'); where += ' AND b.item_name ILIKE $' + params.length; }
    const { rows } = await pool.query(
      `SELECT b.id, b.item_name, b.rarity, b.price, b.quantity, b.seller_id, b.mutation,
              u.username AS seller, b.created_at
         FROM bazaar_listings b
         JOIN users u ON u.id = b.seller_id
        WHERE ${where}
        ORDER BY b.created_at DESC
        LIMIT 200`,
      params
    );
    res.json({
      listings: rows.map(r => ({
        id: r.id, itemName: r.item_name, rarity: r.rarity, mutation: r.mutation || null,
        price: Number(r.price), quantity: r.quantity,
        sellerId: r.seller_id, seller: r.seller, mine: r.seller_id === req.user.id
      }))
    });
  } catch (e) {
    console.error('[bazaar list]', e.message);
    res.status(500).json({ error: 'Could not load bazaar' });
  }
});

app.post('/api/bazaar', dbReady, auth, rateLimit('bazaar_sell', 10, 60000), async (req, res) => {
  const now = Date.now();
  const lastSell = lastBazaarSell.get(req.user.id) || 0;
  if (now - lastSell < BAZAAR_SELL_COOLDOWN_MS) {
    return res.status(429).json({ error: 'Listing too fast \u2014 wait ' + Math.ceil((BAZAAR_SELL_COOLDOWN_MS - (now - lastSell)) / 1000) + 's' });
  }
  const client = await pool.connect();
  try {
    const b = req.body || {};
    const key = String(b.itemName || '');
    const { item: itemName, mut } = splitKey(key);
    const ri = ITEM_RARITY[itemName];
    if (ri == null) return res.status(400).json({ error: 'Unknown item' });
    const rarity = RARITIES[ri].key; // never trust the client's rarity
    const mutation = MUT_BY_ID[mut] ? mut : null;
    const quantity = clampInt(b.quantity, 1, 9999, 1);
    const price = clampInt(b.price, 1, Number.MAX_SAFE_INTEGER, 1);

    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const counts = Object.assign({}, st.counts || {});
    const have = Number(counts[key] || 0);
    if (have < quantity) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'You do not have that many of this item' });
    }
    counts[key] = have - quantity;
    if (counts[key] <= 0) delete counts[key];
    await client.query('UPDATE player_state SET counts = $2, updated_at = NOW() WHERE user_id = $1',
      [req.user.id, JSON.stringify(counts)]);
    await client.query(
      'INSERT INTO bazaar_listings (seller_id, item_name, rarity, price, quantity, mutation) VALUES ($1, $2, $3, $4, $5, $6)',
      [req.user.id, itemName, rarity, price, quantity, mutation]
    );
    await client.query('COMMIT');
    lastBazaarSell.set(req.user.id, now);
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, state: publicState(fresh) });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[bazaar sell]', e.message);
    res.status(500).json({ error: 'Could not list item' });
  } finally {
    client.release();
  }
});

app.post('/api/bazaar/:id/buy', dbReady, auth, rateLimit('bazaar_buy', 10, 60000), async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const l = await client.query('SELECT * FROM bazaar_listings WHERE id = $1 FOR UPDATE', [id]);
    if (!l.rowCount || l.rows[0].sold) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'That listing is gone' });
    }
    const listing = l.rows[0];
    if (listing.seller_id === req.user.id) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'You cannot buy your own listing' });
    }
    const price = Number(listing.price);
    const buyer = await stateForUpdate(client, req.user.id);
    if (Number(buyer.money) < price) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'You cannot afford that' });
    }
    // Ensure seller state exists
    await stateFor(client, listing.seller_id);
    const bCounts = Object.assign({}, buyer.counts || {});
    const buyKey = makeKey(listing.item_name, MUT_BY_ID[listing.mutation] ? { id: listing.mutation } : null);
    bCounts[buyKey] = Number(bCounts[buyKey] || 0) + Number(listing.quantity);
    const bStats = statsOf(buyer);
    bStats.trades = (bStats.trades || 0) + 1;
    const achievements = Array.isArray(buyer.achievements) ? buyer.achievements.slice() : [];
    const newAch = evaluateAch(bStats, Number(buyer.level || 1), achievements).earned;
    await client.query(
      'UPDATE player_state SET money = money - $2, counts = $3, stats = $4, achievements = $5, updated_at = NOW() WHERE user_id = $1',
      [req.user.id, price, JSON.stringify(bCounts), JSON.stringify(bStats), JSON.stringify(achievements)]
    );
    await client.query(
      'UPDATE player_state SET money = money + $2, updated_at = NOW() WHERE user_id = $1',
      [listing.seller_id, price]
    );
    await client.query('UPDATE bazaar_listings SET sold = TRUE, quantity = 0 WHERE id = $1', [id]);
    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, state: publicState(fresh), newAch });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[bazaar buy]', e.message, e.stack);
    res.status(500).json({ error: 'Could not buy item: ' + e.message });
  } finally {
    client.release();
  }
});

app.delete('/api/bazaar/:id', dbReady, auth, async (req, res) => {
  const client = await pool.connect();
  try {
    const id = parseInt(req.params.id, 10);
    await client.query('BEGIN');
    const l = await client.query('SELECT * FROM bazaar_listings WHERE id = $1 FOR UPDATE', [id]);
    if (!l.rowCount || l.rows[0].seller_id !== req.user.id) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Listing not found' });
    }
    if (!l.rows[0].sold) {
      const st = await stateForUpdate(client, req.user.id);
      const counts = Object.assign({}, st.counts || {});
      const backKey = makeKey(l.rows[0].item_name, MUT_BY_ID[l.rows[0].mutation] ? { id: l.rows[0].mutation } : null);
      counts[backKey] = Number(counts[backKey] || 0) + Number(l.rows[0].quantity);
      await client.query('UPDATE player_state SET counts = $2, updated_at = NOW() WHERE user_id = $1',
        [req.user.id, JSON.stringify(counts)]);
      await client.query('UPDATE bazaar_listings SET sold = TRUE, quantity = 0 WHERE id = $1', [id]);
    }
    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, state: publicState(fresh) });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[bazaar cancel]', e.message);
    res.status(500).json({ error: 'Could not cancel listing' });
  } finally {
    client.release();
  }
});

/* ---------------------------------------------------------------
 * Friends
 * ------------------------------------------------------------- */
app.get('/api/friends', dbReady, auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT f.id, f.status, f.user_id, f.friend_id,
              CASE WHEN f.user_id = $1 THEN f.friend_id ELSE f.user_id END AS other_id,
              u.username AS other_username,
              u.is_admin AS other_is_admin,
              EXISTS (SELECT 1 FROM store_purchases sp WHERE sp.user_id = u.id) AS other_donor
         FROM friendships f
         JOIN users u ON u.id = CASE WHEN f.user_id = $1 THEN f.friend_id ELSE f.user_id END
        WHERE f.user_id = $1 OR f.friend_id = $1
        ORDER BY f.created_at DESC`,
      [req.user.id]
    );
    const online = new Set();
    wss.clients.forEach(c => { if (c.userId && c.readyState === 1) online.add(c.userId); });
    const friends = [];
    const incoming = [];
    const outgoing = [];
    for (const r of rows) {
      const item = { id: r.id, userId: r.other_id, username: r.other_username, online: online.has(r.other_id), isAdmin: !!r.other_is_admin, donor: !!r.other_donor };
      if (r.status === 'accepted') friends.push(item);
      else if (r.friend_id === req.user.id) incoming.push(item);
      else outgoing.push(item);
    }
    res.json({ friends, incoming, outgoing });
  } catch (e) {
    console.error('[friends]', e.message);
    res.status(500).json({ error: 'Could not load friends' });
  }
});

app.post('/api/friends/request', dbReady, auth, async (req, res) => {
  try {
    const username = String((req.body && req.body.username) || '').trim();
    if (!username) return res.status(400).json({ error: 'Enter a username' });
    const target = await pool.query('SELECT id FROM users WHERE lower(username) = lower($1)', [username]);
    if (!target.rowCount) return res.status(404).json({ error: 'No player with that username' });
    const tid = target.rows[0].id;
    if (tid === req.user.id) return res.status(400).json({ error: 'You cannot friend yourself' });
    const existing = await pool.query(
      'SELECT * FROM friendships WHERE (user_id = $1 AND friend_id = $2) OR (user_id = $2 AND friend_id = $1)',
      [req.user.id, tid]
    );
    if (existing.rowCount) return res.status(409).json({ error: 'A request or friendship already exists' });
    await pool.query(
      "INSERT INTO friendships (user_id, friend_id, status) VALUES ($1, $2, 'pending')",
      [req.user.id, tid]
    );
    res.json({ ok: true });
  } catch (e) {
    console.error('[friend request]', e.message);
    res.status(500).json({ error: 'Could not send request' });
  }
});

app.post('/api/friends/:id/accept', dbReady, auth, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const r = await pool.query(
      "UPDATE friendships SET status = 'accepted' WHERE id = $1 AND friend_id = $2 AND status = 'pending' RETURNING id",
      [id, req.user.id]
    );
    if (!r.rowCount) return res.status(404).json({ error: 'Request not found' });
    res.json({ ok: true });
  } catch (e) {
    console.error('[friend accept]', e.message);
    res.status(500).json({ error: 'Could not accept request' });
  }
});

app.delete('/api/friends/:id', dbReady, auth, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await pool.query(
      'DELETE FROM friendships WHERE id = $1 AND (user_id = $2 OR friend_id = $2)',
      [id, req.user.id]
    );
    res.json({ ok: true });
  } catch (e) {
    console.error('[friend delete]', e.message);
    res.status(500).json({ error: 'Could not remove friend' });
  }
});

/* ---------------------------------------------------------------
 * Profiles (public player pages)
 * ------------------------------------------------------------- */
// Search players by username. Returns a small public summary only.
app.get('/api/profiles/search', dbReady, auth, async (req, res) => {
  try {
    const q = String((req.query && req.query.q) || '').trim();
    if (!q) return res.json({ players: [] });
    const like = '%' + q.replace(/[\\%_]/g, m => '\\' + m) + '%';
    const { rows } = await pool.query(
      'SELECT id, username FROM users WHERE username ILIKE $1 AND id <> $2 ORDER BY username ASC LIMIT 20',
      [like, req.user.id]
    );
    const online = new Set();
    wss.clients.forEach(c => { if (c.userId && c.readyState === 1) online.add(c.userId); });
    res.json({ players: rows.map(r => ({ id: r.id, username: r.username, online: online.has(r.id) })) });
  } catch (e) {
    console.error('[profile search]', e.message);
    res.status(500).json({ error: 'Could not search players' });
  }
});

// Public profile for a single player, plus this viewer's friendship status.
app.get('/api/profiles/:username', dbReady, auth, async (req, res) => {
  try {
    const username = String(req.params.username || '').trim();
    if (!username) return res.status(400).json({ error: 'Username required' });
    const { rows } = await pool.query(
      `SELECT u.id, u.username, u.created_at, u.is_admin,
              p.level, p.rebirths, p.money, p.counts, p.stats, p.achievements,
              p.breaches, p.wz_wins, p.wz_losses
         FROM users u LEFT JOIN player_state p ON p.user_id = u.id
        WHERE lower(u.username) = lower($1)`,
      [username]
    );
    if (!rows[0]) return res.status(404).json({ error: 'No player with that username' });
    const r = rows[0];
    const counts = r.counts && typeof r.counts === 'object' ? r.counts : {};
    const stats = r.stats && typeof r.stats === 'object' ? r.stats : {};
    const achievements = Array.isArray(r.achievements) ? r.achievements : [];
    const donor = await pool.query('SELECT 1 FROM store_purchases WHERE user_id = $1 LIMIT 1', [r.id]);

    let status = 'none';
    let friendshipId = null;
    if (r.id !== req.user.id) {
      const f = await pool.query(
        'SELECT id, status, friend_id FROM friendships WHERE (user_id = $1 AND friend_id = $2) OR (user_id = $2 AND friend_id = $1) LIMIT 1',
        [req.user.id, r.id]
      );
      if (f.rowCount) {
        const row = f.rows[0];
        friendshipId = row.id;
        if (row.status === 'accepted') status = 'friends';
        else status = row.friend_id === req.user.id ? 'incoming' : 'outgoing';
      }
    }

    const online = new Set();
    wss.clients.forEach(c => { if (c.userId && c.readyState === 1) online.add(c.userId); });
    res.json({
      profile: {
        username: r.username,
        self: r.id === req.user.id,
        online: online.has(r.id),
        isAdmin: !!r.is_admin,
        donor: donor.rowCount > 0,
        money: Number(r.money || 0),
        level: Number(r.level || 1),
        rebirths: Number(r.rebirths || 0),
        itemKinds: Object.keys(counts).length,
        itemTotal: Object.keys(counts).reduce((s, k) => s + Number(counts[k] || 0), 0),
        generated: Number(stats.ig || 0),
        trades: Number(stats.trades || 0),
        achievements: achievements.length,
        breaches: Number(r.breaches || 0),
        wzWins: Number(r.wz_wins || 0),
        wzLosses: Number(r.wz_losses || 0),
        joined: r.created_at ? new Date(r.created_at).getTime() : 0
      },
      relationship: { status, id: friendshipId }
    });
  } catch (e) {
    console.error('[profile]', e.message);
    res.status(500).json({ error: 'Could not load profile' });
  }
});

/* ---------------------------------------------------------------
 * Admin (restricted to username 'knowkey')
 * ------------------------------------------------------------- */
// Send a global announcement to every connected player's screen.
app.post('/api/admin/announce', dbReady, auth, isAdmin, (req, res) => {
  const text = String((req.body && req.body.text) || '').trim().slice(0, 240);
  if (!text) return res.status(400).json({ error: 'Message required' });
  broadcastAll({ type: 'announce', text: filterBad(text) });
  res.json({ ok: true });
});

app.post('/api/admin/set-money', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  const amount = clampInt(req.body && req.body.amount, -1000000000000, 1000000000000, 0);
  if (!username) return res.status(400).json({ error: 'Username required' });
  const client = await pool.connect();
  try {
    const u = await client.query('SELECT id FROM users WHERE lower(username) = lower($1)', [username]);
    if (!u.rowCount) { client.release(); return res.status(404).json({ error: 'User not found' }); }
    const id = u.rows[0].id;
    await client.query('BEGIN');
    const st = await stateForUpdate(client, id);
    const money = Number(st.money || 0) + amount;
    await client.query('UPDATE player_state SET money = $2, updated_at = NOW() WHERE user_id = $1', [id, money]);
    await client.query('COMMIT');
    client.release();
    res.json({ ok: true, money });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    client.release();
    console.error('[admin set-money]', e.message);
    res.status(500).json({ error: 'Could not set money' });
  }
});

app.post('/api/admin/set-level', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  let level = clampInt(req.body && req.body.level, 1, MAX_LEVEL, 1);
  if (!username) return res.status(400).json({ error: 'Username required' });
  const client = await pool.connect();
  try {
    const u = await client.query('SELECT id FROM users WHERE lower(username) = lower($1)', [username]);
    if (!u.rowCount) { client.release(); return res.status(404).json({ error: 'User not found' }); }
    const id = u.rows[0].id;
    await client.query('BEGIN');
    await stateForUpdate(client, id);
    await client.query('UPDATE player_state SET level = $2, updated_at = NOW() WHERE user_id = $1', [id, level]);
    await client.query('COMMIT');
    client.release();
    res.json({ ok: true, level });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    client.release();
    console.error('[admin set-level]', e.message);
    res.status(500).json({ error: 'Could not set level' });
  }
});

app.post('/api/admin/clear-items', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  if (!username) return res.status(400).json({ error: 'Username required' });
  const client = await pool.connect();
  try {
    const u = await client.query('SELECT id FROM users WHERE lower(username) = lower($1)', [username]);
    if (!u.rowCount) { client.release(); return res.status(404).json({ error: 'User not found' }); }
    const id = u.rows[0].id;
    await client.query('BEGIN');
    await stateForUpdate(client, id);
    await client.query('UPDATE player_state SET counts = $2, updated_at = NOW() WHERE user_id = $1', [id, JSON.stringify({})]);
    await client.query('COMMIT');
    client.release();
    res.json({ ok: true });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    client.release();
    console.error('[admin clear-items]', e.message);
    res.status(500).json({ error: 'Could not clear items' });
  }
});

app.post('/api/admin/reset-progress', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  if (!username) return res.status(400).json({ error: 'Username required' });
  const client = await pool.connect();
  try {
    const u = await client.query('SELECT id FROM users WHERE lower(username) = lower($1)', [username]);
    if (!u.rowCount) { client.release(); return res.status(404).json({ error: 'User not found' }); }
    const id = u.rows[0].id;
    await client.query('BEGIN');
    await stateForUpdate(client, id);
    await client.query('UPDATE player_state SET money = $2, level = 1, counts = $3, stats = $4, achievements = $5, shield_until = NULL, tutorial_done = FALSE, updated_at = NOW() WHERE user_id = $1',
      [id, STARTER_MONEY, JSON.stringify({}), JSON.stringify(defaultStats()), JSON.stringify([])]);
    await client.query('COMMIT');
    client.release();
    res.json({ ok: true });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    client.release();
    console.error('[admin reset]', e.message);
    res.status(500).json({ error: 'Could not reset progress' });
  }
});

app.post('/api/admin/give-item', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  const item = String((req.body && req.body.item) || '').trim();
  const mutation = req.body && req.body.mutation ? String(req.body.mutation).trim().toLowerCase() : null;
  const quantity = clampInt(req.body && req.body.quantity, 1, 1000000, 1);
  if (!username) return res.status(400).json({ error: 'Username required' });
  if (!item) return res.status(400).json({ error: 'Item required' });
  let mutObj = null;
  if (mutation) {
    if (MUT_BY_ID[mutation]) mutObj = { id: mutation };
    else return res.status(400).json({ error: 'Invalid mutation' });
  }
  const base = baseName(item) || item;
  if (ITEM_RARITY[base] == null) return res.status(400).json({ error: 'Unknown item' });
  const key = makeKey(item, mutObj);
  const client = await pool.connect();
  try {
    const u = await client.query('SELECT id FROM users WHERE lower(username) = lower($1)', [username]);
    if (!u.rowCount) { client.release(); return res.status(404).json({ error: 'User not found' }); }
    const id = u.rows[0].id;
    await client.query('BEGIN');
    const st = await stateForUpdate(client, id);
    const counts = Object.assign({}, st.counts || {});
    counts[key] = Number(counts[key] || 0) + quantity;
    await client.query('UPDATE player_state SET counts = $2, updated_at = NOW() WHERE user_id = $1', [id, JSON.stringify(counts)]);
    await client.query('COMMIT');
    client.release();
    notifyUser(id, { type: 'adminGift', text: 'You received ' + quantity + 'x ' + item + (mutObj ? ' (' + mutObj.id + ')' : '') });
    res.json({ ok: true });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    client.release();
    console.error('[admin give-item]', e.message);
    res.status(500).json({ error: 'Could not give item' });
  }
});

app.post('/api/admin/remove-item', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  const item = String((req.body && req.body.item) || '').trim();
  const quantity = clampInt(req.body && req.body.quantity, 1, 1000000, 1);
  if (!username) return res.status(400).json({ error: 'Username required' });
  if (!item) return res.status(400).json({ error: 'Item required' });
  const base = baseName(item) || item;
  if (ITEM_RARITY[base] == null) return res.status(400).json({ error: 'Unknown item' });
  const key = makeKey(item, null);
  const client = await pool.connect();
  try {
    const u = await client.query('SELECT id FROM users WHERE lower(username) = lower($1)', [username]);
    if (!u.rowCount) { client.release(); return res.status(404).json({ error: 'User not found' }); }
    const id = u.rows[0].id;
    await client.query('BEGIN');
    const st = await stateForUpdate(client, id);
    const counts = Object.assign({}, st.counts || {});
    const current = Number(counts[key] || 0);
    if (current < quantity) {
      await client.query('ROLLBACK');
      client.release();
      return res.status(400).json({ error: 'User does not have enough of this item' });
    }
    counts[key] = current - quantity;
    if (counts[key] === 0) delete counts[key];
    await client.query('UPDATE player_state SET counts = $2, updated_at = NOW() WHERE user_id = $1', [id, JSON.stringify(counts)]);
    await client.query('COMMIT');
    client.release();
    res.json({ ok: true });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    client.release();
    console.error('[admin remove-item]', e.message);
    res.status(500).json({ error: 'Could not remove item' });
  }
});

app.post('/api/admin/remove-mutation', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  const item = String((req.body && req.body.item) || '').trim();
  const mutation = req.body && req.body.mutation ? String(req.body.mutation).trim().toLowerCase() : null;
  const quantity = clampInt(req.body && req.body.quantity, 1, 1000000, 1);
  if (!username) return res.status(400).json({ error: 'Username required' });
  if (!item) return res.status(400).json({ error: 'Item required' });
  if (!mutation) return res.status(400).json({ error: 'Mutation required' });
  if (!MUT_BY_ID[mutation]) return res.status(400).json({ error: 'Invalid mutation' });
  const base = baseName(item) || item;
  if (ITEM_RARITY[base] == null) return res.status(400).json({ error: 'Unknown item' });
  const mutatedKey = makeKey(item, { id: mutation });
  const client = await pool.connect();
  try {
    const u = await client.query('SELECT id FROM users WHERE lower(username) = lower($1)', [username]);
    if (!u.rowCount) { client.release(); return res.status(404).json({ error: 'User not found' }); }
    const id = u.rows[0].id;
    await client.query('BEGIN');
    const st = await stateForUpdate(client, id);
    const counts = Object.assign({}, st.counts || {});
    const mutatedCount = Number(counts[mutatedKey] || 0);
    if (mutatedCount < quantity) {
      await client.query('ROLLBACK');
      client.release();
      return res.status(400).json({ error: 'User does not have enough of this mutated item' });
    }
    counts[mutatedKey] = mutatedCount - quantity;
    if (counts[mutatedKey] === 0) delete counts[mutatedKey];
    const baseKey = makeKey(item, null);
    counts[baseKey] = Number(counts[baseKey] || 0) + quantity;
    await client.query('UPDATE player_state SET counts = $2, updated_at = NOW() WHERE user_id = $1', [id, JSON.stringify(counts)]);
    await client.query('COMMIT');
    client.release();
    res.json({ ok: true });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    client.release();
    console.error('[admin remove-mutation]', e.message);
    res.status(500).json({ error: 'Could not remove mutation' });
  }
});

app.post('/api/admin/kick', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  if (!username) return res.status(400).json({ error: 'Username required' });
  const { rows } = await pool.query('SELECT id, username FROM users WHERE lower(username) = lower($1)', [username]);
  if (!rows[0]) return res.status(404).json({ error: 'User not found' });
  const uid = rows[0].id;
  if (rows[0].username.toLowerCase() === 'knowkey') return res.status(400).json({ error: 'You cannot kick the owner' });
  removeFromWorld(uid);
  let onlineOff = false;
  wss.clients.forEach(c => {
    if (c.userId === uid) { onlineOff = true; try { c.close(4004, 'kicked'); } catch (e) {} }
  });
  res.json({ ok: true, offSocket: onlineOff });
});

app.post('/api/admin/give-all', dbReady, auth, isAdmin, async (req, res) => {
  const item = String((req.body && req.body.item) || '').trim();
  const mutation = req.body && req.body.mutation ? String(req.body.mutation).trim().toLowerCase() : null;
  const quantity = clampInt(req.body && req.body.quantity, 1, 1000000, 1);
  const scope = String((req.body && req.body.scope) || 'all').toLowerCase() === 'online' ? 'online' : 'all';
  if (!item) return res.status(400).json({ error: 'Item required' });
  let mutObj = null;
  if (mutation) {
    if (MUT_BY_ID[mutation]) mutObj = { id: mutation };
    else return res.status(400).json({ error: 'Invalid mutation' });
  }
  const base = baseName(item) || item;
  if (ITEM_RARITY[base] == null) return res.status(400).json({ error: 'Unknown item' });
  const key = makeKey(item, mutObj);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query('SELECT user_id, counts FROM player_state');
    const onlineIds = new Set();
    wss.clients.forEach(c => { if (c.userId && c.readyState === 1) onlineIds.add(c.userId); });
    const targets = scope === 'online'
      ? rows.filter(row => onlineIds.has(row.user_id))
      : rows;
    let updated = 0;
    for (const row of targets) {
      const counts = Object.assign({}, row.counts || {});
      counts[key] = Number(counts[key] || 0) + quantity;
      await client.query('UPDATE player_state SET counts = $2, updated_at = NOW() WHERE user_id = $1', [row.user_id, JSON.stringify(counts)]);
      updated++;
    }
    await client.query('COMMIT');
    client.release();
    const label = mutation ? item + ' (' + mutation + ')' : item;
    for (const row of targets) {
      notifyUser(row.user_id, { type: 'adminGift', text: 'You received ' + quantity + 'x ' + label });
    }
    res.json({ ok: true, updated, scope });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    client.release();
    console.error('[admin give-all]', e.message);
    res.status(500).json({ error: 'Could not give item to all users' });
  }
});

// Ban / unban toggle. Banning kicks the player out of the world and their sockets.
app.post('/api/admin/ban', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  const minutes = clampInt(req.body && req.body.minutes, 1, 525600, 1440);
  const permanent = !!(req.body && req.body.permanent);
  if (!username) return res.status(400).json({ error: 'Username required' });
  const { rows } = await pool.query('SELECT id, username, banned_until FROM users WHERE lower(username) = lower($1)', [username]);
  if (!rows[0]) return res.status(404).json({ error: 'User not found' });
  const uid = rows[0].id;
  if (rows[0].username.toLowerCase() === 'knowkey') return res.status(400).json({ error: 'You cannot ban the owner' });
  const active = !!(rows[0].banned_until && new Date(rows[0].banned_until).getTime() > Date.now());
  let until = 0;
  if (active) {
    await pool.query('UPDATE users SET banned_until = NULL WHERE id = $1', [uid]);
  } else {
    until = permanent ? PERMANENT_UNTIL : Date.now() + minutes * 60000;
    await pool.query('UPDATE users SET banned_until = $2 WHERE id = $1', [uid, new Date(until)]);
    removeFromWorld(uid);
    wss.clients.forEach(c => {
      if (c.userId === uid) { try { c.close(4003, 'banned'); } catch (e) {} }
    });
  }
  banCache.set(uid, { until, at: Date.now() });
  res.json({ ok: true, banned: !active, until, permanent: !active && permanent });
});

// Mute / unmute toggle.
app.post('/api/admin/mute', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  const minutes = clampInt(req.body && req.body.minutes, 1, 525600, 10);
  const permanent = !!(req.body && req.body.permanent);
  if (!username) return res.status(400).json({ error: 'Username required' });
  const { rows } = await pool.query('SELECT id, muted_until FROM users WHERE lower(username) = lower($1)', [username]);
  if (!rows[0]) return res.status(404).json({ error: 'User not found' });
  const uid = rows[0].id;
  const active = !!(rows[0].muted_until && new Date(rows[0].muted_until).getTime() > Date.now());
  let until = 0;
  if (active) {
    await pool.query('UPDATE users SET muted_until = NULL WHERE id = $1', [uid]);
  } else {
    until = permanent ? PERMANENT_UNTIL : Date.now() + minutes * 60000;
    await pool.query('UPDATE users SET muted_until = $2 WHERE id = $1', [uid, new Date(until)]);
  }
  muteCache.set(uid, { until, at: Date.now() });
  res.json({ ok: true, muted: !active, until, permanent: !active && permanent });
});

// Guarantee next generate - sets a flag so the user's next generate is guaranteed to be a specific rarity
app.post('/api/admin/guarantee-generate', dbReady, auth, isAdmin, async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  const rarity = String((req.body && req.body.rarity) || '').trim().toLowerCase();
  const count = req.body && req.body.count ? Number(req.body.count) : null;
  
  console.log('[admin guarantee-generate] username:', username, 'rarity:', rarity, 'count:', count);
  
  if (!username) return res.status(400).json({ error: 'Username required' });
  if (!rarity) return res.status(400).json({ error: 'Rarity required' });
  const validRarities = RARITIES.map(r => r.key);
  if (!validRarities.includes(rarity)) return res.status(400).json({ error: 'Invalid rarity' });
  
  const client = await pool.connect();
  try {
    if (username.toLowerCase() === 'all') {
      // Set guarantee for ALL players
      await client.query('UPDATE player_state SET guarantee_rarity = $1, updated_at = NOW()', [rarity]);
      const { rows } = await client.query('SELECT COUNT(*) as count FROM player_state');
      const affected = rows[0] ? Number(rows[0].count) : 0;
      client.release();
      console.log('[admin guarantee-generate] Set guarantee for ALL players:', affected);
      res.json({ ok: true, rarity, affected });
    } else if (username.toLowerCase() === 'random') {
      // Set guarantee for N random players
      if (!count || count < 1) {
        client.release();
        return res.status(400).json({ error: 'Count required for random mode (got: ' + count + ')' });
      }
      const { rows } = await client.query(
        'SELECT user_id FROM player_state ORDER BY RANDOM() LIMIT $1',
        [count]
      );
      if (!rows.length) {
        client.release();
        return res.status(404).json({ error: 'No players found' });
      }
      const userIds = rows.map(r => r.user_id);
      await client.query(
        'UPDATE player_state SET guarantee_rarity = $1, updated_at = NOW() WHERE user_id = ANY($2)',
        [rarity, userIds]
      );
      
      console.log('[admin guarantee-generate] Set guarantee for', userIds.length, 'random players:', userIds);
      
      // Notify the selected players
      for (const uid of userIds) {
        notifyUser(uid, { 
          type: 'adminGift', 
          text: 'You were randomly selected! Your next item will be ' + rarity.toUpperCase() + '! 🎉' 
        });
      }
      
      client.release();
      res.json({ ok: true, rarity, affected: rows.length, players: userIds });
    } else {
      // Set guarantee for a specific player
      const u = await client.query('SELECT id FROM users WHERE lower(username) = lower($1)', [username]);
      if (!u.rowCount) { client.release(); return res.status(404).json({ error: 'User not found' }); }
      const id = u.rows[0].id;
      await client.query('UPDATE player_state SET guarantee_rarity = $2, updated_at = NOW() WHERE user_id = $1', [id, rarity]);
      client.release();
      console.log('[admin guarantee-generate] Set guarantee for user', username, 'to', rarity);
      res.json({ ok: true, rarity });
    }
  } catch (e) {
    client.release();
    console.error('[admin guarantee-generate]', e.message);
    res.status(500).json({ error: 'Could not set guarantee' });
  }
});

// Kick every connected client and force a page reload. In-memory state
// (worlds, presence, boss) is recreated fresh on the next connections.
// Also clears the worlds table so worlds are only recreated when players click play.
app.post('/api/admin/restart', dbReady, auth, isAdmin, async (req, res) => {
  res.json({ ok: true });
  const data = JSON.stringify({ type: 'restart', reason: 'Game restarted by the admin' });
  for (const c of wss.clients) {
    if (c.readyState === 1) { try { c.send(data); } catch (e) {} }
  }
  setTimeout(() => {
    for (const c of wss.clients) { try { c.close(4009, 'server restart'); } catch (e) {} }
  }, 400);

  // Clear the worlds table and reset in-memory worlds
  try {
    await pool.query('DELETE FROM worlds');
    await pool.query('DELETE FROM world_members');
    worlds.clear();
    nextWorldId = 1;
    console.log('[vaultoria] worlds table cleared on restart');
  } catch (e) {
    console.error('[vaultoria] error clearing worlds table:', e.message);
  }
});

app.post('/api/admin/warzone/refund/:id', dbReady, auth, isAdmin, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const live = [...warzoneMatches.values()].find(m => m.id === id || m.dbId === id);
  try {
    if (live) {
      if (live.state === 'lobby') wzCancelLobby(live, 'Refunded by admin');
      else await wzSettle(live, null, 'cancelled', { reason: 'Refunded by admin' }, 'refunded');
    } else {
      await wzRefundDbRow(id);
    }
    res.json({ ok: true });
  } catch (e) {
    console.error('[warzone admin refund]', e.message);
    res.status(500).json({ error: 'Could not refund match' });
  }
});
app.get('/api/leaderboard', dbReady, auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT u.id, u.username, ps.money, ps.level
         FROM users u
         JOIN player_state ps ON ps.user_id = u.id
        ORDER BY ps.money DESC
        LIMIT 100`
    );
    const count = await pool.query('SELECT COUNT(*)::int AS total FROM users');
    res.json({
      leaders: rows.map((r, i) => ({
        rank: i + 1, id: r.id, username: r.username,
        money: Number(r.money || 0), level: Number(r.level || 1),
        me: r.id === req.user.id
      })),
      total: count.rows[0] ? Number(count.rows[0].total) : rows.length
    });
  } catch (e) {
    console.error('[leaderboard]', e.message);
    res.status(500).json({ error: 'Could not load leaderboard' });
  }
});

/* ---------------------------------------------------------------
 * Daily quests
 * ------------------------------------------------------------- */
app.get('/api/daily', dbReady, auth, async (req, res) => {
  try {
    const st = await stateFor(pool, req.user.id);
    const d = dailyOf(st);
    res.json({ quests: dailyQuests(st.level), prog: d.prog, claimed: d.claimed });
  } catch (e) {
    console.error('[daily]', e.message);
    res.status(500).json({ error: 'Could not load quests' });
  }
});

app.post('/api/daily/claim', dbReady, auth, async (req, res) => {
  const id = String((req.body && req.body.id) || '');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const st = await stateForUpdate(client, req.user.id);
    const d = dailyOf(st);
    const q = dailyQuests(st.level).find(x => x.id === id);
    if (!q) { await client.query('ROLLBACK'); return res.status(400).json({ error: 'Unknown quest' }); }
    if (d.claimed.indexOf(id) !== -1) { await client.query('ROLLBACK'); return res.status(400).json({ error: 'Already claimed' }); }
    if (Number(d.prog[id] || 0) < q.target) { await client.query('ROLLBACK'); return res.status(400).json({ error: 'Quest not complete' }); }
    d.claimed.push(id);
    const money = Number(st.money || 0) + q.reward;
    await client.query(
      'UPDATE player_state SET money = $2, daily = $3, updated_at = NOW() WHERE user_id = $1',
      [req.user.id, money, JSON.stringify(d)]
    );
    await client.query('COMMIT');
    const fresh = await stateFor(pool, req.user.id);
    res.json({ ok: true, reward: q.reward, state: publicState(fresh), daily: { quests: dailyQuests(st.level), prog: d.prog, claimed: d.claimed } });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[daily claim]', e.message);
    res.status(500).json({ error: 'Could not claim reward' });
  } finally {
    client.release();
  }
});

/* ---------------------------------------------------------------
 * World boss
 * ------------------------------------------------------------- */
app.get('/api/boss/history', dbReady, auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT b.id,
              b.name,
              TO_CHAR(b.defeated_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS defeated_date,
              COALESCE(c.damage, 0) AS damage,
              COALESCE(c.value, 0) AS value,
              COALESCE(t.total_damage, 0) AS total_damage,
              COALESCE(t.pool_total, 0) AS pool_total
         FROM bosses b
         LEFT JOIN boss_contributions c
           ON c.boss_id = b.id AND c.user_id = $1
         LEFT JOIN (
           SELECT boss_id, SUM(damage) AS total_damage, SUM(value) AS pool_total
             FROM boss_contributions
            GROUP BY boss_id
         ) t ON t.boss_id = b.id
        WHERE b.defeated_at IS NOT NULL
        ORDER BY b.id DESC
        LIMIT 20`,
      [req.user.id]
    );
    const history = rows.map(r => {
      const damage = Number(r.damage) || 0;
      const totalDamage = Number(r.total_damage) || 0;
      const poolTotal = Number(r.pool_total) || 0;
      return {
        id: Number(r.id),
        name: r.name,
        defeatedDate: r.defeated_date,
        damage: damage,
        value: Number(r.value) || 0,
        poolValue: poolTotal,
        payout: totalDamage > 0 ? Math.floor(poolTotal * BOSS_BONUS * damage / totalDamage) : 0
      };
    });
    res.json({ history: history, bonus: BOSS_BONUS });
  } catch (e) {
    console.error('[boss history]', e.message);
    res.status(500).json({ error: 'Could not load boss history' });
  }
});
app.get('/api/boss', dbReady, auth, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const boss = await ensureBoss(client);
    const { rows } = await client.query(
      `SELECT c.user_id, u.username, c.damage, c.value
         FROM boss_contributions c
         JOIN users u ON u.id = c.user_id
        WHERE c.boss_id = $1
        ORDER BY c.damage DESC
        LIMIT 50`,
      [boss.id]
    );
    await client.query('COMMIT');
    const totalDamage = rows.reduce((a, r) => a + Number(r.damage), 0) || 0;
    const poolTotal = rows.reduce((a, r) => a + Number(r.value), 0);
    let you = null;
    const contributions = rows.map(r => {
      const share = totalDamage ? Number(r.damage) / totalDamage : 0;
      const payout = Math.floor(poolTotal * BOSS_BONUS * share);
      if (Number(r.user_id) === Number(req.user.id)) {
        you = { damage: Number(r.damage), value: Number(r.value), share, payout };
      }
      return { username: r.username, damage: Number(r.damage), value: Number(r.value), share, payout };
    });
    res.json({
      boss: { id: boss.id, name: boss.name, hp: Number(boss.hp), maxHp: Number(boss.max_hp), poolValue: Number(boss.pool_value), bonus: BOSS_BONUS },
      contributions, you, totalDamage
    });
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    console.error('[boss]', e.message);
    res.status(500).json({ error: 'Could not load boss' });
  } finally {
    client.release();
  }
});

/* ---------------------------------------------------------------
 * Static hosting + health
 * ------------------------------------------------------------- */
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use(express.static(path.join(__dirname, 'assets')));
app.get('/healthz', (req, res) => res.json({ ok: true, db: !!DATABASE_URL }));
app.get('/store', (req, res) => res.sendFile(path.join(__dirname, 'store.html')));
app.get(['/servers', '/profiles', '/settings', '/customize', '/event', '/admin'], (req, res) =>
  res.sendFile(path.join(__dirname, 'panel.html')));
const INDEX_HTML = path.join(__dirname, 'index.html');
const LEGACY_INDEX_HTML = path.join(__dirname, 'index.legacy.html');
function indexFor(req) {
  const force = String((req.query && req.query.legacy) || '').toLowerCase();
  if (force === '1' || force === 'true' || force === 'yes') return LEGACY_INDEX_HTML;
  const ua = req.headers['user-agent'] || '';
  const match = ua.match(/Android\s+(\d+)(?:\.(\d+))?(?:\.(\d+))?/i);
  if (match && parseInt(match[1], 10) < 5) return LEGACY_INDEX_HTML;
  return INDEX_HTML;
}
app.get('/legacy', (req, res) => res.sendFile(LEGACY_INDEX_HTML));
app.get('/', (req, res) => res.sendFile(indexFor(req)));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found' });
  res.sendFile(indexFor(req));
});

/* ---------------------------------------------------------------
 * WebSocket presence
 * ------------------------------------------------------------- */
const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });
const presence = new Map(); // serverId -> Map<userId, {ws, x, y, zone, moveBudget, lastMoveAt}>

// Lightweight per-socket flood guard for inbound websocket messages. A normal
// client sends a move/input roughly every 70ms (~14/s), so this only trips on
// abuse (e.g. a scripted client spamming thousands of packets a second).
const WS_MSG_PER_SEC = 80;
const WS_MSG_BURST = 160;
function allowWsMessage(ws) {
  const now = Date.now();
  if (ws.msgBudget == null) { ws.msgBudget = WS_MSG_BURST; ws.msgRefillAt = now; }
  const elapsed = (now - ws.msgRefillAt) / 1000;
  ws.msgRefillAt = now;
  ws.msgBudget = Math.min(WS_MSG_BURST, ws.msgBudget + elapsed * WS_MSG_PER_SEC);
  if (ws.msgBudget < 1) return false;
  ws.msgBudget -= 1;
  return true;
}

function roomOf(serverId) {
  if (!presence.has(serverId)) presence.set(serverId, new Map());
  return presence.get(serverId);
}

function broadcast(serverId, obj, exceptId) {
  const room = presence.get(serverId);
  if (!room) return;
  const data = JSON.stringify(obj);
  for (const [uid, entry] of room) {
    if (exceptId && uid === exceptId) continue;
    if (entry.ws && entry.ws.readyState === 1) entry.ws.send(data);
  }
}

// Send a message to every connected socket (used for the global boss).
function broadcastAll(obj) {
  const data = JSON.stringify(obj);
  wss.clients.forEach(c => { if (c.readyState === 1) c.send(data); });
}

// Send a message to every socket owned by a single user.
function notifyUser(uid, obj) {
  const data = JSON.stringify(obj);
  wss.clients.forEach(c => {
    if (c.userId === uid && c.readyState === 1) { try { c.send(data); } catch (e) {} }
  });
}

// Throttle live boss HP updates so a busy server doesn't flood clients.
let lastBossBcast = 0;
function maybeBossBroadcast(boss) {
  const now = Date.now();
  if (now - lastBossBcast < 1500) return;
  lastBossBcast = now;
  broadcastAll({ type: 'boss', boss });
}

async function broadcastMembers(serverId) {
  if (!DATABASE_URL) { broadcast(serverId, { type: 'members', members: [] }); return; }
  const w = worlds.get(serverId);
  const room = presence.get(serverId) || new Map();
  if (!w) { broadcast(serverId, { type: 'members', members: [] }); return; }
  try {
    const ids = [...w.members.keys()];
    const byId = new Map();
    if (ids.length) {
      const { rows } = await pool.query(
        `SELECT u.id, u.username, ps.money, ps.level, ps.shield_until, ps.custom_color, ps.custom_trail, ps.custom_glow
           FROM users u
           LEFT JOIN player_state ps ON ps.user_id = u.id
          WHERE u.id = ANY($1::int[])`,
        [ids]
      );
      for (const r of rows) byId.set(r.id, r);
    }
    broadcast(serverId, {
      type: 'members',
      members: [...w.members.entries()].map(([id, slot]) => {
        const r = byId.get(id) || {};
        const c = room.get(id);
        return {
          id,
          username: r.username || '?',
          slot,
          money: Number(r.money || 0),
          level: Number(r.level || 1),
          online: !!c,
          shielded: !!(r.shield_until && new Date(r.shield_until).getTime() > Date.now()),
          shieldUntil: r.shield_until ? new Date(r.shield_until).getTime() : 0,
          x: c ? c.x : null,
          y: c ? c.y : null,
          zone: c ? c.zone : 'world',
          customColor: r.custom_color || '47',
          customTrail: r.custom_trail || 'none',
          customGlow: r.custom_glow || 'none'
        };
      })
    });
  } catch (e) {
    console.error('[broadcastMembers]', e.message);
  }
}

/* ---------------------------------------------------------------
 * Battle Pass playtime tracking
 * A keeper earns Battle Pass XP while holding a live in-game socket.
 * We accrue to memory and flush to the DB periodically (and on the
 * last socket closing) so progress is not lost between saves.
 * ------------------------------------------------------------- */
const BP_MS_PER_XP = 60000 / battlepass.XP_PER_MINUTE; // 6000ms per XP at 10 XP/min
const bpOnline = new Map(); // userId -> { sockets, last, carryMs, pending }

function bpStartSession(userId) {
  let rec = bpOnline.get(userId);
  if (!rec) {
    rec = { sockets: 0, last: Date.now(), carryMs: 0, pending: 0 };
    bpOnline.set(userId, rec);
  }
  rec.sockets += 1;
  rec.last = Date.now();
}

function bpAccrue(rec) {
  const now = Date.now();
  const elapsed = Math.max(0, now - rec.last);
  rec.last = now;
  rec.carryMs += elapsed;
  const xp = Math.floor(rec.carryMs / BP_MS_PER_XP);
  if (xp > 0) {
    rec.carryMs -= xp * BP_MS_PER_XP;
    rec.pending += xp;
  }
}

function bpFlush(userId, rec) {
  if (!DATABASE_URL || !rec || !rec.pending) return;
  const xp = rec.pending;
  rec.pending = 0;
  pool.query(
    'UPDATE player_state SET bp_xp = bp_xp + $2, updated_at = NOW() WHERE user_id = $1',
    [userId, xp]
  ).catch(e => {
    rec.pending += xp;
    console.error('[battlepass] xp flush:', e.message);
  });
}

function bpEndSession(userId) {
  const rec = bpOnline.get(userId);
  if (!rec) return;
  rec.sockets -= 1;
  if (rec.sockets > 0) return;
  bpAccrue(rec);
  bpOnline.delete(userId);
  bpFlush(userId, rec);
}

setInterval(() => {
  if (!DATABASE_URL) return;
  for (const [userId, rec] of bpOnline) {
    bpAccrue(rec);
    bpFlush(userId, rec);
  }
}, 20000);

/* ---------------------------------------------------------------
 * Admin spectating
 * An admin can watch one player's position and which panel they have
 * open. No pixels are streamed; players send small 'ui' updates.
 * ------------------------------------------------------------- */
function spectatePush(adminWs) {
  if (!adminWs.spectating || adminWs.readyState !== 1) return;
  const target = socketOfUserGlobal(adminWs.spectating);
  if (!target) {
    adminWs.send(JSON.stringify({ type: 'spectate', online: false, userId: adminWs.spectating }));
    return;
  }
  const entry = presence.get(target.serverId)?.get(target.userId);
  const ui = target.ui || { panel: 'world', detail: '', since: 0 };
  adminWs.send(JSON.stringify({
    type: 'spectate', online: true, userId: target.userId, username: target.username,
    worldId: target.serverId, x: entry ? Math.round(entry.x) : null, y: entry ? Math.round(entry.y) : null,
    zone: entry ? entry.zone : 'world', panel: ui.panel, detail: ui.detail, since: ui.since
  }));
}
setInterval(() => {
  wss.clients.forEach(c => { if (c.spectating) { try { spectatePush(c); } catch (e) {} } });
}, 400);

wss.on('connection', (ws, req) => {
  let user;
  try {
    const url = new URL(req.url, 'http://localhost');
    user = jwt.verify(url.searchParams.get('token') || '', JWT_SECRET);
  } catch (e) {
    ws.close(4001, 'bad token');
    return;
  }

  const start = bannedUntil => {
    if (bannedUntil > Date.now()) {
      ws.close(4003, 'banned');
      return;
    }

    ws.userId = user.id;
    ws.username = user.username;
    ws.serverId = null;
    ws.isAlive = true;
    // Only count playtime while the socket is still open (the ban check above
    // is async and the client may have disconnected before it resolved).
    if (ws.readyState === 1) bpStartSession(user.id);

    // Check if user is already online (globally) - if so, reload the old tab
    const existingSocket = socketOfUserGlobal(user.id);
    if (existingSocket && existingSocket !== ws && existingSocket.readyState === 1) {
      try {
        existingSocket.send(JSON.stringify({ type: 'reload' }));
        existingSocket.close();
      } catch (e) {}
    }

    ws.on('pong', () => { ws.isAlive = true; });

    ws.on('message', async raw => {
      if (!allowWsMessage(ws)) return;
      let msg;
      try { msg = JSON.parse(raw); } catch (e) { return; }

      if (msg.type === 'join') {
        const sid = parseInt(msg.serverId, 10);
        if (!Number.isFinite(sid)) return;
        const w = worlds.get(sid);
        if (!w || !w.members.has(user.id)) {
          ws.send(JSON.stringify({ type: 'error', error: 'You are not a member of that world' }));
          return;
        }
        if (ws.serverId && ws.serverId !== sid) {
          const old = presence.get(ws.serverId);
          if (old) old.delete(user.id);
        }
        ws.serverId = sid;
        ws.slot = w.members.get(user.id);
        const room = roomOf(sid);
        const seed = moveGuard.clampToWorld(Number(msg.x), Number(msg.y));
        room.set(user.id, {
          ws, x: seed.x, y: seed.y, zone: 'world',
          moveBudget: moveGuard.MAX_BURST, lastMoveAt: Date.now()
        });
        await broadcastMembers(sid);
        return;
      }

      if (!ws.serverId) return;

      if (msg.type === 'warzoneEnter') {
        const id = parseInt(msg.matchId, 10);
        const m = warzoneMatches.get(id);
        const role = wzRole(m, user.id);
        if (!m || !role || (m.state !== 'lobby' && m.state !== 'fighting')) {
          ws.send(JSON.stringify({ type: 'warzoneCancelled', matchId: id, reason: 'Match no longer available' }));
          return;
        }
        ws.warzoneId = id;
        const p = m[role];
        if (p.disconnectedAt) {
          if (p.graceTimer) { clearTimeout(p.graceTimer); p.graceTimer = null; }
          p.disconnectedAt = 0;
          pushTo(wzOther(m, p).userId, { type: 'warzoneOpponentReconnected', matchId: id });
        }
        ws.send(JSON.stringify({
          type: m.state === 'fighting' ? 'warzoneResume' : 'warzoneLobby',
          match: wzPublic(m, user.id)
        }));
        return;
      }

      if (msg.type === 'warzoneInput') {
        const m = warzoneMatches.get(ws.warzoneId);
        const role = wzRole(m, user.id);
        if (!m || m.state !== 'fighting' || !role || m[role].disconnectedAt) return;
        const p = m[role];
        if (msg.attack) p.attackQueued = true;
        const now = Date.now();
        if (now - p.lastInputAt < warzone.INPUT_MIN_GAP_MS) return;
        p.lastInputAt = now;
        p.ix = clampNum(msg.ix, -1, 1, 0);
        p.iy = clampNum(msg.iy, -1, 1, 0);
        p.facing = warzone.facingFromInput(p.ix, p.iy, p.facing);
        return;
      }

      if (msg.type === 'warzoneLeave') {
        const m = warzoneMatches.get(ws.warzoneId);
        const role = wzRole(m, user.id);
        if (!m || !role) { ws.warzoneId = null; return; }
        if (m.state === 'lobby') {
          wzCancelLobby(m, user.username + ' left the lobby');
        } else if (m.state === 'fighting') {
          const winner = wzOther(m, m[role]);
          wzSettle(m, winner === m.a ? 'a' : 'b', 'forfeit', {
            reason: user.username + ' forfeited', hpA: m.a.hp, hpB: m.b.hp,
            durationMs: Date.now() - m.startedAt
          });
        }
        ws.warzoneId = null;
        return;
      }

      if (msg.type === 'move') {
        const entry = presence.get(ws.serverId)?.get(user.id);
        if (!entry) return;
        const now = Date.now();
        const dtSec = (now - (entry.lastMoveAt || now)) / 1000;
        entry.lastMoveAt = now;
        // Validate before storing AND before broadcasting, so a hacked client
        // can't teleport or speed across every other player's screen either.
        const r = moveGuard.step(
          { x: entry.x, y: entry.y },
          { x: msg.x, y: msg.y },
          entry.moveBudget,
          dtSec
        );
        entry.x = r.x;
        entry.y = r.y;
        entry.moveBudget = r.budget;
        entry.zone = typeof msg.zone === 'string' ? msg.zone.slice(0, 12) : 'world';
        broadcast(ws.serverId, {
          type: 'move', id: user.id, x: r.x, y: r.y,
          zone: typeof msg.zone === 'string' ? msg.zone : 'world',
          moving: !!msg.moving,
          facing: msg.facing || { x: 1, y: 0 }
        }, user.id);
        return;
      }

      if (msg.type === 'ui') {
        // What panel the player has open (for admin spectating only).
        ws.ui = {
          panel: String(msg.panel || 'world').slice(0, 24),
          detail: String(msg.detail || '').slice(0, 40),
          since: Date.now()
        };
        return;
      }

      if (msg.type === 'spectateStart') {
        if (!(user.isAdmin && user.username === 'knowkey')) return;
        ws.spectating = parseInt(msg.userId, 10) || null;
        spectatePush(ws);
        return;
      }

      if (msg.type === 'spectateStop') {
        ws.spectating = null;
        return;
      }

      if (msg.type === 'say') {
        let text = String(msg.text || '').trim().slice(0, 140);
        if (!text) return;
        if (DATABASE_URL) {
          const muted = await cachedUntil(muteCache, user.id, 'muted_until');
          if (muted > Date.now()) {
            ws.send(JSON.stringify({ type: 'sayDenied', reason: 'You are muted by an admin' }));
            return;
          }
          const last = lastChat.get(user.id) || 0;
          if (Date.now() - last < 1500) {
            ws.send(JSON.stringify({ type: 'sayDenied', reason: 'Slow down' }));
            return;
          }
          lastChat.set(user.id, Date.now());
        }
        broadcast(ws.serverId, { type: 'say', id: user.id, name: user.username, text: filterBad(text) });
      }
    });

    ws.on('close', () => {
      bpEndSession(user.id);
      const sid = ws.serverId;
      if (sid) {
        const room = presence.get(sid);
        const entry = room && room.get(user.id);
        // A replaced tab may close after its new socket has already joined.
        if (entry && entry.ws === ws) room.delete(user.id);
      }

      const replacement = socketOfUserGlobal(user.id);
      if (!replacement) {
        // A disconnected keeper leaves the world: free their vault slot and
        // remove their avatar so the pad is empty for everyone else.
        removeFromWorld(user.id);
      } else if (sid) {
        broadcastMembers(sid).catch(() => {});
      }

      // Only cancel trades when this was the user's last live connection.
      if (!replacement) {
        for (const [id, s] of tradeSessions) {
          if (s.state === 'open' && (s.a.userId === user.id || s.b.userId === user.id)) {
            s.state = 'cancelled';
            const otherId = s.a.userId === user.id ? s.b.userId : s.a.userId;
            pushTo(otherId, { type: 'tradeCancelled', reason: 'Your trade partner disconnected' });
          }
        }

        if (ws.warzoneId) {
          const m = warzoneMatches.get(ws.warzoneId);
          const role = wzRole(m, user.id);
          if (m && role) {
            const p = m[role];
            if (m.state === 'lobby') {
              wzCancelLobby(m, user.username + ' disconnected');
            } else if (m.state === 'fighting' && !p.disconnectedAt) {
              p.disconnectedAt = Date.now();
              p.ix = 0; p.iy = 0; p.attackQueued = false;
              const other = wzOther(m, p);
              pushTo(other.userId, {
                type: 'warzoneOpponentDisconnected', matchId: m.id,
                graceMs: warzone.RECONNECT_GRACE_MS
              });
              p.graceTimer = setTimeout(() => {
                p.graceTimer = null;
                if (m.state !== 'fighting' || !p.disconnectedAt) return;
                const result = { hpA: m.a.hp, hpB: m.b.hp, reason: 'opponent disconnected' };
                if (other.disconnectedAt) wzSettle(m, null, 'draw', result, 'refunded');
                else wzSettle(m, other === m.a ? 'a' : 'b', 'forfeit', result);
              }, warzone.RECONNECT_GRACE_MS);
            }
          }
        }
      }
    });
  };

  if (DATABASE_URL) {
    pool.query('SELECT banned_until FROM users WHERE id = $1', [user.id])
      .then(r => start(r.rows[0] && r.rows[0].banned_until ? new Date(r.rows[0].banned_until).getTime() : 0))
      .catch(() => start(0));
  } else {
    start(0);
  }
});

// Drop dead sockets.
setInterval(() => {
  wss.clients.forEach(ws => {
    if (ws.isAlive === false) return ws.terminate();
    ws.isAlive = false;
    try { ws.ping(); } catch (e) {}
  });
}, 30000);

/* ---------------------------------------------------------------
 * Boot
 * ------------------------------------------------------------- */
initDb()
  .then(() => {
    server.listen(PORT, () => console.log('[vaultoria] listening on port ' + PORT));
  })
  .catch(err => {
    console.error('[vaultoria] failed to init DB:', err.message);
    server.listen(PORT, () => console.log('[vaultoria] listening on port ' + PORT + ' (database unavailable)'));
  });

process.on('SIGTERM', () => { server.close(() => process.exit(0)); });


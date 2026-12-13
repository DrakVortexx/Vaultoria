'use strict';

const ARENA_W = 960;
const ARENA_H = 600;
const FIGHTER_W = 40;
const FIGHTER_H = 58;
const MAX_HP = 100;
const ATTACK_DAMAGE = 10;
const ATTACK_COOLDOWN_MS = 600;
const ATTACK_REACH = 56;
const MOVE_SPEED = 200;
const TICK_MS = 50;
const INPUT_MIN_GAP_MS = 40;
const FIGHT_TIMEOUT_MS = 120000;
const RECONNECT_GRACE_MS = 10000;
const LOBBY_TIMEOUT_MS = 90000;
const CHALLENGE_TTL_MS = 60000;
const MIN_MONEY_WAGER = 1000;
const MAX_MONEY_WAGER = 1000000000000;
const MAX_ITEM_QTY = 12;

// Weapons. Every duelist spawns holding both and swaps with 1 / 2.
const WEAPON_SWORD = 'sword';
const WEAPON_BOW = 'bow';
const BOW_DAMAGE = 7;
const BOW_COOLDOWN_MS = 950;
const BOW_LIFETIME_MS = 1600;
const PROJECTILE_SPEED = 520;
const PROJECTILE_RADIUS = 7;
const WEAPONS = {
  [WEAPON_SWORD]: { id: WEAPON_SWORD, name: 'Sword', damage: ATTACK_DAMAGE, cooldownMs: ATTACK_COOLDOWN_MS, melee: true },
  [WEAPON_BOW]: { id: WEAPON_BOW, name: 'Bow', damage: BOW_DAMAGE, cooldownMs: BOW_COOLDOWN_MS, melee: false }
};

// Random cover so the bow does not dominate the arena.
const BARRIER_COUNT = 6;
const BARRIER_MIN_W = 70;
const BARRIER_MAX_W = 150;
const BARRIER_MIN_H = 70;
const BARRIER_MAX_H = 150;
const SPAWN_CLEAR_RADIUS = 150;

function clampInt(value, min, max, fallback) {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeWager(raw, counts, itemExists) {
  const w = raw && typeof raw === 'object' ? raw : { type: 'none' };
  if (w.type === 'none' || w.type === null || w.type === undefined) return { ok: true, wager: { type: 'none' } };
  if (w.type === 'money') {
    const amount = Math.floor(Number(w.amount));
    if (!Number.isFinite(amount) || amount < MIN_MONEY_WAGER || amount > MAX_MONEY_WAGER) {
      return { ok: false, error: 'Invalid money wager' };
    }
    return { ok: true, wager: { type: 'money', amount } };
  }
  if (w.type === 'item') {
    const key = typeof w.key === 'string' ? w.key : '';
    const qty = Math.floor(Number(w.qty));
    if (!key || !Number.isFinite(qty) || qty < 1 || qty > MAX_ITEM_QTY || !itemExists(key)) {
      return { ok: false, error: 'Invalid wager item' };
    }
    if ((Number((counts || {})[key]) || 0) < qty) return { ok: false, error: 'You do not own that item' };
    return { ok: true, wager: { type: 'item', key, qty } };
  }
  return { ok: false, error: 'Invalid wager type' };
}

function moneyOf(wager) {
  return wager && wager.type === 'money' ? wager.amount : 0;
}

function applyWagerToCounts(counts, wager, sign) {
  if (!wager || wager.type !== 'item') return counts;
  const next = counts && typeof counts === 'object' ? counts : {};
  const key = wager.key;
  const qty = clampInt(wager.qty, 1, MAX_ITEM_QTY, 1);
  const total = (Number(next[key]) || 0) + sign * qty;
  if (total > 0) next[key] = total;
  else delete next[key];
  return next;
}

function clampAxis(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.min(1, Math.max(-1, n));
}

function stepPosition(pos, ix, iy, dtSec) {
  let x = clampAxis(ix);
  let y = clampAxis(iy);
  const mag = Math.hypot(x, y);
  if (mag > 1) { x /= mag; y /= mag; }
  const dt = Math.min(0.25, Math.max(0, Number(dtSec) || 0));
  return {
    x: Math.min(ARENA_W - FIGHTER_W, Math.max(0, Number(pos.x) + x * MOVE_SPEED * dt)),
    y: Math.min(ARENA_H - FIGHTER_H, Math.max(0, Number(pos.y) + y * MOVE_SPEED * dt))
  };
}

function facingFromInput(ix, iy, fallback) {
  let x = clampAxis(ix);
  let y = clampAxis(iy);
  const mag = Math.hypot(x, y);
  if (mag < 0.01) return fallback && Number.isFinite(fallback.x) && Number.isFinite(fallback.y)
    ? { x: fallback.x, y: fallback.y }
    : { x: 0, y: 1 };
  return { x: x / mag, y: y / mag };
}

function inAttackRange(attacker, target) {
  const acx = Number(attacker.x) + FIGHTER_W / 2;
  const acy = Number(attacker.y) + FIGHTER_H / 2;
  const tcx = Number(target.x) + FIGHTER_W / 2;
  const tcy = Number(target.y) + FIGHTER_H / 2;
  const dx = tcx - acx;
  const dy = tcy - acy;
  const dist = Math.hypot(dx, dy);
  if (!Number.isFinite(dist) || dist > ATTACK_REACH) return false;
  // Fighters that fully (or nearly) overlap have no meaningful direction to
  // the target, so a melee swing always connects regardless of facing.
  if (dist < FIGHTER_W * 0.5) return true;
  const fx = Number(attacker.facing && attacker.facing.x);
  const fy = Number(attacker.facing && attacker.facing.y);
  if (!Number.isFinite(fx) || !Number.isFinite(fy)) return true;
  const flen = Math.hypot(fx, fy);
  if (flen < 0.001) return true;
  return (dx / dist) * (fx / flen) + (dy / dist) * (fy / flen) > 0;
}

function canAttack(now, lastAttackAt, cooldownMs) {
  const cd = Number.isFinite(Number(cooldownMs)) ? Number(cooldownMs) : ATTACK_COOLDOWN_MS;
  return Number(now) - Number(lastAttackAt || 0) >= cd;
}

function weaponDef(id) { return WEAPONS[id] || WEAPONS[WEAPON_SWORD]; }
function normalizeWeapon(id) { return WEAPONS[id] ? id : WEAPON_SWORD; }

function mulberry32(seed) {
  let t = seed >>> 0;
  return function () {
    t = (t + 0x6D2B79F5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function circleRectHit(cx, cy, r, rx, ry, rw, rh) {
  const nx = Math.max(rx, Math.min(cx, rx + rw));
  const ny = Math.max(ry, Math.min(cy, ry + rh));
  return Math.hypot(cx - nx, cy - ny) <= r;
}

// Deterministic cover layout shared by both fighters. Seed makes it stable
// per match so a reconnect rebuilds the exact same arena.
function generateBarriers(count, seed) {
  const n = clampInt(count, 0, 30, BARRIER_COUNT);
  const rnd = mulberry32((seed >>> 0) || 1);
  const margin = 24;
  const spawns = [
    { x: 120 + FIGHTER_W / 2, y: (ARENA_H - FIGHTER_H) / 2 },
    { x: ARENA_W - 120 - FIGHTER_W / 2, y: (ARENA_H - FIGHTER_H) / 2 }
  ];
  const out = [];
  let attempts = 0;
  while (out.length < n && attempts < n * 40) {
    attempts++;
    const w = Math.round(BARRIER_MIN_W + rnd() * (BARRIER_MAX_W - BARRIER_MIN_W));
    const h = Math.round(BARRIER_MIN_H + rnd() * (BARRIER_MAX_H - BARRIER_MIN_H));
    const rect = {
      x: Math.round(margin + rnd() * (ARENA_W - margin * 2 - w)),
      y: Math.round(margin + rnd() * (ARENA_H - margin * 2 - h)),
      w, h
    };
    let bad = false;
    for (const s of spawns) {
      const cx = Math.max(rect.x, Math.min(s.x, rect.x + rect.w));
      const cy = Math.max(rect.y, Math.min(s.y, rect.y + rect.h));
      if (Math.hypot(cx - s.x, cy - s.y) < SPAWN_CLEAR_RADIUS) { bad = true; break; }
    }
    if (!bad) for (const other of out) { if (rectsOverlap(rect, other)) { bad = true; break; } }
    if (bad) continue;
    out.push(rect);
  }
  return out;
}

function fighterBody(x, y) { return { x, y, w: FIGHTER_W, h: FIGHTER_H }; }

function hitsBarrier(body, barriers) {
  if (!barriers || !barriers.length) return false;
  for (const b of barriers) if (rectsOverlap(body, b)) return true;
  return false;
}

// Move with arena clamp (stepPosition) but stop at barriers using
// axis-separated resolution so a fighter slides along cover instead of sticking.
function resolveMove(pos, ix, iy, dtSec, barriers) {
  const target = stepPosition(pos, ix, iy, dtSec);
  const startX = Number(pos.x) || 0;
  const startY = Number(pos.y) || 0;
  let x = startX, y = startY;
  if (!hitsBarrier(fighterBody(target.x, startY), barriers)) x = target.x;
  if (!hitsBarrier(fighterBody(x, target.y), barriers)) y = target.y;
  return { x, y };
}

function makeProjectile(ownerId, x, y, dirX, dirY, now) {
  let dx = Number(dirX) || 0;
  let dy = Number(dirY) || 0;
  const len = Math.hypot(dx, dy);
  if (len < 0.001) { dx = 0; dy = 1; } else { dx /= len; dy /= len; }
  return {
    ownerId: Number(ownerId),
    x: Number(x) || 0,
    y: Number(y) || 0,
    vx: dx * PROJECTILE_SPEED,
    vy: dy * PROJECTILE_SPEED,
    r: PROJECTILE_RADIUS,
    expiresAt: Number(now) + BOW_LIFETIME_MS
  };
}

function stepProjectile(proj, dtSec) {
  const dt = Math.max(0, Number(dtSec) || 0);
  return { x: Number(proj.x) + Number(proj.vx) * dt, y: Number(proj.y) + Number(proj.vy) * dt };
}

function projectileExpired(proj, now) { return Number(now) >= Number(proj.expiresAt); }

function projectileOutOfArena(proj) {
  return proj.x < -20 || proj.x > ARENA_W + 20 || proj.y < -20 || proj.y > ARENA_H + 20;
}

function decideTimeout(hpA, hpB) {
  if (Number(hpA) > Number(hpB)) return 'a';
  if (Number(hpB) > Number(hpA)) return 'b';
  return 'draw';
}

module.exports = {
  ARENA_W,
  ARENA_H,
  FIGHTER_W,
  FIGHTER_H,
  MAX_HP,
  ATTACK_DAMAGE,
  ATTACK_COOLDOWN_MS,
  ATTACK_REACH,
  MOVE_SPEED,
  TICK_MS,
  INPUT_MIN_GAP_MS,
  FIGHT_TIMEOUT_MS,
  RECONNECT_GRACE_MS,
  LOBBY_TIMEOUT_MS,
  CHALLENGE_TTL_MS,
  MIN_MONEY_WAGER,
  MAX_MONEY_WAGER,
  MAX_ITEM_QTY,
  WEAPON_SWORD,
  WEAPON_BOW,
  WEAPONS,
  BOW_DAMAGE,
  BOW_COOLDOWN_MS,
  BOW_LIFETIME_MS,
  PROJECTILE_SPEED,
  PROJECTILE_RADIUS,
  BARRIER_COUNT,
  BARRIER_MIN_W,
  BARRIER_MAX_W,
  BARRIER_MIN_H,
  BARRIER_MAX_H,
  SPAWN_CLEAR_RADIUS,
  clampInt,
  normalizeWager,
  moneyOf,
  applyWagerToCounts,
  stepPosition,
  facingFromInput,
  inAttackRange,
  canAttack,
  weaponDef,
  normalizeWeapon,
  rectsOverlap,
  circleRectHit,
  generateBarriers,
  fighterBody,
  hitsBarrier,
  resolveMove,
  makeProjectile,
  stepProjectile,
  projectileExpired,
  projectileOutOfArena,
  decideTimeout
};

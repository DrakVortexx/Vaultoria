'use strict';

/*
 * Server-side movement guard for the shared world.
 * -------------------------------------------------------------
 * The open-world client reports its own x/y, so without validation a
 * modified client can teleport or move far faster than the game allows.
 * Every reported move is clamped to the playable area and the distance a
 * player can cover over time is capped with a token bucket, so sustained
 * speed can never exceed a small margin above the real walk speed.
 */

const WORLD_W = 2800;
const WORLD_H = 1700;
const WALL = 24;
const FIGHTER_W = 40; // player width
const FIGHTER_H = 58; // player height

const MAX_SPEED = 320;     // px/s allowance (client walks at 260)
const MAX_BURST = 120;     // px of slack for jitter / small catch-up
const MAX_STEP_SEC = 0.75; // clamp the refill window so idle time can't bank a big jump

const MIN_X = WALL;
const MAX_X = WORLD_W - WALL - FIGHTER_W;
const MIN_Y = WALL;
const MAX_Y = WORLD_H - WALL - FIGHTER_H;

function clampAxis(v, lo, hi, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(lo, Math.min(hi, n));
}

function clampToWorld(x, y) {
  return {
    x: clampAxis(x, MIN_X, MAX_X, MIN_X),
    y: clampAxis(y, MIN_Y, MAX_Y, MIN_Y)
  };
}

// Advance one reported move. `budget` is the remaining px in the player's
// token bucket; returns the accepted position and the updated budget.
function step(prev, next, budget, dtSec) {
  const prevX = clampAxis(prev && prev.x, MIN_X, MAX_X, MIN_X);
  const prevY = clampAxis(prev && prev.y, MIN_Y, MAX_Y, MIN_Y);

  let have = Number.isFinite(budget) ? budget : MAX_BURST;
  const dt = clampAxis(dtSec, 0, MAX_STEP_SEC, 0);
  have = Math.min(MAX_BURST, have + MAX_SPEED * dt);

  const wantX = Number.isFinite(Number(next && next.x)) ? Number(next.x) : prevX;
  const wantY = Number.isFinite(Number(next && next.y)) ? Number(next.y) : prevY;

  const dx = wantX - prevX;
  const dy = wantY - prevY;
  const dist = Math.hypot(dx, dy);

  let x, y, clamped = false;
  if (dist > have) {
    if (dist > 0) {
      x = prevX + (dx / dist) * have;
      y = prevY + (dy / dist) * have;
    } else {
      x = prevX;
      y = prevY;
    }
    have = 0;
    clamped = true;
  } else {
    x = wantX;
    y = wantY;
    have -= dist;
    if (have < 0) have = 0;
  }

  const out = clampToWorld(x, y);
  if (out.x !== x || out.y !== y) clamped = true;
  return { x: out.x, y: out.y, budget: have, clamped };
}

module.exports = {
  WORLD_W, WORLD_H, WALL, FIGHTER_W, FIGHTER_H,
  MAX_SPEED, MAX_BURST, MAX_STEP_SEC,
  MIN_X, MAX_X, MIN_Y, MAX_Y,
  clampToWorld,
  step
};

-- ============================================================
-- Vaultoria database schema (PostgreSQL / Neon)
-- Idempotent: safe to run multiple times on existing databases.
-- Wraps everything in a transaction for atomicity.
-- ============================================================

BEGIN;

-- ------------------------------------------------------------
-- 1. Tables that must exist (no-ops if already present)
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  username      VARCHAR(20) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  is_admin      BOOLEAN     NOT NULL DEFAULT FALSE,
  banned_until  TIMESTAMPTZ,
  muted_until   TIMESTAMPTZ,
  crazygames_id TEXT        UNIQUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- One row of persistent game progress per player.
CREATE TABLE IF NOT EXISTS player_state (
  user_id       INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  money         BIGINT      NOT NULL DEFAULT 0,
  level         INTEGER     NOT NULL DEFAULT 1,
  counts        JSONB       NOT NULL DEFAULT '{}'::jsonb,
  stats         JSONB       NOT NULL DEFAULT '{"ig":0,"earned":0,"seen":[],"best":-1,"trades":0}'::jsonb,
  achievements  JSONB       NOT NULL DEFAULT '[]'::jsonb,
  tutorial_done BOOLEAN     NOT NULL DEFAULT FALSE,
  px            REAL        NOT NULL DEFAULT 0,
  py            REAL        NOT NULL DEFAULT 0,
  last_login    TEXT,
  login_streak  INTEGER     NOT NULL DEFAULT 0,
  daily         JSONB       NOT NULL DEFAULT '{}'::jsonb,
  rebirths      INTEGER     NOT NULL DEFAULT 0,
  shield_until  TIMESTAMPTZ,
  trade_privacy TEXT        NOT NULL DEFAULT 'everyone',
  last_wheel    BIGINT      NOT NULL DEFAULT 0,
  breaches      INTEGER     NOT NULL DEFAULT 0,
  offline_level INTEGER     NOT NULL DEFAULT 0,
  last_offline  TIMESTAMPTZ,
  custom_color  TEXT        NOT NULL DEFAULT '47',
  custom_trail  TEXT        NOT NULL DEFAULT 'none',
  custom_glow   TEXT        NOT NULL DEFAULT 'none',
  guarantee_rarity TEXT,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Worlds/servers are mirrored to the DB so rooms survive restarts. The
-- live users/worlds maps in server.js are the source of truth at runtime;
-- these tables only restore them on boot. Names are server-side only.
CREATE TABLE IF NOT EXISTS worlds (
  id            INTEGER PRIMARY KEY,
  peaceful      BOOLEAN     NOT NULL DEFAULT FALSE,
  owner_id      INTEGER,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS world_members (
  world_id INTEGER NOT NULL REFERENCES worlds(id) ON DELETE CASCADE,
  user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  slot     INTEGER NOT NULL,
  PRIMARY KEY (world_id, user_id)
);

CREATE TABLE IF NOT EXISTS bazaar_listings (
  id         SERIAL PRIMARY KEY,
  seller_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_name  TEXT    NOT NULL,
  rarity     TEXT    NOT NULL,
  price      BIGINT  NOT NULL,
  quantity   INTEGER NOT NULL DEFAULT 1,
  mutation   TEXT,
  sold       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS friendships (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  friend_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status     TEXT    NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, friend_id)
);

-- One global boss for the whole server at a time. Persisted so a long
-- fight survives restarts/deploys (worlds themselves stay in memory).
CREATE TABLE IF NOT EXISTS bosses (
  id          SERIAL PRIMARY KEY,
  name        TEXT        NOT NULL,
  hp          BIGINT      NOT NULL,
  max_hp      BIGINT      NOT NULL,
  pool_value  BIGINT      NOT NULL DEFAULT 0,
  started_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  defeated_at TIMESTAMPTZ
);

-- Real-money store purchases (Stripe). One row per user per product.
CREATE TABLE IF NOT EXISTS store_purchases (
  id               SERIAL PRIMARY KEY,
  user_id          INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product          TEXT    NOT NULL,
  stripe_session_id TEXT   UNIQUE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, product)
);

-- Per-player contribution to a boss fight, used to split the payout.
CREATE TABLE IF NOT EXISTS boss_contributions (
  boss_id  INTEGER NOT NULL REFERENCES bosses(id) ON DELETE CASCADE,
  user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  damage   BIGINT  NOT NULL DEFAULT 0,
  value    BIGINT  NOT NULL DEFAULT 0,
  PRIMARY KEY (boss_id, user_id)
);

CREATE TABLE IF NOT EXISTS warzone_matches (
  id         SERIAL PRIMARY KEY,
  player_a   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  player_b   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  wager_a    JSONB   NOT NULL DEFAULT '{"type":"none"}'::jsonb,
  wager_b    JSONB   NOT NULL DEFAULT '{"type":"none"}'::jsonb,
  state      TEXT    NOT NULL DEFAULT 'fighting',
  winner_id  INTEGER,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at   TIMESTAMPTZ,
  result     JSONB   NOT NULL DEFAULT '{}'::jsonb
);

-- ------------------------------------------------------------
-- 2. Columns that may be missing on older tables
-- CREATE TABLE IF NOT EXISTS never alters existing tables, so new
-- columns must be added explicitly here. Safe to re-run.
-- ------------------------------------------------------------
ALTER TABLE users            ADD COLUMN IF NOT EXISTS is_admin      BOOLEAN     NOT NULL DEFAULT FALSE;
ALTER TABLE users            ADD COLUMN IF NOT EXISTS banned_until  TIMESTAMPTZ;
ALTER TABLE users            ADD COLUMN IF NOT EXISTS muted_until   TIMESTAMPTZ;
ALTER TABLE users            ADD COLUMN IF NOT EXISTS crazygames_id TEXT;

-- Remove world names from database (server-side only now)
ALTER TABLE worlds            DROP COLUMN IF EXISTS name;
ALTER TABLE worlds            ADD COLUMN IF NOT EXISTS peaceful      BOOLEAN     NOT NULL DEFAULT FALSE;
ALTER TABLE worlds            ADD COLUMN IF NOT EXISTS owner_id      INTEGER;

ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS money         BIGINT      NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS level         INTEGER     NOT NULL DEFAULT 1;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS counts        JSONB       NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS stats         JSONB       NOT NULL DEFAULT '{"ig":0,"earned":0,"seen":[],"best":-1,"trades":0}'::jsonb;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS achievements  JSONB       NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS tutorial_done BOOLEAN     NOT NULL DEFAULT FALSE;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS px            REAL        NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS py            REAL        NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS last_login    TEXT;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS login_streak  INTEGER     NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS daily         JSONB       NOT NULL DEFAULT '{}'::jsonb;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS rebirths      INTEGER     NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS shield_until  TIMESTAMPTZ;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS trade_privacy TEXT        NOT NULL DEFAULT 'everyone';
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS last_wheel    BIGINT      NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS breaches      INTEGER     NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS offline_level INTEGER     NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS last_offline  TIMESTAMPTZ;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS custom_color  TEXT        NOT NULL DEFAULT '47';
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS custom_trail  TEXT        NOT NULL DEFAULT 'none';
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS custom_glow   TEXT        NOT NULL DEFAULT 'none';
-- Battle pass progress. XP is earned from playtime; cosmetics is a JSON array of
-- unlocked cosmetic keys ("trail:aurora", "color:160", ...). Season 1 for now.
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS bp_season    INTEGER     NOT NULL DEFAULT 1;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS bp_xp        BIGINT      NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS bp_claimed   JSONB       NOT NULL DEFAULT '{"free":[],"plus":[],"premium":[]}'::jsonb;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS bp_plus      BOOLEAN     NOT NULL DEFAULT FALSE;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS bp_premium   BOOLEAN     NOT NULL DEFAULT FALSE;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS bp_cosmetics JSONB       NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS guarantee_rarity TEXT;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS wz_wins       INTEGER     NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS wz_losses     INTEGER     NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS wz_money_won  BIGINT      NOT NULL DEFAULT 0;
ALTER TABLE player_state     ADD COLUMN IF NOT EXISTS updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE bazaar_listings  ADD COLUMN IF NOT EXISTS quantity      INTEGER     NOT NULL DEFAULT 1;
ALTER TABLE bazaar_listings  ADD COLUMN IF NOT EXISTS mutation      TEXT;
ALTER TABLE bazaar_listings  ADD COLUMN IF NOT EXISTS sold          BOOLEAN     NOT NULL DEFAULT FALSE;

-- ------------------------------------------------------------
-- 3. Indexes
-- ------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_bazaar_active      ON bazaar_listings (sold, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_friendships_user   ON friendships (user_id);
CREATE INDEX IF NOT EXISTS idx_friendships_friend ON friendships (friend_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username_lower ON users (lower(username));
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_crazygames_id   ON users (crazygames_id) WHERE crazygames_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_boss_active        ON bosses (defeated_at);
CREATE INDEX IF NOT EXISTS idx_store_purchases    ON store_purchases (user_id);
CREATE INDEX IF NOT EXISTS idx_warzone_a          ON warzone_matches (player_a, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_warzone_b          ON warzone_matches (player_b, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_warzone_state      ON warzone_matches (state);

-- ------------------------------------------------------------
-- 4. Data migrations (safe, idempotent)
-- ------------------------------------------------------------
-- Ensure stats has the trades field
UPDATE player_state
   SET stats = coalesce(stats, '{}'::jsonb)
             || jsonb_build_object('trades', coalesce(NULLIF(stats ->> 'trades', ''), '0')::int)
 WHERE stats IS NULL OR NOT stats ? 'trades';

-- Ensure daily exists with proper structure
UPDATE player_state
   SET daily = coalesce(daily, '{}'::jsonb)
 WHERE daily IS NULL OR jsonb_typeof(daily) <> 'object';

-- Ensure battle pass claim/cosmetic JSON has the expected shape
UPDATE player_state
   SET bp_claimed = '{"free":[],"plus":[],"premium":[]}'::jsonb
 WHERE bp_claimed IS NULL OR jsonb_typeof(bp_claimed) <> 'object';
UPDATE player_state
   SET bp_cosmetics = '[]'::jsonb
 WHERE bp_cosmetics IS NULL OR jsonb_typeof(bp_cosmetics) <> 'array';

COMMIT;

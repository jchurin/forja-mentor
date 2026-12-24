-- Meta diaria de XP (la racha cuenta los días que se cumple), última lección abierta y protectores de racha.
ALTER TABLE users ADD COLUMN daily_goal_xp INTEGER;
ALTER TABLE users ADD COLUMN last_lesson_slug TEXT;
ALTER TABLE users ADD COLUMN last_lesson_at INTEGER;
ALTER TABLE users ADD COLUMN streak_freezes INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN xp_redeemed INTEGER NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN league_opt_out INTEGER NOT NULL DEFAULT 0;
-- Días cubiertos por un protector (cuentan para la racha).
CREATE TABLE IF NOT EXISTS streak_freeze_days (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, day)
);
-- Libro de gemas: el saldo es la suma. (reason, ref) único por persona = cada premio o compra se acredita una sola vez.
CREATE TABLE IF NOT EXISTS gem_ledger (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  delta INTEGER NOT NULL,
  reason TEXT NOT NULL,
  ref TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS gem_ledger_once_idx ON gem_ledger(user_id, reason, ref);
-- Ligas semanales: grupos de hasta 30 por nivel de liga.
CREATE TABLE IF NOT EXISTS league_members (
  week TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tier INTEGER NOT NULL,
  group_id TEXT NOT NULL,
  joined_at INTEGER NOT NULL,
  PRIMARY KEY (week, user_id)
);
CREATE INDEX IF NOT EXISTS league_group_idx ON league_members(week, group_id);
-- Compras de gemas con Mercado Pago.
CREATE TABLE IF NOT EXISTS gem_orders (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  pack_id TEXT NOT NULL,
  gems INTEGER NOT NULL,
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL,
  status TEXT NOT NULL,
  provider_ref TEXT,
  payment_id TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS gem_orders_user_idx ON gem_orders(user_id, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS gem_orders_payment_idx ON gem_orders(payment_id) WHERE payment_id IS NOT NULL;
-- Botón de arrepentimiento (Argentina): pedidos de revocación de una compra.
CREATE TABLE IF NOT EXISTS withdrawal_requests (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  order_id TEXT,
  email TEXT NOT NULL,
  detail TEXT,
  status TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

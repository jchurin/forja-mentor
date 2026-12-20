-- Códigos de recuperación de cuenta (sin email): solo se guarda el SHA-256 de cada código.
CREATE TABLE IF NOT EXISTS recovery_codes (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code_hash TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  used_at INTEGER,
  PRIMARY KEY (user_id, code_hash)
);
-- Zona horaria para que la racha cuente días del usuario, no días UTC.
ALTER TABLE users ADD COLUMN time_zone TEXT;
-- Perfil público opcional (insignias compartibles): nulo = privado.
ALTER TABLE users ADD COLUMN public_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS users_public_id_idx ON users(public_id);
-- Analítica propia y anónima: solo contadores diarios, sin cookies ni datos de la persona.
CREATE TABLE IF NOT EXISTS event_counts (
  day TEXT NOT NULL,
  name TEXT NOT NULL,
  ref TEXT NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY (day, name, ref)
);
-- "¿Te sirvió esta lección?"
CREATE TABLE IF NOT EXISTS lesson_feedback (
  id TEXT PRIMARY KEY,
  lesson_slug TEXT NOT NULL,
  user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
  helpful INTEGER NOT NULL,
  comment TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS feedback_lesson_idx ON lesson_feedback(lesson_slug, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS feedback_user_lesson_idx ON lesson_feedback(user_id, lesson_slug) WHERE user_id IS NOT NULL;
-- Repaso espaciado de preguntas falladas en evaluaciones.
CREATE TABLE IF NOT EXISTS review_items (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  interval_days INTEGER NOT NULL,
  due_at INTEGER NOT NULL,
  lapses INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, question_id)
);
CREATE INDEX IF NOT EXISTS review_due_idx ON review_items(user_id, due_at);

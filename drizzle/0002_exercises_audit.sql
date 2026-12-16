CREATE TABLE IF NOT EXISTS exercise_submissions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  passed INTEGER NOT NULL,
  total INTEGER NOT NULL,
  accepted INTEGER NOT NULL,
  code TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS submissions_user_idx ON exercise_submissions(user_id, exercise_id, created_at);
CREATE TABLE IF NOT EXISTS exercise_solved (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  solved_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, exercise_id)
);
CREATE INDEX IF NOT EXISTS solved_user_skill_idx ON exercise_solved(user_id, skill_id);
CREATE TABLE IF NOT EXISTS audit_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT,
  event TEXT NOT NULL,
  ip_hash TEXT,
  meta TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS audit_user_idx ON audit_log(user_id, created_at);
CREATE INDEX IF NOT EXISTS audit_event_idx ON audit_log(event, created_at);

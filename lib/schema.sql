CREATE TABLE IF NOT EXISTS jobs (
  id            SERIAL PRIMARY KEY,
  slug          TEXT UNIQUE NOT NULL,
  title         TEXT NOT NULL,
  organization  TEXT NOT NULL,
  scope         TEXT NOT NULL CHECK (scope IN ('all-india', 'state')),
  state         TEXT,
  category      TEXT NOT NULL DEFAULT 'Other',
  qualification TEXT,
  vacancies     TEXT,
  salary        TEXT,
  age_limit     TEXT,
  fee           TEXT,
  start_date    DATE,
  last_date     DATE,
  summary       TEXT NOT NULL,
  key_points    TEXT[] NOT NULL DEFAULT '{}',
  how_to_apply  TEXT,
  official_link TEXT,
  notification_link TEXT,
  published     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS jobs_list_idx ON jobs (published, scope, state, created_at DESC);

ALTER TABLE jobs ADD COLUMN IF NOT EXISTS post_type TEXT NOT NULL DEFAULT 'job'
  CHECK (post_type IN ('job', 'admit-card', 'result', 'answer-key'));
CREATE INDEX IF NOT EXISTS jobs_type_idx ON jobs (post_type, published, created_at DESC);

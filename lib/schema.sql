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

-- Richer job details (all nullable/defaulted, safe to re-run)
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS department TEXT;
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS employment_type TEXT NOT NULL DEFAULT 'regular'
  CHECK (employment_type IN ('regular', 'apprenticeship', 'contract'));
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS education_levels TEXT[] NOT NULL DEFAULT '{}';
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS notification_no TEXT;
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS notification_date DATE;
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS exam_date DATE;
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS last_verified_at DATE;
-- vacancy_breakdown, fee_breakdown, extra_dates, selection (see lib/jobMeta.ts JobDetails)
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS details JSONB NOT NULL DEFAULT '{}';
CREATE INDEX IF NOT EXISTS jobs_education_idx ON jobs USING GIN (education_levels);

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

-- Publishing workflow. `status` replaces the old `published` boolean (kept only as a deprecated, unused column).
-- The backfill runs once, when the column is first added, so re-running this file never resets live posts.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'jobs' AND column_name = 'status') THEN
    ALTER TABLE jobs ADD COLUMN status TEXT NOT NULL DEFAULT 'published'
      CHECK (status IN ('draft', 'pending', 'published', 'cancelled'));
    UPDATE jobs SET status = 'draft' WHERE published = FALSE;
  END IF;
END $$;
ALTER TABLE jobs ALTER COLUMN published DROP NOT NULL;
ALTER TABLE jobs ALTER COLUMN published DROP DEFAULT;
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS publish_at TIMESTAMPTZ;       -- future value = scheduled
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS correction_note TEXT;
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS corrected_at TIMESTAMPTZ;
CREATE INDEX IF NOT EXISTS jobs_status_idx ON jobs (status, publish_at, created_at DESC);

-- Who changed what. `changes` maps field -> {from, to}.
CREATE TABLE IF NOT EXISTS job_history (
  id      SERIAL PRIMARY KEY,
  job_id  INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  actor   TEXT NOT NULL,
  action  TEXT NOT NULL CHECK (action IN ('created', 'updated')),
  changes JSONB NOT NULL DEFAULT '{}'
);
CREATE INDEX IF NOT EXISTS job_history_job_idx ON job_history (job_id, at DESC);

-- Recruitment grouping: one identity (e.g. "SSC CGL 2026") linking its job, admit card, answer key and result.
CREATE TABLE IF NOT EXISTS recruitments (
  id           SERIAL PRIMARY KEY,
  slug         TEXT UNIQUE NOT NULL,
  name         TEXT NOT NULL,
  organization TEXT NOT NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE jobs ADD COLUMN IF NOT EXISTS recruitment_id INTEGER REFERENCES recruitments(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS jobs_recruitment_idx ON jobs (recruitment_id);

-- Public log of corrections and deadline changes shown on a post (added automatically on edits).
CREATE TABLE IF NOT EXISTS notification_updates (
  id         SERIAL PRIMARY KEY,
  job_id     INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  kind       TEXT NOT NULL CHECK (kind IN ('correction', 'deadline')),
  note       TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS notification_updates_job_idx ON notification_updates (job_id, created_at DESC);

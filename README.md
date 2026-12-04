# bvX Prep

Government job alerts built with Next.js and Neon Postgres. Covers All India and state (Telangana first) recruitment, with an admin panel for publishing.

## What's in it
- Four post types: Jobs, Admit Cards, Results, Answer Keys
- Listings per type and scope, e.g. `/jobs`, `/all-india-jobs`, `/telangana-results`, with search, category filter and pagination
- Job filters: status (upcoming/open/closing soon/closed, computed from dates in IST), qualification, department, employment type, and deadline sort
- Detail pages at `/{type}/{slug}` (e.g. `/jobs/ssc-cgl-2026-notification`) with sections for overview, dates, vacancies, eligibility, salary/fee, selection, verification and related posts; missing data shows "Not specified in official notification"; canonical URL and `JobPosting` JSON-LD included
- Admin accounts: an owner plus any number of admins (hashed passwords, forced password change on a temporary one, 5-attempt lockout, instant deactivation). The first sign-in with `ADMIN_EMAIL`/`ADMIN_PASSWORD` creates the owner; after that, owners add and manage admins at `/admin/users`
- Editable without code: category, state and education lists (`/admin/lists`) and the About, How we verify, Terms, Privacy, Disclaimer and Contact pages (`/admin/pages`, simple Markdown with live preview)
- Admin at `/admin`: dashboard counts, create/edit, draft → pending review → published workflow, scheduled publishing (IST), preview, cancel/correction notices, per-post change history, bulk approve (only pending posts with a verification date) and bulk delete
- Recruitments: a job, its admit card, answer key and result are linked into one timeline (shown on each post and at `/recruitment/{slug}`); admin manages them at `/admin/recruitments`
- Updates log: corrections and last-date changes on live posts are listed publicly on the post
- Trust: a "How we verify" page, source labels and a verified badge on posts, a fake-notice warning with a PIB Fact Check link, and a non-affiliation line in the footer
- Performance: public database reads are cached for up to a minute (lists for an hour) and expired immediately when an admin changes anything; friendly 404 and error pages
- Static pages (About, How we verify, Contact, Privacy, Terms, Disclaimer), `robots.txt`, dynamic sitemap
- `/practice` is a placeholder (coming soon)

## Setup
1. `cp .env.example .env.local` and fill in `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` (used once, to create the first owner) and `SESSION_SECRET`.
2. `npm install`
3. `npm run db:setup` creates/migrates the `jobs` table and inserts sample posts. Edit the script in `package.json` to drop `--seed` to skip samples. It is safe to re-run.
4. `npm run dev`, then open http://localhost:3000. Admin: http://localhost:3000/admin

## Layout
- `app/` routes (`[section]` listings, `[section]/[slug]` details, `admin/`)
- `components/` UI
- `lib/` database access (`jobs.ts`), auth, post-type helpers, `schema.sql`
- `scripts/setup.mjs` schema and seed

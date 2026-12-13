# Split with friends

A no-install trip expense splitter. Product requirements are in [docs/PRD.md](docs/PRD.md).

Trips are saved online in Supabase, so the same trip link works across phones. Anyone with the link can see and change that trip; the long random link is hard to guess, but it is not real privacy.

The browser uses only the public project URL and publishable key. The private service key stays in Supabase. Open the Vercel app at https://dhruv-app-tawny.vercel.app.

## Folders
- `css/` — styles
- `js/` — app behavior and public connection settings
- `docs/` — product requirements and supporting documents
- `design/` — design notes and assets
- `tests/` — test results
- `supabase/functions/` — private server actions (keys come from Supabase environment settings)

Acceptance checks and manual results are in [docs/ACCEPTANCE.md](docs/ACCEPTANCE.md) and [tests/results-2026-12-13.md](tests/results-2026-12-13.md).

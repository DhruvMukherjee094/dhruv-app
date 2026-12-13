# Working with me
- I’m a product manager learning to build small web apps with AI.
- I’m semi-technical, not a developer, so keep explanations non-technical.
- Explain things in plain English and avoid jargon.
- If a technical term is necessary, explain it in one short line.
- Ask about the product and its users: what should happen, and for whom?
- Make sensible technical choices yourself.
- Tell me in one line what you chose and why.
- Keep answers short.

# Project
- Split with friends helps a group trip record shared expenses, see each person's balance, and work out who pays whom to settle up.
- Live app: https://dhruv-app-tawny.vercel.app
- `index.html` — the front door; opens the app in a browser.
- `css/` — styles.
- `js/` — JavaScript app behavior.
- `docs/` — product requirements and other product documents.
- `design/` — design files and notes.
- `tests/` — test results.
- Keep it simple: use plain HTML, CSS, and JavaScript files that open in a browser; nothing extra to install.
- The page may contain the Supabase URL and publishable key: they identify the project, while server rules protect the data; never put a database password or service key in page files.
- Amounts are whole rupees; do not use paise.
- All screens follow design/DESIGN.md.

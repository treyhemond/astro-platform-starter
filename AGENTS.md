# Personal Site — Operating Rules

Trey Hemond's static personal site (`treyhemond.netlify.app`, Astro 5 + Tailwind CSS v4, no server functions), aimed at sales and communications employers. Global rules (`~\.claude\CLAUDE.md`) apply.

## Deploying (Netlify 300-credit monthly cap)
Each `main` build costs 15 credits (~20/month); Deploy Previews, branch deploys, and failed builds are free.
- **Default to PR previews:** Commit site changes to a feature branch, push, and open a PR against `main` for a free Deploy Preview (batch related changes into one PR). Push/merge directly to `main` only if Trey explicitly says to ship live.
- **Docs-only changes** (`README.md`, `AGENTS.md`, `CLAUDE.md`, `.vscode/`): push straight to `main` with `[skip netlify]` in the latest commit message. Never put `[skip netlify]` on a PR branch (squash merges carry it to `main`).
- Run `npm run build` and `npm run check` before pushing any site change. Keep every page static (server functions burn credits).

## Commands
- `npm run dev` (dev server on `:4321`) · `npm run build` · `npm run check` (`astro check`, 0 errors)
- `npm run pdf`: re-saves `public/Trey-Hemond-Resume.pdf` from `/resume` (run `npm run build` + `npm run preview` first; `/resume` must stay 1 printed page).

## Content & Design Constraints
- **Facts & privacy:** Career facts live in `src/data/resume.ts` and must match the General PDF résumé (never invent achievements/metrics/employers). Publish email, LinkedIn, and city only — no phone number or extra personal details unless Trey asks.
- **Politics framing:** Home page and `/work` list describe the work generically ("a campus group", "statewide fundraisers"); organization names appear only in individual project stories and `/resume`.
- **Content collections:** Add project stories under `src/content/work/` (no blog; `_` files are ignored templates) and fun projects under `src/content/after-hours/` (interactive ones get their own page in `src/pages/after-hours/`).
- **The dive & progressive enhancement:** Home page gradients flow continuously from surface to sea floor with ≥4.5:1 white-text contrast at every depth (new sections also register in `stops`). Keep `src/scripts/main.ts` dependency-free so pages work without JS. `netlify.toml` overrides Netlify UI settings.

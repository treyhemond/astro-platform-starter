# CLAUDE.md

Trey Hemond's personal site (aimed at sales and communications employers), built with Astro 5 and Tailwind CSS v4. It is fully static: no adapter or server functions. Every build of `main` is a Netlify production deploy. Deploys are rationed, so read **Deploying** before pushing.

## Deploying

The site is on Netlify's free plan: 300 credits a month, hard capped. Each production deploy (a build of `main`) costs 15 credits, so there are at most about 20 a month. Deploy Previews, branch deploys and failed builds are free.

- **Never push site changes straight to `main`.** Commit to a feature branch, push it, and open a pull request against `main`. Netlify builds a free Deploy Preview for the PR. The owner reviews it and merges, and the merge is the single production deploy.
- **Batch work.** Group related changes into one PR instead of opening several small ones.
- **Docs-only changes** (README.md, CLAUDE.md, `.vscode/`, nothing that affects the built site) may be pushed directly to `main`. Include `[skip netlify]` in the commit message so no build runs. Netlify only checks the latest commit in a push, so it must be the last one.
- **Never put `[skip netlify]` in commits on a PR branch.** A squash merge would carry the tag into `main` and silently skip the production deploy.
- Run `npm run build` and `npm run check` before pushing any branch that changes the site.

## Commands

- `npm run dev`: dev server on :4321
- `npm run build`: production build (must pass before pushing)
- `npm run check`: `astro check` type-checking (should report 0 errors)
- `npm run pdf`: re-saves `public/Trey-Hemond-Resume.pdf` from `/resume` with the installed Edge or Chrome. Run `npm run build` and `npm run preview` first

## Conventions

- **Career facts live in `src/data/resume.ts`** and match the General PDF résumé. Home page copy lives in `src/pages/index.astro`; nav, links and contact details in `src/config/site.ts`.
- **Politics:** the home page and the `/work` list say what was done ("a campus group", "statewide fundraisers"). Organization names appear only in the project stories and the résumé (owner's choice, December 2026).
- **Never invent achievements, metrics or employers.** Everything on the site must trace back to the owner's résumé or something they've said. Ask before adding claims.
- **Privacy:** the owner chose to publish email, LinkedIn and city only. No phone number, and no caregiving or family-health details (the Feb 2024–present career break is intentionally omitted).
- **Project stories (`work`) are a content collection** (`src/content.config.ts`). Add Markdown files rather than new pages. Files prefixed with `_` are templates and are ignored. Query through `src/lib/content.ts`. Each story's `art` (`school`, `reef`, `whale`, `submarine`) picks its illustration and water color from `src/lib/art.ts`. Press links go in `links`, with the outlet and month in `source`. There is no blog.
- **Styling:** shared tokens are in `@theme` in `src/styles/globals.css` (`bg-canvas`, `text-fg`, `text-muted`, `border-line`, `text-accent`…); After Hours overrides them with a night set. The home page, story pages and `/work` tiles are styled in `src/styles/dive.css`, inside the components layer. Avoid class names that are also Tailwind utilities (`ring`, `blur`…).
- **Layouts:** pages use `BaseLayout` (title and description props feed `BaseHead` for SEO), `ProseLayout` for Markdown entries, and `AfterHoursLayout` for `/after-hours/*`.
- **After Hours** (`/after-hours`) is the section for fun projects, linked from the sea floor of the home page and the footer, and open to search engines. Entries live in `src/content/after-hours/`. Interactive projects get their own `.astro` page in `src/pages/after-hours/`, and their entry's `href` points to it.
- **Home page ("the dive"):** sections go from surface to sea floor. Each gradient starts where the last one ended. White text needs 4.5:1 contrast at every depth. Illustrations are inline SVGs in `src/components/dive/`; the `#fish` symbol is defined in `FishSymbol.astro`, included once per page. A new section also needs an entry in `stops`.
- **JS:** keep it progressive and dependency-free in `src/scripts/main.ts`, opting in with data attributes (`data-header`, `data-gauge`, `data-copy`, `data-print`). Pages must work without JS.
- **Icons:** `<Icon name="..." />` reads from `src/lib/icons.ts` (Lucide-style 24×24 stroke paths).
- **Infrastructure:** `netlify.toml` holds the build command, Node version and headers; it overrides the Netlify UI. `/robots.txt` and the sitemap are generated at build time from `site` (Netlify's `URL`).
- **Photo:** `src/assets/headshot.jpg` (from the owner's LinkedIn), shown in the life ring.
- **Rendering:** every page is static. Keep it that way unless the owner asks: server functions use Netlify credits. If one is ever needed, add the adapter with `npx astro add netlify`.
- **Print:** `/resume` must stay a single printed page. After changing résumé data or styles, run `npm run pdf` and check that the file is still one page.
- **Formatting:** 4-space indent, single quotes, print width 160 (see `.prettierrc`).

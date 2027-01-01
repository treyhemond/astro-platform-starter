# Trey Hemond — personal site

My personal site: an [Astro](https://astro.build) site styled with [Tailwind CSS](https://tailwindcss.com) and deployed on [Netlify](https://www.netlify.com). It's fully static (no server functions).

The home page is **a dive**: one illustrated page that starts at the Gulf surface and sinks to the sea floor, getting darker on the way. Work is in the shallows, personal things are deeper, and **After Hours** (`/after-hours`, games and side projects) is the treasure chest at the bottom. The other pages are `/work`, one page per project story, and a printable `/resume`.

## Quick start

| Command         | Action                                   |
| :-------------- | :--------------------------------------- |
| `npm install`   | Install dependencies                     |
| `npm run dev`   | Start the dev server at `localhost:4321` |
| `npm run build` | Build the production site into `./dist/` |
| `npm run check` | Type-check `.astro` and `.ts` files      |
| `npm run pdf`   | Re-save the résumé PDF (see the script)  |

## Deploying

Netlify deploys every build of `main` to production. The free plan allows about **20 production deploys a month** (300 credits at 15 credits per deploy), so changes ship in batches:

1. **Verify locally and push batched edits directly to `main`:** run `npm run build && npm run check`, then push.
2. **Use a branch/PR Deploy Preview** only for major redesigns or when you want a preview URL before merging (previews are free).
3. **Docs-only commits** (like this README) go straight to `main` with `[skip netlify]` in the commit message, which skips the build. Don't use the tag on pull request commits: a squash merge would carry it into `main` and skip the deploy.

## Making changes

| I want to…                               | Edit                                                                                     |
| :--------------------------------------- | :--------------------------------------------------------------------------------------- |
| Update a job, skill, stat or education   | `src/data/resume.ts`. `/resume`, the School list and search-engine data all update from it. Then refresh the download: `npm run build`, `npm run preview`, and `npm run pdf` in a second terminal |
| Change home page copy or section order    | `src/pages/index.astro`                                                                  |
| Change nav, links or the After Hours intro | `src/config/site.ts`                                                                    |
| Add a case study                         | Copy `src/content/work/_template.md` to a new file and fill it in                        |
| Add something to After Hours             | Copy `src/content/after-hours/_template.md`. For an interactive page, also add a `.astro` page in `src/pages/after-hours/` (see `table-tennis.astro`) |
| Change the photo                         | Replace `src/assets/headshot.jpg` (square, 440 px or larger)                             |
| Re-theme colors or fonts                 | `src/styles/globals.css` for all pages, `src/styles/dive.css` for the home page and stories |
| Change an illustration                   | The inline SVGs in `src/components/dive/`                                                |
| Add a page                               | Create `src/pages/<name>.astro` using `BaseLayout`, then add it to `nav` in the config   |
| Add an icon                              | Paste the SVG's inner markup into `src/lib/icons.ts`                                     |

Content notes:

- The file name becomes the URL: `src/content/work/my-campaign.md` → `/work/my-campaign`.
- `draft: true` shows an entry in `npm run dev` but leaves it out of production builds.
- Files starting with `_` are ignored, so the templates never appear on the site.
- After Hours cards link to the entry's own page by default, or to `href` if set (a custom page or an external link like a playlist or photo album).
- The social preview image (`public/og-image.png`, 1200×630) is a static file. Regenerate it if your headline or numbers change.

## Project structure

```
src/
├── pages/                # /, /work, /resume, /after-hours, 404, robots.txt
├── config/site.ts        # Identity, nav and links
├── data/resume.ts        # Career facts: experience, leadership, skills, education
├── content/work/*.md     # One file per project story
├── content/after-hours/  # One file per fun project
├── components/dive/      # Home page illustrations and the depth gauge
├── components/layout/    # BaseHead (SEO/meta), Header, Footer
├── layouts/              # BaseLayout, ProseLayout, AfterHoursLayout (night theme)
├── scripts/main.ts       # Header, phone menu, depth gauge, copy and print buttons
└── styles/               # globals.css (tokens, shared classes, print) and dive.css (home page and stories)
```

## Design notes

- Each home page section's gradient starts on the color the previous one ended on. Keep that chain if you add a section, and add it to `stops` in `index.astro` so the depth gauge knows about it.
- Animations only move things (CSS transforms), and all of them stop under `prefers-reduced-motion`.
- Each result appears once on the home page. Political organization names stay in the stories and the résumé.
- `/resume` prints as one black-on-white page.

## Roadmap ideas

- [ ] Links to the national press coverage (`links` in the press story's front matter)
- [ ] Road trip photos
- [ ] More After Hours projects
- [ ] Custom domain in Netlify

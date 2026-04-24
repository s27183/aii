# AI Plan — interactive site

SvelteKit static site that presents `docs/ai-venture-plan.md` (EN) and
`docs/ai-venture-plan-vi.md` (VI) with theme + language switching.

Target deployment: **Cloudflare Pages** at `ai-plan.bigsmallai.com`.

## Local development

```sh
cd site
npm install
npm run dev -- --open
```

The `.md` sources live in `../docs/`. Editing them triggers HMR.

## Build

```sh
npm run build
# Output: ./build  (static, ready for any host)
npm run preview
```

## Deploy to Cloudflare Pages

### Option A — Git integration (recommended)

1. Push this repo to GitHub / GitLab / Bitbucket.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**, pick the repo.
3. Set the build config:
   - **Framework preset:** SvelteKit (static) — or leave as "None"
   - **Root directory:** `site`
   - **Build command:** `npm install && npm run build`
   - **Build output directory:** `build`
   - **Node version:** `22` (env var `NODE_VERSION=22`)
4. Save and deploy — first build lands on `<project>.pages.dev`.
5. **Custom domains** → **Set up a custom domain** → `ai-plan.bigsmallai.com`.
   Cloudflare creates the CNAME automatically if `bigsmallai.com` is on
   Cloudflare DNS; otherwise add `CNAME ai-plan → <project>.pages.dev`.

### Option B — Direct upload via Wrangler

```sh
npm install -g wrangler
wrangler login
npm run build
wrangler pages deploy build --project-name=ai-plan --branch=main
```

Attach `ai-plan.bigsmallai.com` in the Pages dashboard (Option A step 5).

## Structure

```
site/
  src/
    app.css                 global theme (light default) + prose styles
    app.html                inline theme/lang boot (no FOUC)
    lib/
      content.ts            imports docs/*.md (?raw), parses to HTML/TOC
      markdown.ts           markdown-it config, TOC extractor
      stores.svelte.ts      theme + language runes store
      components/
        TopBar.svelte       brand + toggles + mobile menu button
        Sidebar.svelte      scroll-spy TOC, mobile drawer
        Hero.svelte         custom two-pillar visual
        Progress.svelte     reading progress bar
        ThemeToggle.svelte  sun / moon
        LangToggle.svelte   EN / VI pill
        Icon.svelte         inline SVG icons
    routes/
      +layout.svelte        loads app.css
      +layout.ts            prerender = true
      +page.svelte          shell: TopBar + Sidebar + Hero + prose
  static/                   favicon, robots, _headers
  svelte.config.js          adapter-static, prerender='*'
```

## Editing content

The canonical sources are `docs/ai-venture-plan.md` and
`docs/ai-venture-plan-vi.md`. Edit the markdown; rebuild; deploy.

Hero copy (tagline, pillar blurbs, UI strings) lives in
`src/lib/content.ts`.

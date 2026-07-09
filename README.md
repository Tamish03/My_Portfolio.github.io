# Portfolio Scaffold

A ready-to-customize personal portfolio, built on the same architecture as
`harshitakalani.github.io`: the free **"Future Imperfect"** template by
[HTML5 UP](https://html5up.net) (CC BY 3.0 — free for personal/commercial use,
credit appreciated), extended with a custom JSON-driven project/post loader,
an off-canvas slide-out menu, multi-page category pagination, and an
achievements page. No build step, no framework — plain HTML/CSS/JS, so it
runs by just opening `index.html` or deploying to GitHub Pages / Netlify /
Vercel as static files.

## Folder guide

```
index.html              Homepage — your intro + "page 0" of the posts feed
Pages/
  page_01.html           Category page 1 (edit the title in posts-config.json)
  page_02.html           Category page 2
  achievements.html       Standalone achievements/awards list
Posts/
  template.html          Blank article shell — copy this for each new entry
  sample-post.html        Filled example so you can see the full structure
components/
  header.html, footer.html, menu.html   Reference copies of the shared chrome
  (NOTE: these are NOT auto-included — the markup is duplicated directly
   inside index.html / Pages/*.html / Posts/*.html, matching the original
   site's approach. Edit all copies together, or see "Suggested upgrade #1"
   below to fix this properly.)
posts-config.json        Single source of truth for every card in the sidebar feed
assets/css/               main.css (template core), enhanced.css (hover/animation
                           polish), sidebar-compact.css (spacing tweaks)
assets/js/posts-loader.js  Reads posts-config.json and renders the sidebar cards
                           + pagination dots for whichever page you're on
images/                   3 placeholder SVGs (logo, avatar, cover) — swap these
Resume/                   Drop your resume PDF here
```

## To make this yours

1. **Personal info** — replace every `YOUR-LINKEDIN`, `YOUR-GITHUB`,
   `YOUR-CHANNEL`, `your.email@example.com`, and `[Your Name]` placeholder.
   These appear in `index.html`, `Pages/*.html`, `Posts/*.html`, and
   `components/*.html`.
2. **Intro paragraph** — rewrite the `<p>` block in the `<article class="post">`
   of `index.html` (and mirror it in `Pages/page_01.html` / `page_02.html`).
3. **Images** — replace `images/logo-placeholder.svg`,
   `avatar-placeholder.svg`, and `cover-placeholder.svg` with real files
   (any format works — just update the `<img src="...">` references).
4. **Resume** — drop your PDF in `Resume/` and update the link in
   `index.html`, `Pages/page_01.html`, `Pages/page_02.html`, and
   `components/menu.html`.
5. **Projects/posts** — for each entry: copy `Posts/template.html`, fill it
   in, then add a matching object to `posts-config.json`. The `page` field
   controls which of the 3 pages it shows up on; `featured: true` doesn't
   change layout by default but is there for you to hook into (e.g. a
   "featured" badge — the CSS class `.featured-badge` already exists in
   `enhanced.css`, just isn't wired up to the loader yet).
6. **Achievements** — edit the `<ol>` list in `Pages/achievements.html`.

Full upgrade suggestions (what to add to make this genuinely stand out) are
in the chat where this was generated.

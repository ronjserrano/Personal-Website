# Personal Website

Portfolio of Ronald John S. Serrano — a static, monochrome site built with plain HTML, CSS, and JavaScript. No frameworks and no runtime dependencies.

The blog is powered by a separate private API (Express + Supabase); this repo only renders what the API publishes.

## Structure

```
index.html          Generated output — do not edit by hand
post.html           Generated article page — do not edit by hand
build.mjs           Assembles src/ into index.html and post.html
src/
  layout.html       Home page shell: head, header/nav, main, footer
  pages/post.html   Article page shell
  partials/         Header and footer shared by both pages
  sections/         One file per page section
css/                Styles split by concern, loaded in cascade order
js/                 Theme, navigation, footer year, blog/radar/article rendering
assets/             Images
```

## Editing

1. Change markup in `src/sections/*.html`, `src/pages/*.html`, or `src/partials/*.html`.
2. Change styles in `css/*.css` or scripts in `js/*.js`.
3. Rebuild the pages:

```sh
node build.mjs
```

4. Serve the folder over HTTP and preview:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/`. Using a server (rather than `file://`) keeps `fetch` behavior predictable.

## Blog data

The home page fetches published posts from the blog API at runtime:

- `GET /api/posts` — populates the Blog section
- `GET /api/radar` — merges featured `Research` and `AI / Improvisation` posts into Research Radar
- `GET /api/posts/:slug` — renders `post.html?slug=...`

The API base URL lives in `js/config.js` and switches by host:

- `localhost`, `127.0.0.1`, or a local file → `http://localhost:3000` (the local API)
- anything else → `https://personal-website-api-2cfd.onrender.com` (the deployed API)

Drafts never reach the public site — the API and database rules only return published posts.

If the API is unreachable, the Blog section shows a retry message and the static Research Radar entries stay visible.

## Running the whole thing locally

1. Start the API from the `Personal-Website-API` repo:

```sh
npm run dev
```

2. Start a static server for this repo on port 8000 (see above).
3. Open `http://localhost:8000/`. The API allows this origin by default.

## Deployment

GitHub Pages serves the repository root from the `main` branch, so commit the regenerated `index.html` and `post.html` along with any source changes. The API is deployed separately; update `js/config.js` with its public URL before publishing a build that expects live posts.

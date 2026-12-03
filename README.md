# Personal Website

Portfolio of Ronald John S. Serrano — a single-page, monochrome site built with plain HTML, CSS, and JavaScript. No frameworks and no runtime dependencies.

## Structure

```
index.html          Generated output — do not edit by hand
build.mjs           Assembles src/ into index.html
src/
  layout.html       Page shell: head, header/nav, main, footer
  sections/         One file per page section
css/                Styles split by concern, loaded in cascade order
js/                 Theme, mobile navigation, footer year
assets/             Images
```

## Editing

1. Change the markup in `src/sections/*.html` or `src/layout.html`.
2. Change styles in `css/*.css` or scripts in `js/*.js`.
3. Rebuild the page:

```sh
node build.mjs
```

4. Open `index.html` in a browser to preview.

## Deployment

GitHub Pages serves `index.html` from the `main` branch root, so commit the regenerated `index.html` along with your source changes.

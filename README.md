# sam3360.github.io

Personal portfolio for Samarth Chugh. Plain HTML, CSS and a little JavaScript. No build step, no framework, no npm packages.

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Structure

```
index.html            page content, SEO and social metadata
404.html              not-found page
assets/css/styles.css design tokens and all styles
assets/js/main.js     menu, nav highlight, redaction demo, copy-email button
assets/favicon.svg
assets/og-image.png   1200x630 social sharing image
robots.txt, sitemap.xml
.github/              funding file and the Pages deploy workflow (unchanged)
```

## Add or edit a project

Feature projects are `<article class="card">` blocks in `index.html`. Copy one, then change the kind, title, description, repository link and the three rows in its `<dl class="facts">`. Smaller projects are `<li class="row">` items under "Chat experiments".

## Design tokens

Colors, fonts and spacing are CSS variables at the top of `styles.css`. A dark theme follows the visitor's system setting.

## Fonts

Bricolage Grotesque and IBM Plex Mono load from Google Fonts, with system fonts as fallback. To self-host them, download the font files, add `@font-face` rules to `styles.css`, and remove the three Google Fonts `<link>` tags from `index.html` and `404.html`.

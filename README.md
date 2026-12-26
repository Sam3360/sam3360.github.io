# Samarth Chugh

**Learn. Build. Improve.**

The source of my personal portfolio: a fast, dependency-free static site that shows the software I build and publish as [Sam3360](https://github.com/Sam3360).

**Live site: [sam3360.github.io](https://sam3360.github.io)**

## About the site

The portfolio presents my open-source projects (SecretShield, FlowForge, DevScope and the Zap chat experiments) alongside a short introduction and ways to get in touch. The design is built around document markup: redaction bars and a soft tint for "found" text, a nod to what SecretShield does.

## Features

- **Redaction demo.** The hero illustrates SecretShield: it highlights three made-up secrets in a code sample, then redacts them. The toggle button reveals them again.
- **Light and dark themes.** A toggle in the header switches instantly. The first visit follows the system setting, and a manual choice is remembered in `localStorage`. A small inline script sets the theme before first paint, so there is no flash of the wrong theme.
- **Responsive layout.** Works from small phones to wide desktops, with a collapsible menu on mobile.
- **Accessible by default.** Semantic HTML, a skip link, visible keyboard focus, labelled controls, descriptive link text, and `prefers-reduced-motion` support.
- **Search and sharing metadata.** Page title and description, canonical URL, Open Graph and Twitter cards, JSON-LD (`Person`), `robots.txt` and `sitemap.xml`.
- **Sponsor page.** A dedicated page with four ways to support my work.
- **Custom 404 page.**
- **Copy-email button** and a floating Buy Me a Coffee link.

## Built with

- HTML5, CSS3 (custom properties, grid, flexbox) and vanilla JavaScript
- No framework, bundler, package manager or runtime dependencies
- [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) from Google Fonts, with system fonts as fallback
- GitHub Pages and GitHub Actions for hosting and deployment

## Project structure

```
.
├── index.html               Page content, SEO and social metadata
├── 404.html                 Not-found page
├── assets/
│   ├── css/styles.css       Design tokens, themes and all styles
│   ├── js/main.js           Theme toggle, menu, nav highlight, demo, copy button
│   ├── favicon.svg
│   └── og-image.png         1200×630 social sharing image
├── robots.txt
├── sitemap.xml
└── .github/
    ├── FUNDING.yml
    └── workflows/deploy.yml GitHub Pages deployment
```

## Run locally

There is nothing to install or build. Serve the folder with any static server:

```sh
git clone https://github.com/Sam3360/sam3360.github.io.git
cd sam3360.github.io
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Serving from the site root matters for the 404 page, which uses root-relative paths.

### Editing

- **Colors, fonts, spacing:** CSS variables at the top of `assets/css/styles.css`. The light palette is under `:root` and the dark palette under `:root[data-theme="dark"]`.
- **Add a project:** copy an `<article class="card">` block in `index.html` (or a `<li class="row">` in the chat experiments list) and change its text, link and facts.
- **Self-host the fonts:** download the font files, add `@font-face` rules to `styles.css`, and remove the Google Fonts `<link>` tags from `index.html` and `404.html`.
- **Using this as a template:** replace the hard-coded `https://sam3360.github.io` URLs in `index.html` (canonical, Open Graph, Twitter, JSON-LD), `sitemap.xml` and `robots.txt`.

## Deploy to GitHub Pages

The repository must be named `<username>.github.io` to publish at the root of that domain.

1. Push the site to the default branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Open the **Actions** tab, choose **Deploy to GitHub Pages**, and select **Run workflow**.

The workflow in `.github/workflows/deploy.yml` uploads the repository root as the Pages artifact. It currently runs only when started manually (`workflow_dispatch`). To deploy on every push instead, add this under `on:`:

```yaml
  push:
    branches: [main]
```

## Links

- Portfolio: <https://sam3360.github.io>
- GitHub: <https://github.com/Sam3360>
- Contact page: <https://sam3360.github.io/ContactMe>
- Support my work: <https://sam3360.github.io/sponsor>

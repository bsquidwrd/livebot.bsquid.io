# livebot.bsquid.io

Website for [Live Bot](https://github.com/bsquidwrd/livebot), built with [Eleventy](https://www.11ty.dev/) and hosted on Netlify.

## Local development

```bash
npm install
npm start
```

`npm start` serves the site at `http://localhost:8080` and reloads on changes. `npm run build` writes the site to `_site/`, which is what Netlify publishes (see `netlify.toml`).

## Layout

- `src/_includes/base.njk`: shared head, header, and footer
- `src/_includes/article.njk`: reading layout with an optional "On this page" sidebar, set with `toc` in front matter
- `src/_redirects`: Netlify redirects, copied into the build as is

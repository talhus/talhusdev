# Portfolio

Personal portfolio website for Talha Bay, built with Astro.

## Stack

- Astro
- TypeScript
- Source Serif 4 and Geist Mono (Google Fonts)

## Structure

```text
public/
  favicon.svg           Tab icon
src/
  content.config.ts     Articles content collection schema
  content/articles/     Markdown articles
  data/projects.ts      Selected projects list
  layouts/Layout.astro  Base layout and global styles
  pages/index.astro     Homepage
  pages/articles/       Article reader route
```

## Updating Content

- **Projects**: Edit `src/data/projects.ts`.
- **Articles**: Add a `.md` file under `src/content/articles/` with `title` and `date` frontmatter. Include `externalUrl` to link to an external post instead of rendering a local page.

## Commands

Requires Node.js >= 22.12.0.

```bash
npm install
npm run dev
npm run build
npm run preview
```

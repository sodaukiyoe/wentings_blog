---
title: 'How I publish to this blog'
description: 'My own reference for the Astro + GitHub Pages workflow that runs this site.'
pubDate: '2026-05-13'
---

This is a note-to-self about how the site you're reading actually gets published. Future me will forget; this is here so I don't have to figure it out twice.

## The stack

- **[Astro](https://astro.build/)** — static site generator. Posts are plain Markdown files under `src/content/blog/`.
- **GitHub Pages** — free static hosting, served from a `gh-pages`-style artifact built by GitHub Actions.
- **GitHub Actions** — the workflow at `.github/workflows/deploy.yml` rebuilds and redeploys on every push to `main`.

The whole thing is one repo: [`sodaukiyoe/wentings_blog`](https://github.com/sodaukiyoe/wentings_blog).

## Writing a new post

1. Create a Markdown file in `src/content/blog/`, e.g. `src/content/blog/my-post.md`.
2. Give it frontmatter:

   ```yaml
   ---
   title: 'A good title'
   description: 'One-line description for the index page and meta tags.'
   pubDate: '2026-05-13'
   ---
   ```

   Optional fields: `updatedDate`, `heroImage` (path to an image in `src/assets/`).

3. Write the body in normal Markdown below the frontmatter.

## Previewing locally

```bash
cd ~/blog
npm run dev
```

Open [http://localhost:4321](http://localhost:4321). The dev server hot-reloads on save.

To check a real production build before pushing:

```bash
npm run build
npm run preview
```

## Publishing

```bash
git add .
git commit -m "post: my new post"
git push
```

That's it. GitHub Actions picks up the push, builds the site, and deploys to [sodaukiyoe.github.io/wentings_blog](https://sodaukiyoe.github.io/wentings_blog/) within a couple of minutes.

To check on a deploy: `gh run list --repo sodaukiyoe/wentings_blog --limit 3`, or the [Actions tab](https://github.com/sodaukiyoe/wentings_blog/actions) on GitHub.

## Gotchas worth remembering

- **Node version.** Astro 6 requires Node ≥22.12. The workflow pins `node-version: 22`; my local machine has Node 22 via `nvm`. If a build fails with "Node.js vXX is not supported by Astro," that's the cause.
- **`base` path.** Because this is hosted at `sodaukiyoe.github.io/wentings_blog/` (not the root domain), `astro.config.mjs` has `base: '/wentings_blog/'`. Internal links should use Astro's `<a href={`${import.meta.env.BASE_URL}…`}>` pattern, not bare `/foo`, or they'll 404 in production.
- **Public repo.** GitHub Pages on the free plan requires a public repo. The source is visible at the repo URL.

## Why Astro

I picked it over Hugo and Jekyll because the templating is just `.astro` components (close enough to HTML+JSX that I don't have to learn a new DSL), and Markdown posts get type-checked frontmatter via Zod — typos in `pubDate` fail the build instead of silently breaking the index page.

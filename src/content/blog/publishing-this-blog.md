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

The whole thing is one repo: [`sodaukiyoe/sodaukiyoe.github.io`](https://github.com/sodaukiyoe/sodaukiyoe.github.io). The repo name matches the username-dot-github-dot-io convention, which is what makes the site serve at the root URL instead of a `/repo-name/` subpath.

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

That's it. GitHub Actions picks up the push, builds the site, and deploys to [sodaukiyoe.github.io](https://sodaukiyoe.github.io/) within a couple of minutes.

To check on a deploy: `gh run list --repo sodaukiyoe/sodaukiyoe.github.io --limit 3`, or the [Actions tab](https://github.com/sodaukiyoe/sodaukiyoe.github.io/actions) on GitHub.

## Gotchas worth remembering

- **Node version.** Astro 6 requires Node ≥22.12. The workflow pins `node-version: 22`. If a build fails with "Node.js vXX is not supported by Astro," that's the cause.
- **Public repo.** GitHub Pages on the free plan requires a public repo. The source is visible at the repo URL.
- **Don't rename the repo.** Renaming away from `sodaukiyoe.github.io` would either break the site or push it to a `/subpath/` URL — and any hardcoded `/foo` links in the templates would 404 in production. If I ever do, I'd need to add `base: '/<new-name>/'` to `astro.config.mjs` and patch every `href="/…"` in `src/components/` to use `import.meta.env.BASE_URL`.

## Why Astro

I picked it over Hugo and Jekyll because the templating is just `.astro` components (close enough to HTML+JSX that I don't have to learn a new DSL), and Markdown posts get type-checked frontmatter via Zod — typos in `pubDate` fail the build instead of silently breaking the index page.

---
title: 'How I publish to this blog'
sticky: 0
categories: 'Meta'
abbrlink: publishing-this-blog
description: 'My own reference for the Astro + GitHub Pages workflow that runs this site.'
date: 2026-05-13
updated: 2026-05-13
---

This is a note-to-self about how the site you're reading actually gets published. Future me will forget; this is here so I don't have to figure it out twice.

## The stack

- **[Astro](https://astro.build/)** with the [Astrofly](https://github.com/mocusez/astro-astrofly) theme — static site generator, bilingual EN/ZH, with Pagefind search and PWA support baked in.
- **GitHub Pages** — free static hosting from the repo named `sodaukiyoe.github.io`, which is what makes the site serve at the root URL.
- **GitHub Actions** — `.github/workflows/deploy.yml` rebuilds and redeploys on every push to `main`.

Source repo: [`sodaukiyoe/sodaukiyoe.github.io`](https://github.com/sodaukiyoe/sodaukiyoe.github.io).

## Writing a new post

The fastest way is the theme's CLI:

```bash
cd ~/blog
pnpm newpage
```

It prompts for language (en / zh-CN), title, and category, then generates a Markdown file with the right frontmatter in `content/blog/<lang>/`.

If creating one manually, the frontmatter has to match the schema in `src/content.config.ts`:

```yaml
---
title: 'A good title'
sticky: 0
categories: 'Category name'
abbrlink: a-unique-slug
description: 'One-line description.'
date: 2026-05-13
updated: 2026-05-13
---
```

Required: `title`, `categories`, `abbrlink`, `date`, `updated`. Optional: `sticky`, `cover`, `description`. Body is normal Markdown below.

## Previewing locally

```bash
pnpm dev
```

Opens at [localhost:4321](http://localhost:4321). Hot-reloads on save.

For a production-equivalent check:

```bash
pnpm build
pnpm preview
```

`pnpm build` runs `astro check` first — type errors in components or schema violations in post frontmatter will fail the build before deploy.

## Publishing

```bash
git add .
git commit -m "post: my new post"
git push
```

GitHub Actions picks up the push, runs the build, and deploys to [sodaukiyoe.github.io](https://sodaukiyoe.github.io/) within a couple of minutes.

To watch a deploy: `gh run watch --repo sodaukiyoe/sodaukiyoe.github.io` or the [Actions tab](https://github.com/sodaukiyoe/sodaukiyoe.github.io/actions).

## Gotchas worth remembering

- **Node version.** Astro 6 needs Node ≥22.12. Workflow is pinned to Node 22.
- **Package manager.** Astrofly uses `pnpm` (enabled locally via `corepack enable pnpm`). The deploy workflow auto-detects the lockfile.
- **Public repo required.** GitHub Pages on the free plan won't serve from a private repo.
- **Don't rename the repo.** It's named `sodaukiyoe.github.io` so the site serves at the root URL. Renaming would push it to a `/subpath/` URL and break absolute links in the theme.

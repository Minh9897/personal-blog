# Minh's Blog

Personal blog built with [Next.js](https://nextjs.org) and [TinaCMS](https://github.com/tinacms/tinacms).

Content lives as Markdown/MDX and JSON files in this repository, edited visually at `/admin` through TinaCMS and queried with Tina's GraphQL API.

## Requirements

- Node.js Active LTS (see `.nvmrc`)
- pnpm
- Optional: a [Tina Cloud](https://app.tina.io) account for cloud-backed editing and hosting

## Local development

```bash
pnpm install
pnpm dev
```

URLs:

- http://localhost:3000 — the blog
- http://localhost:3000/admin — TinaCMS editor (local mode when no Tina Cloud credentials are set)
- http://localhost:4001/altair/ — GraphQL playground

## Content

| Path | Purpose |
| --- | --- |
| `content/posts/` | Blog posts (MDX) |
| `content/authors/` | Author profiles |
| `content/tags/` | Post tags |
| `content/pages/about.mdx` | About page |
| `content/home/index.json` | Landing page copy |
| `content/global/index.json` | Site name, nav links, footer, theme |
| `tina/config.tsx` | TinaCMS config and collections |
| `tina/collection/` | Collection schemas |

The home page and `/posts` list all posts, newest first.

## Build

```bash
pnpm build-local   # build without Tina Cloud credentials
pnpm build         # requires NEXT_PUBLIC_TINA_CLIENT_ID and TINA_TOKEN
```

To enable cloud editing, copy `.env.example` to `.env`, uncomment the variables, and fill in values from your Tina Cloud project.

## Deployment

- **GitHub Pages**: push to `main`, set Pages source to GitHub Actions. Add `NEXT_PUBLIC_TINA_CLIENT_ID` and `TINA_TOKEN` repository secrets. Static export; edit/admin requires Tina Cloud.
- **Cloudflare Workers**: OpenNext config and `wrangler.jsonc` are included. Add `NEXT_PUBLIC_TINA_CLIENT_ID` and `TINA_TOKEN` as build variables in the Worker settings.

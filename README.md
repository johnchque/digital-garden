# John Choque — Digital Garden

My personal site and digital garden: essays, notes, a feed of short posts and photos, and a workbench of projects I've built.

**Live site:** [johnchque-garden.netlify.app](https://johnchque-garden.netlify.app)

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Netlify](https://img.shields.io/badge/Deployed_on-Netlify-00C7B7?logo=netlify&logoColor=white)

## What's inside

| Section | What it is |
| :-- | :-- |
| **Garden** | Essays and notes that grow over time, each marked *seedling*, *budding* or *evergreen* by how finished it is. |
| **Feed** | One stream for short posts, reflections and photo albums. |
| **Workbench** | Projects of every kind: startups, organizations, videos, books and comics. |

## How it's built

I write everything in [Obsidian](https://obsidian.md), and the same Markdown files become the site with no conversion step. A few custom [rehype](https://github.com/rehypejs/rehype) plugins make that possible:

- **Wikilinks:** `[[note-name]]` links work in Obsidian and turn into real links on the site. Links to drafts stay plain text.
- **Sidenotes:** Markdown footnotes appear in the margin next to the line that cites them on wide screens, and as a list at the end on phones.
- **Photos:** a plain Markdown image becomes a responsive `<figure>` served through ImageKit. Posts with photos turn into carousels in the feed.
- **Videos:** a YouTube or `.mp4` link on its own line becomes an embedded player. YouTube videos load only when clicked, so pages stay light.

Other details:

- Typed content collections with schema validation (Astro content layer and Zod)
- Dark mode that follows the system setting and remembers your choice
- A progressive blur behind the header, built from eight stacked `backdrop-filter` layers
- Sitemap, Open Graph image and a custom 404 page

The reasoning behind these choices, including experiments I tried and dropped, is in the [decisions log](docs/decisions.md).

## Project structure

```text
src/
├── content/      # Markdown content, also an Obsidian vault
│   ├── essays/
│   ├── notes/
│   ├── feed/
│   └── workbench/
├── components/   # Astro components (cards, carousel, garden list…)
├── layouts/      # Shared page layout, header and theme
├── lib/          # rehype plugins and content helpers
└── pages/        # Routes
```

## Running locally

Requires Node.js 22.12 or newer and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # production build in ./dist
pnpm preview    # serve the production build
```

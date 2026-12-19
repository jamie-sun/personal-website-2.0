# personal-website 2.0

Jamie Sun's portfolio, rebuilt with [Astro](https://astro.build)

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # type-checks, then outputs a static site to dist/
pnpm preview    # serve the built site locally
pnpm format     # format with Prettier (pnpm format:check to verify)
```

## Editing content

Content is managed with [Keystatic](https://keystatic.com) in local mode:

1. Run `pnpm dev` and open http://127.0.0.1:4321/keystatic
2. Edit and press **Save**: changes are written to the JSON files in `src/content/` (uploaded images to
   `src/assets/projects/<slug>/` and `src/assets/skills/<slug>/`) and show up on the dev site straight away.
3. Commit the changed files and deploy as usual.

The admin only exists while `pnpm dev` runs, so the deployed site stays fully static.

| In the admin                                  | File                         |
| --------------------------------------------- | ---------------------------- |
| Site settings (name, page title, description) | `src/content/settings.json`  |
| Hero, About, Achievements, Skills, Experience | `src/content/<section>.json` |
| Work (subtitle + projects, drag to reorder)   | `src/content/work.json`      |

Skill icons are uploaded per skill in the admin. SVGs are inlined into the page; PNG, JPG and WebP
are resized to 50px (plus a 2x version) and converted to WebP at build time.
The content structure is defined in `keystatic.config.ts`; `src/lib/content.ts` reads it for the site.

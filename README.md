# OctaGrid website

The landing page for [OctaGrid](https://github.com/OctaGrid-apps/OctaGrid), a local-first desktop dashboard for 3D printer fleets. It is a single static page built with [Astro](https://astro.build), hosted on Cloudflare Workers at https://octagrid.org.

## Develop

Requires Node.js 22.23.4 or newer (see `.node-version`).

```powershell
npm install
npm run dev
```

The site runs at http://localhost:4321.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally (use this to test the Content Security Policy) |
| `npm run preview:worker` | Build, then serve `dist/` with Wrangler the way Cloudflare does, including `_headers` and the 404 page |

## Project layout

```text
public/                 favicon, Open Graph image, robots.txt, Cloudflare _headers
wrangler.jsonc          Cloudflare Workers config (static assets from dist/)
src/
  assets/logo.png       app icon (from OctaGrid.Client.Desktop/Assets)
  components/           one component per page section
  layouts/Base.astro    <head>, meta tags, global styles
  layouts/Legal.astro   layout for Markdown pages such as the privacy policy
  lib/links.ts          GitHub, Store and download links
  pages/index.astro     the page
  pages/404.astro       not-found page
  pages/privacy.md      app privacy policy, linked from the Microsoft Store listing
  styles/global.css     colour tokens, typography, buttons
```

### SEO and security

- `site` in `astro.config.mjs` is `https://octagrid.org`. It drives the canonical link, the Open Graph tags and the sitemap.
- [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/) writes `sitemap-index.xml`, linked from `<head>` and `robots.txt`.
- `src/pages/404.astro` becomes `404.html`. `not_found_handling: "404-page"` in `wrangler.jsonc` makes Cloudflare serve it, with a 404 status, for unknown URLs.
- `security.csp` adds a Content-Security-Policy `<meta>` with hashes for the styles and scripts Astro bundles. It only applies to `astro build` and `astro preview`, not `astro dev`, so check new work with `npm run build && npm run preview`. Inline `style="..."` attributes are blocked by it: style with classes instead.
- `build.inlineStylesheets: always` puts the CSS in the HTML, saving a request on this one-page site.

### Fonts

Inter (body) and Space Grotesk (headings) are set up in the `fonts` section of `astro.config.mjs`. Astro downloads them from Google Fonts at build time and serves them from this site, so visitors never connect to Google. Each family is loaded in `src/layouts/Base.astro` with `<Font cssVariable="...">`, and `src/styles/global.css` points `--font-sans` and `--font-display` at those variables.

### Icons

Icons come from [astro-icon](https://github.com/natemoo-re/astro-icon) with two Iconify sets:

- [Fluent UI System Icons](https://icon-sets.iconify.design/fluent/) (`fluent:print-24-regular`), the set the OctaGrid app uses
- [Font Awesome Brands](https://icon-sets.iconify.design/fa7-brands/) (`fa7-brands:github`) for logos

```astro
---
import { Icon } from 'astro-icon/components';
---
<Icon name="fluent:print-24-regular" size={24} />
```

Only the icons listed under `include` in `astro.config.mjs` are bundled. To use a new icon, add its name there first, or the build fails. Without `size`, an icon is `1em`.

### Download links

The Installer and Portable buttons use `INSTALLER_URL` and `PORTABLE_URL` from `src/lib/links.ts`. Both point to the GitHub Releases page for now.

## Deploy on Cloudflare Workers

The site is an assets-only Worker: there is no Worker script, and Cloudflare serves the files in `dist/` as set in `wrangler.jsonc`.

1. Push this folder to a GitHub repository.
2. In the Cloudflare dashboard: **Workers & Pages → Create**, import the repository, and use these build settings:
   - Build command: `npx astro build`
   - Deploy command: `npx wrangler deploy`
3. In the Worker's settings, add `octagrid.org` as a custom domain.

The build uses the Node.js version in `.node-version` and the Wrangler version in `package.json`. Every push to the production branch deploys.

# Samin Ahsan — Portfolio

Personal portfolio website built with **Next.js** and statically exported to plain HTML/CSS/JS. There is no backend or server runtime — `npm run build` produces a fully static site in `out/`.

## Tech stack

- **Next.js 16** (App Router, `output: 'export'`)
- **React 19**
- **HeroUI v3** (`@heroui/react`, `@heroui/styles`) + **Tailwind CSS v4** + **next-themes**
- **Gravity UI icons** (`@gravity-ui/icons`) and Google Fonts (Rubik, Space Grotesk)
- **GitHub Pages** via `gh-pages`

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and preview

```bash
npm run build   # generates the static site in ./out
npm start       # serves ./out locally via `npx serve`
```

## Deploy

The site is deployed to GitHub Pages (`gh-pages` branch):

```bash
npm run deploy
```

This runs `next build` and pushes the contents of `out/` (including `.nojekyll` and `CNAME`) using `gh-pages`.

## Updating resume and social links

Edit `src/content/site.json` to update the portrait, resume links (Google Drive), and email/social profile links. Paste a Google Drive share link into `portrait`; it is converted to a direct image URL automatically. The navbar, profile panel, mobile drawer, contact section, and footer read from this file.

## Structure

```text
src/
  app/
    layout.js             # root layout + metadata
    providers.js          # next-themes provider (dark default)
    page.js               # server entry: parses research.bib, composes sections
    globals.css           # Tailwind v4 + HeroUI imports, theme tokens, fonts
  components/
    layout/               # PortfolioShell (client state), Navbar, ThemeToggle, ProfileNavigation
    sections/             # About, Research, Experiences, Skills, Hobbies, Projects, Contact, TravelMap
    ui/                   # CopyButton, ProfileAvatar, SectionHeading, ProjectTile, TimelineSection
  content/                # site config, section data (JSON), research.bib
  lib/                    # parseBibtex.js
public/                   # static assets (favicon, manifest, robots.txt, CNAME, .nojekyll)
next.config.mjs           # static export configuration
jsconfig.json             # `@/*` import alias to src/
postcss.config.mjs        # Tailwind CSS v4 PostCSS plugin
opencode.json             # project-scoped HeroUI MCP server configuration
```

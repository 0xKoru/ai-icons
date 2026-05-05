# ai-icons

Visual asset reference for AI coding agents — Claude Code, Codex, and GitHub Copilot.

Covers 10 open-source icon and SVG libraries with CDN URLs, npm packages, icon name cross-references, and ready-to-use code examples for React and HTML.

---

## What's inside

| File | Purpose |
|---|---|
| [`skill.md`](skill.md) | Claude Code skill — decision tree, patterns, gotchas |
| [`AGENTS.md`](AGENTS.md) | Codex / GitHub Copilot reference |
| [`data/libraries.json`](data/libraries.json) | Full metadata + CDN patterns + icon names per library |
| [`data/top-icons.json`](data/top-icons.json) | 50 universal icons mapped across all libraries |
| [`examples/react-icons.tsx`](examples/react-icons.tsx) | React copy-paste examples |
| [`examples/html-icons.html`](examples/html-icons.html) | HTML/CDN copy-paste examples |

---

## Libraries

| Library | Best for | npm | CDN |
|---|---|---|---|
| [Lucide](https://lucide.dev) | React UI icons (default) | `lucide-react` | `unpkg.com/lucide-static/icons/{name}.svg` |
| [Tabler](https://tabler.io/icons) | 5000+ icons | `@tabler/icons-react` | `unpkg.com/@tabler/icons/icons/{name}.svg` |
| [Heroicons](https://heroicons.com) | Tailwind projects | `heroicons` | `unpkg.com/heroicons/24/outline/{name}.svg` |
| [Bootstrap Icons](https://icons.getbootstrap.com) | Bootstrap projects | `bootstrap-icons` | `cdn.jsdelivr.net/npm/bootstrap-icons/icons/{name}.svg` |
| [Remix Icons](https://remixicon.com) | Line + fill dual style | `remixicon` | `cdn.jsdelivr.net/npm/remixicon/icons/{Cat}/{name}.svg` |
| [Feather](https://feathericons.com) | Minimal / legacy | `feather-icons` | `unpkg.com/feather-icons/dist/icons/{name}.svg` |
| [Simple Icons](https://simpleicons.org) | Brand logos | `simple-icons` | `cdn.simpleicons.org/{slug}` |
| [Gilbarbara Logos](https://github.com/gilbarbara/logos) | Colored tech logos | `@gilbarbara/logos-react` | `cdn.jsdelivr.net/npm/@gilbarbara/logos/logos/{name}.svg` |
| [SF Symbols SVG](https://github.com/brendanballon/sfsymbols-svg) | Apple/iOS style | — | raw GitHub |
| [TheSVG](https://github.com/glincker/thesvg) | Illustrations | — | raw GitHub |

---

## Quick start

### Use as a Claude Code skill

```bash
# Add to your project
curl -o skill.md https://raw.githubusercontent.com/0xKoru/ai-icons/main/skill.md
```

Or reference it directly from Claude Code by pointing to this repo's `skill.md`.

### Use in React

```tsx
// Default: lucide-react
npm install lucide-react
import { Home, Search, User } from 'lucide-react'
<Home size={24} strokeWidth={1.5} className="text-gray-600" />
```

### Use in HTML (no build step)

```html
<!-- Bootstrap Icons -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.min.css">
<i class="bi bi-house" style="font-size: 1.5rem;"></i>

<!-- Lucide via img -->
<img src="https://unpkg.com/lucide-static/icons/home.svg" width="24" height="24">

<!-- Brand logo -->
<img src="https://cdn.simpleicons.org/github" width="24" height="24">
```

---

## Decision tree

```
Need an icon?
├── Brand logo (GitHub, Stripe, X...)       →  simple-icons
├── Colored tech logo (React, Docker...)    →  gilbarbara-logos
├── Apple / iOS style UI                    →  sf-symbols
├── Tailwind CSS project                    →  heroicons
├── SVG illustration                        →  thesvg
├── Bootstrap project                       →  bootstrap-icons
└── General UI?
    ├── React (default)                     →  lucide-react
    ├── Need 5000+ options                  →  tabler-icons
    ├── Need line/fill dual style           →  remix-icons
    └── Legacy feather project              →  feather-icons
```

---

## Icon name cross-reference (top 10)

| Concept | lucide | heroicons | bootstrap | remix |
|---|---|---|---|---|
| home | `home` | `home` | `house` | `home-line` |
| search | `search` | `magnifying-glass` | `search` | `search-line` |
| close | `x` | `x-mark` | `x-lg` | `close-line` |
| trash | `trash-2` | `trash` | `trash3` | `delete-bin-line` |
| mail | `mail` | `envelope` | `envelope` | `mail-line` |
| filter | `filter` | `funnel` | `funnel` | `filter-line` |
| external link | `external-link` | `arrow-top-right-on-square` | `box-arrow-up-right` | `external-link-line` |
| refresh | `refresh-cw` | `arrow-path` | `arrow-clockwise` | `refresh-line` |
| copy | `copy` | `document-duplicate` | `clipboard` | `file-copy-line` |
| share | `share-2` | `share` | `share` | `share-line` |

Full 50-icon mapping: [`data/top-icons.json`](data/top-icons.json)

---

## Sources

- https://github.com/lucide-icons/lucide
- https://github.com/tabler/tabler-icons
- https://github.com/tailwindlabs/heroicons
- https://github.com/twbs/icons
- https://github.com/Remix-Design/RemixIcon
- https://github.com/feathericons/feather
- https://github.com/simple-icons/simple-icons
- https://github.com/gilbarbara/logos
- https://github.com/brendanballon/sfsymbols-svg
- https://github.com/glincker/thesvg

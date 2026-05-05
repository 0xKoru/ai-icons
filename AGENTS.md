# Visual Assets Reference — Icon Libraries for AI Agents

This file provides structured guidance for AI coding agents (GitHub Copilot, Codex, etc.)
on how to use the 10 open-source visual asset libraries in this repo.

---

## Library Selection Guide

| Need | Library | npm | CDN base |
|---|---|---|---|
| Brand logos (GitHub, Stripe…) | simple-icons | `simple-icons` | `https://cdn.simpleicons.org/{slug}` |
| Colored tech logos (React, Docker…) | gilbarbara-logos | `@gilbarbara/logos-react` | `https://cdn.jsdelivr.net/npm/@gilbarbara/logos/logos/{name}.svg` |
| Apple/iOS-style icons | sf-symbols | — | `https://raw.githubusercontent.com/brendanballon/sfsymbols-svg/main/svg/{name}.svg` |
| Tailwind CSS projects | heroicons | `heroicons` | `https://unpkg.com/heroicons/24/outline/{name}.svg` |
| SVG illustrations | thesvg | — | `https://raw.githubusercontent.com/glincker/thesvg/main/{name}.svg` |
| Bootstrap projects | bootstrap-icons | `bootstrap-icons` | `https://cdn.jsdelivr.net/npm/bootstrap-icons/icons/{name}.svg` |
| **React UI (default)** | **lucide-react** | **`lucide-react`** | `https://unpkg.com/lucide-static/icons/{name}.svg` |
| 5000+ icons | tabler-icons | `@tabler/icons-react` | `https://unpkg.com/@tabler/icons/icons/{name}.svg` |
| Dual line/fill style | remix-icons | `remixicon` | `https://cdn.jsdelivr.net/npm/remixicon/icons/{Category}/{name}.svg` |
| Legacy feather | feather-icons | `feather-icons` | `https://unpkg.com/feather-icons/dist/icons/{name}.svg` |

**Default rule:** When no specific library is requested, use `lucide-react` for React and Bootstrap Icons for plain HTML.

---

## Icon Name Cross-Reference (Top 20)

| Concept | lucide | tabler | heroicons | bootstrap | remix |
|---|---|---|---|---|---|
| home | `home` | `home` | `home` | `house` | `home-line` |
| search | `search` | `search` | `magnifying-glass` | `search` | `search-line` |
| user | `user` | `user` | `user` | `person` | `user-line` |
| menu | `menu` | `menu` | `bars-3` | `list` | `menu-line` |
| settings | `settings` | `settings` | `cog-6-tooth` | `gear` | `settings-line` |
| close/x | `x` | `x` | `x-mark` | `x-lg` | `close-line` |
| edit | `edit` | `edit` | `pencil-square` | `pencil` | `edit-line` |
| trash | `trash-2` | `trash` | `trash` | `trash3` | `delete-bin-line` |
| download | `download` | `download` | `arrow-down-tray` | `download` | `download-line` |
| upload | `upload` | `upload` | `arrow-up-tray` | `upload` | `upload-line` |
| filter | `filter` | `filter` | `funnel` | `funnel` | `filter-line` |
| mail | `mail` | `mail` | `envelope` | `envelope` | `mail-line` |
| phone | `phone` | `phone` | `phone` | `telephone` | `phone-line` |
| lock | `lock` | `lock` | `lock-closed` | `lock` | `lock-line` |
| alert | `alert-triangle` | `alert-triangle` | `exclamation-triangle` | `exclamation-triangle` | `alert-line` |
| info | `info` | `info-circle` | `information-circle` | `info-circle` | `information-line` |
| refresh | `refresh-cw` | `refresh` | `arrow-path` | `arrow-clockwise` | `refresh-line` |
| bookmark | `bookmark` | `bookmark` | `bookmark` | `bookmark` | `bookmark-line` |
| share | `share-2` | `share` | `share` | `share` | `share-line` |
| copy | `copy` | `copy` | `document-duplicate` | `clipboard` | `file-copy-line` |

Full 50-icon cross-reference: `data/top-icons.json`
Full library metadata + all icon names: `data/libraries.json`

---

## Code Patterns

### React — Lucide (default)

```tsx
npm install lucide-react

import { Home, Search, Settings, Bell, User } from 'lucide-react'

// Usage
<Home size={24} strokeWidth={1.5} className="text-gray-600" />
<Search size={20} className="text-gray-400" />
```

### React — Tabler Icons

```tsx
npm install @tabler/icons-react

// Naming: "Icon" + PascalCase(icon-name)
// home → IconHome | brand-github → IconBrandGithub
import { IconHome, IconBrandGithub, IconAlertCircle } from '@tabler/icons-react'

<IconHome size={24} stroke={1.5} />
```

### React — Heroicons (Tailwind projects)

```tsx
npm install heroicons

// Naming: PascalCase + "Icon"
// home → HomeIcon | magnifying-glass → MagnifyingGlassIcon
import { HomeIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { HomeIcon as HomeSolid } from '@heroicons/react/24/solid'

<HomeIcon className="w-6 h-6 text-gray-600" />
```

### React — Simple Icons (brand logos)

```tsx
npm install simple-icons

import { siGithub, siVercel, siReact } from 'simple-icons'

const BrandIcon = ({ icon, size = 24, color }) => (
  <svg role="img" viewBox="0 0 24 24" width={size} height={size}
    fill={color || `#${icon.hex}`}
    dangerouslySetInnerHTML={{ __html: icon.path }} />
)

<BrandIcon icon={siGithub} />
<BrandIcon icon={siVercel} color="#000" />
```

### React — Gilbarbara Logos (colored tech logos)

```tsx
npm install @gilbarbara/logos-react

import { Logo } from '@gilbarbara/logos-react'

<Logo name="react" height={40} />
<Logo name="nextjs" height={32} />
<Logo name="tailwindcss" height={32} />
```

### HTML — Bootstrap Icons (CSS class approach)

```html
<link rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.min.css">

<i class="bi bi-house" style="font-size: 1.5rem;"></i>
<i class="bi bi-search" style="font-size: 1.25rem; color: #6c757d;"></i>
```

### HTML — Lucide (img approach)

```html
<img src="https://unpkg.com/lucide-static/icons/home.svg" width="24" height="24"
     alt="Home" style="color: #374151;">
```

### HTML — Simple Icons (brand logos)

```html
<!-- Monochrome, CDN returns SVG -->
<img src="https://cdn.simpleicons.org/github" width="24" height="24" alt="GitHub">
<img src="https://cdn.simpleicons.org/github/white" width="24" height="24" alt="GitHub">
<!-- With custom hex color: cdn.simpleicons.org/{slug}/{hex} -->
<img src="https://cdn.simpleicons.org/react/61DAFB" width="24" height="24" alt="React">
```

### HTML — Remix Icons (CSS class approach)

```html
<link rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/remixicon/fonts/remixicon.css">

<!-- All icons have -line (outline) or -fill variants -->
<i class="ri-home-line"></i>
<i class="ri-heart-fill" style="color: red;"></i>
```

### HTML — Feather Icons

```html
<script src="https://unpkg.com/feather-icons"></script>
<i data-feather="home"></i>
<i data-feather="search" data-feather-color="#6b7280"></i>
<script>feather.replace({ 'stroke-width': 1.5 });</script>
```

---

## Sizing Conventions

| Context | Size |
|---|---|
| Inline text / badge | 14–16px |
| Button icon | 18–20px |
| General UI | 24px (default) |
| Feature / section header | 32–40px |
| Hero / illustration | 48px+ |

---

## Accessibility Rules

Always include one of:
- `aria-label="Home"` on the icon element
- `aria-hidden="true"` + visible text label next to it

```tsx
// With label
<Home aria-label="Go to homepage" size={24} />

// Decorative (has text)
<Home aria-hidden="true" size={24} />
<span>Home</span>
```

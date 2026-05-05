# AI Icons Skill — Visual Assets Reference for Claude Code

You have access to a curated reference of 10 open-source icon and visual asset libraries.
Use this skill whenever you need to add icons, logos, or illustrations to a UI.

---

## Step 1 — Pick the Right Library

```
What do you need?
│
├── Brand/company logo (GitHub, Stripe, X, Vercel...)  →  simple-icons
├── Tech stack logo (React, Docker, AWS...) colored    →  gilbarbara-logos
├── Apple / iOS style UI                               →  sf-symbols
├── Tailwind CSS project                               →  heroicons
├── SVG illustration (empty state, hero, onboarding)  →  thesvg
├── Bootstrap project                                  →  bootstrap-icons
│
└── General UI icon? ──────────────────────────────────────────────────┐
    ├── React/Next.js (default)                        →  lucide-react  │
    ├── Need 5000+ options                             →  tabler-icons  │
    ├── Need -line/-fill dual style                    →  remix-icons   │
    └── Legacy feather-based codebase                 →  feather-icons  │
                                                                        ┘
```

**Default for React UI:** `lucide-react` — best maintained, cleanest API, 1400+ icons.

---

## Step 2 — Find the Icon Name

Check `data/top-icons.json` first — it maps 50 universal icons across all libraries.

Example: looking for "home" icon:
- lucide: `home`
- heroicons: `home`
- bootstrap: `house`
- sf-symbols: `house`
- remix: `home-line`

For icons not in top-icons.json, use the search URLs:
- Lucide: https://lucide.dev/icons/
- Tabler: https://tabler.io/icons
- Heroicons: https://heroicons.com/
- Bootstrap: https://icons.getbootstrap.com/
- Remix: https://remixicon.com/
- Feather: https://feathericons.com/
- Simple Icons: https://simpleicons.org/

Full icon name lists are in `data/libraries.json` under `icon_names`.

---

## Step 3 — Use the Icon

### Lucide (React — default)

```bash
npm install lucide-react
```

```tsx
import { Home, Search, User, Settings, Bell } from 'lucide-react'

// Basic usage
<Home size={24} />

// With className (Tailwind)
<Search size={20} className="text-gray-500" />

// Customized
<Bell size={24} strokeWidth={1.5} className="text-blue-600" />

// Common props: size, strokeWidth, className, color, absoluteStrokeWidth
```

### Tabler Icons (React)

```bash
npm install @tabler/icons-react
```

```tsx
// React component name = "Icon" + PascalCase of icon name
// home → IconHome | brand-github → IconBrandGithub | alert-circle → IconAlertCircle
import { IconHome, IconSearch, IconBrandGithub } from '@tabler/icons-react'

<IconHome size={24} stroke={1.5} />
<IconBrandGithub size={24} className="text-gray-800" />
```

### Heroicons (React)

```bash
npm install heroicons
```

```tsx
// React name = PascalCase + "Icon"
// home → HomeIcon | magnifying-glass → MagnifyingGlassIcon
import { HomeIcon, MagnifyingGlassIcon, UserIcon } from '@heroicons/react/24/outline'
import { HomeIcon as HomeSolid } from '@heroicons/react/24/solid'

<HomeIcon className="w-6 h-6 text-gray-600" />
<MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />

// Sizes: /24/outline  /24/solid  /20/solid  /16/solid
```

### Lucide (HTML via CDN)

```html
<img src="https://unpkg.com/lucide-static/icons/home.svg" width="24" height="24" />

<!-- Inline for color control -->
<style>
  .icon { width: 24px; height: 24px; }
</style>
```

### Bootstrap Icons (HTML via CDN)

```html
<!-- CSS approach (recommended for HTML) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons/font/bootstrap-icons.min.css">
<i class="bi bi-house" style="font-size: 1.5rem;"></i>
<i class="bi bi-search" style="font-size: 1.5rem; color: #6c757d;"></i>

<!-- SVG approach -->
<img src="https://cdn.jsdelivr.net/npm/bootstrap-icons/icons/house.svg" width="24" height="24">
```

### Remix Icons (HTML via CDN)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/remixicon/fonts/remixicon.css">
<!-- All icons have -line or -fill variant -->
<i class="ri-home-line"></i>
<i class="ri-heart-fill" style="color: red;"></i>
```

### Simple Icons (brand logos — HTML)

```html
<!-- Direct CDN — returns monochrome SVG -->
<img src="https://cdn.simpleicons.org/github" width="24" height="24">
<img src="https://cdn.simpleicons.org/github/white" width="24" height="24">
<img src="https://cdn.simpleicons.org/vercel" width="24" height="24">
<img src="https://cdn.simpleicons.org/react/61DAFB" width="24" height="24">
<!-- Format: cdn.simpleicons.org/{slug} or cdn.simpleicons.org/{slug}/{hex} -->
```

### Simple Icons (React)

```bash
npm install simple-icons
```

```tsx
import { siGithub, siVercel, siReact } from 'simple-icons'

// Render inline SVG
const BrandIcon = ({ icon, size = 24, color }) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill={color || `#${icon.hex}`}
    dangerouslySetInnerHTML={{ __html: icon.path }}
  />
)

<BrandIcon icon={siGithub} size={32} />
<BrandIcon icon={siVercel} color="white" />
```

### Gilbarbara Logos (colored tech logos — React)

```bash
npm install @gilbarbara/logos-react
```

```tsx
import { Logo } from '@gilbarbara/logos-react'

<Logo name="react" height={40} />
<Logo name="nextjs" height={32} />
<Logo name="tailwindcss" height={32} />
<Logo name="docker" height={40} />

<!-- HTML/CDN -->
<img src="https://cdn.jsdelivr.net/npm/@gilbarbara/logos/logos/react.svg" height="40">
<img src="https://cdn.jsdelivr.net/npm/@gilbarbara/logos/logos/nextjs.svg" height="32">
```

### SF Symbols (iOS/Apple style)

```html
<!-- Raw SVG from GitHub -->
<img src="https://raw.githubusercontent.com/brendanballon/sfsymbols-svg/main/svg/house.svg" width="24">
<img src="https://raw.githubusercontent.com/brendanballon/sfsymbols-svg/main/svg/magnifyingglass.svg" width="24">
<!-- Names use dots: house.fill, person.circle, arrow.right.circle -->
```

### Feather Icons (HTML)

```html
<script src="https://unpkg.com/feather-icons"></script>
<i data-feather="home"></i>
<i data-feather="search"></i>
<script>feather.replace();</script>

<!-- Or as img -->
<img src="https://unpkg.com/feather-icons/dist/icons/home.svg" width="24">
```

---

## CDN URL Quick Reference

| Library | URL Pattern |
|---|---|
| Lucide | `https://unpkg.com/lucide-static/icons/{name}.svg` |
| Tabler | `https://unpkg.com/@tabler/icons/icons/{name}.svg` |
| Heroicons outline | `https://unpkg.com/heroicons/24/outline/{name}.svg` |
| Heroicons solid | `https://unpkg.com/heroicons/24/solid/{name}.svg` |
| Feather | `https://unpkg.com/feather-icons/dist/icons/{name}.svg` |
| Bootstrap | `https://cdn.jsdelivr.net/npm/bootstrap-icons/icons/{name}.svg` |
| Remix | `https://cdn.jsdelivr.net/npm/remixicon/icons/{Category}/{name}.svg` |
| Simple Icons | `https://cdn.simpleicons.org/{slug}` |
| Gilbarbara | `https://cdn.jsdelivr.net/npm/@gilbarbara/logos/logos/{name}.svg` |
| SF Symbols | `https://raw.githubusercontent.com/brendanballon/sfsymbols-svg/main/svg/{name}.svg` |

---

## Common Naming Gotchas

| Concept | lucide | heroicons | bootstrap | remix | sf-symbols |
|---|---|---|---|---|---|
| home | `home` | `home` | `house` | `home-line` | `house` |
| search | `search` | `magnifying-glass` | `search` | `search-line` | `magnifyingglass` |
| close | `x` | `x-mark` | `x-lg` | `close-line` | `xmark` |
| trash | `trash-2` | `trash` | `trash3` | `delete-bin-line` | `trash` |
| mail | `mail` | `envelope` | `envelope` | `mail-line` | `envelope` |
| phone | `phone` | `phone` | `telephone` | `phone-line` | `phone` |
| external link | `external-link` | `arrow-top-right-on-square` | `box-arrow-up-right` | `external-link-line` | `arrow.up.right.square` |
| filter | `filter` | `funnel` | `funnel` | `filter-line` | `line.3.horizontal.decrease.circle` |

See `data/top-icons.json` for the full 50-icon cross-reference.

---

## Illustration: TheSVG

For full SVG illustrations (not icons):
- Repo: https://github.com/glincker/thesvg
- Use for: empty states, 404 pages, onboarding flows, hero sections

```html
<img src="https://raw.githubusercontent.com/glincker/thesvg/main/{name}.svg" width="400">
```

Browse the repo to find available illustration names.

---

## Tips

- **Color in React:** Use `className="text-{color}"` with Tailwind, or `color` prop for non-Tailwind
- **Stroke width:** Lucide and Tabler default to `strokeWidth={2}`. Use `1.5` for a lighter feel
- **Accessibility:** Always add `aria-label` or `aria-hidden="true"` + adjacent text
- **Size tokens:** Use `size={16}` for inline/badge, `size={20}` for buttons, `size={24}` for general UI, `size={32}+` for feature icons
- **Dark mode:** Simple Icons — append `/white` to CDN URL. Others — use CSS `filter: invert(1)` or Tailwind `dark:` variants

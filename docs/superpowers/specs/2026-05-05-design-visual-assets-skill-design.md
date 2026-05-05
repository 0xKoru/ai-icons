# Design Spec: Design Visual Assets Skill

**Date:** 2026-05-05  
**Author:** 0xKoru  
**Status:** Approved

---

## Summary

A public GitHub repo that acts as a skill for Claude Code and a reference for Codex, providing structured access to 10 open-source visual asset libraries (icons, logos, illustrations). The skill enables AI models to choose the right library, find the correct icon name, and generate valid CDN URLs or npm import statements for both React and HTML contexts.

---

## Problem

When Claude Code or Codex generate UI code, they often guess icon names incorrectly or reference outdated CDN URLs. There is no single source of truth that tells the model: which library to use, what the icon is called in that library, and how to reference it.

---

## Goal

Give AI models a structured reference so they can:
1. Choose the right library for the use case
2. Know the exact icon name
3. Output working CDN URLs (HTML) or import statements (React)

---

## Repo Structure

```
design-visual-assets-skill/
├── README.md
├── skill.md                    # Claude Code skill
├── AGENTS.md                   # Codex / GitHub Copilot instructions
├── data/
│   ├── libraries.json          # Metadata + CDN patterns + icon names per library
│   └── top-icons.json          # Top 50 universal icons mapped across all 10 libraries
└── examples/
    ├── react-icons.tsx          # Ready-to-use React examples
    └── html-icons.html          # Ready-to-use HTML/CDN examples
```

---

## Libraries Covered

| Library | Source | Best For |
|---|---|---|
| Simple Icons | simple-icons/simple-icons | Brand/company logos |
| Gilbarbara Logos | gilbarbara/logos | Tech stack logos |
| SF Symbols SVG | brendanballon/sfsymbols-svg | Apple/iOS-style UI |
| Heroicons | tailwindlabs/heroicons | Tailwind projects |
| Lucide | lucide-icons/lucide | General React UI (default) |
| Tabler Icons | tabler/tabler-icons | Large UI icon set (+5000) |
| TheSVG | glincker/thesvg | SVG illustrations |
| Bootstrap Icons | twbs/icons | Bootstrap projects |
| Remix Icons | Remix-Design/RemixIcon | Comprehensive categorized set |
| Feather Icons | feathericons/feather | Minimal/legacy line icons |

---

## Data Structures

### libraries.json (per entry)
```json
{
  "lucide": {
    "purpose": "General UI icons — React default",
    "npm_react": "lucide-react",
    "npm_static": "lucide-static",
    "cdn": "https://unpkg.com/lucide-static/icons/{name}.svg",
    "react_import": "import { Home } from 'lucide-react'",
    "component_usage": "<Home size={24} />",
    "search_url": "https://lucide.dev/icons/",
    "icon_count": 1400,
    "icon_names": ["home", "search", "user", "menu", "settings", "..."]
  }
}
```

### top-icons.json (per icon)
```json
{
  "home": {
    "lucide": "home",
    "tabler": "home",
    "heroicons": "home",
    "remix": "Home/home-line",
    "bootstrap": "house",
    "feather": "home"
  }
}
```

---

## Decision Tree (in skill.md)

```
Need an icon?
├── Brand logo (GitHub, Vercel, X...) → Simple Icons
├── Tech logo (React, AWS, Docker...) → Gilbarbara Logos
├── Apple/iOS feel                    → SF Symbols SVG
├── Tailwind project                  → Heroicons
├── Illustration (not an icon)        → TheSVG
├── Bootstrap project                 → Bootstrap Icons
├── React, general UI                 → Lucide ← DEFAULT
├── Need 5000+ options                → Tabler Icons
├── Need categories/organization      → Remix Icons
└── Legacy Feather-based project      → Feather Icons
```

---

## CDN URL Patterns

| Library | Pattern |
|---|---|
| Simple Icons | `https://cdn.simpleicons.org/{slug}` |
| Gilbarbara | `https://cdn.jsdelivr.net/npm/@gilbarbara/logos/logos/{name}.svg` |
| Lucide | `https://unpkg.com/lucide-static/icons/{name}.svg` |
| Tabler | `https://unpkg.com/@tabler/icons/icons/{name}.svg` |
| Heroicons | `https://unpkg.com/heroicons/24/outline/{name}.svg` |
| Feather | `https://unpkg.com/feather-icons/dist/icons/{name}.svg` |
| Remix | `https://cdn.jsdelivr.net/npm/remixicon/icons/{Category}/{name}.svg` |
| Bootstrap | `https://cdn.jsdelivr.net/npm/bootstrap-icons/icons/{name}.svg` |

---

## Out of Scope

- Downloading and storing SVG files (CDN references only)
- Icon search UI or web app
- Automatic updates from upstream repos
- Custom icon creation guidance

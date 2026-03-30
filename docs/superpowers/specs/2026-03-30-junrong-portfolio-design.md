# Jun Rong — Erhu Artist Portfolio Website

## Overview
Professional artist portfolio for Jun Rong (戎峻), an erhu performer and instructor based in Vancouver. The site positions her as a world-class musician to concert organizers, orchestras, and potential collaborators.

## Site Structure

### 5 Pages
1. **Home** — Hero-centered: name, subtitle, credentials, hero photo, featured content teasers (latest video, CD album, upcoming events)
2. **About** — Polished biography with career highlights. English by default, Chinese via language toggle
3. **Media** — Combined music + video page. CD album showcase with cover art + bilingual description. Embedded YouTube video grid
4. **Gallery** — Responsive photo grid with lightbox viewer
5. **Contact** — Contact form UI (Name, Email, Phone, Message — no backend). Email address displayed

### Navigation
- Fixed top bar, transparent over hero, solid on scroll
- Left: "Jun Rong 戎峻" as text logo
- Right: About · Media · Gallery · Contact · EN/中文 toggle
- Mobile: hamburger menu

### Language Toggle
- EN/中文 button in nav
- JS toggles visibility of `.lang-en` / `.lang-zh` content blocks
- Remembers preference in localStorage
- Default: English

## Design System

### Typography
- **Headings:** Cormorant Garamond (light/regular weight)
- **Body:** Inter (regular/medium)
- **Chinese text:** Noto Serif SC
- All loaded from Google Fonts

### Colors
| Token | Hex | Use |
|-------|-----|-----|
| `--ink` | #1A1A1A | Primary text |
| `--snow` | #FAFAF8 | Page background |
| `--gold` | #C9B99A | Accent (dividers, hover states) |
| `--stone` | #555555 | Secondary text |
| `--silk` | #F5F3EF | Section backgrounds (alternating) |
| `--mist` | #E8E4DF | Borders, subtle backgrounds |

### Layout
- Max-width: 1100px, centered
- Generous whitespace (80px+ section padding)
- Responsive breakpoints: mobile (<768px), tablet (768-1024px), desktop (>1024px)

### Components
- **Hero section:** Centered text block → thin gold divider → credential line → hero photo
- **Section headings:** Small-caps label above, serif title below, gold divider
- **Photo grid:** CSS Grid, 3 columns desktop, 2 tablet, 1 mobile
- **Video grid:** Same grid, YouTube embeds with lazy loading
- **Contact form:** Two-column layout (Name+Email+Phone left, Message right), gold-accent submit button
- **Footer:** Centered, minimal — copyright + optional social links

## Content Source
- All text content from current site (junrongerhu.com)
- Photos downloaded from current site as-is
- YouTube video embeds from current site
- CD album artwork from current site

## Tech Stack
- Pure HTML, CSS, JavaScript — no build tools, no framework
- CSS custom properties for design tokens
- Mobile-first responsive design
- Deployed to GitHub Pages
- No backend — contact form is UI-only for now

## Out of Scope
- CMS or content editing capability
- Form submission backend
- SEO optimization beyond basic meta tags
- Blog or news section
- E-commerce for CD sales

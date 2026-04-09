# Design Brief

## Storefront Direction

Fashion e-commerce with editorial clarity, sophisticated typography, refined product discovery — contemporary luxury retail aesthetic (Everlane, COS).

**Tone**: Editorial minimalism + fashion personality. **Accent**: Rose/coral (0.58 0.16 15) on CTAs/badges. **Typography**: Space Grotesk (display) + Figtree (body). **Zones**: Logo-anchored header | cool off-white content | subtle footer. **Logo**: Circular monogram badge (DW) in accent color, 80px, positioned at header top-left as primary brand mark.

## Admin Panel Direction

Utilitarian productivity interface, visually distinct from storefront. Data-dense dashboard with sidebar navigation. Dark sidebar (slate-900) + light main content. Indigo accents (productivity signal).

**Tone**: Business-focused, efficient, zero decoration. **Fonts**: Space Grotesk (branding) + GeneralSans (labels) + GeistMono (data). **Zones**: Fixed header | dark sidebar nav | light content cards with data tables.

## Storefront Palette

| Token      | OKLCH             | Role                              |
| ---------- | ----------------- | --------------------------------- |
| background | 0.98 0.008 230    | Cool off-white                    |
| foreground | 0.18 0.015 230    | Charcoal text                     |
| card       | 1.0 0.004 230     | Pure white                        |
| accent     | 0.58 0.16 15      | Rose/coral logo, CTAs, badges     |

## Admin Panel Palette

| Token                  | Role                          |
| ---------------------- | ----------------------------- |
| admin-bg-primary       | slate-900 sidebar background  |
| admin-bg-secondary     | slate-800 sidebar items        |
| admin-text-primary     | slate-100 sidebar text         |
| admin-accent           | indigo-600 buttons, active nav |
| admin-card             | white content cards            |
| admin-table-row:hover  | slate-50 table row hover       |

## Differentiation

**Storefront**: Minimalist grid clarity with strategic rose accents + branded circular logo mark (fashion premium). **Admin**: Dense data layout with dark sidebar + light content (back-office authority), zero fashion decoration.

## Logo Specification

**SVG logo**: `/assets/images/logo.svg` — 80×80px circular badge with stylized "DW" monogram in accent color (E85D3C / OKLCH 0.58 0.16 15). Geometric circles frame the letterforms. Appears top-left of fixed header, links to homepage.

## Structural Zones

| Area              | Storefront         | Admin                              |
| ----------------- | ------------------ | ---------------------------------- |
| Header            | Fixed white w/ logo | Fixed white bar above sidebar     |
| Navigation        | Inline filters     | Dark sidebar (64w) with nav items  |
| Content           | Cool off-white     | Light card containers              |
| Footer            | Subtle border      | N/A — sidebar extends full height  |

## Component Patterns

**Logo**: Circular SVG badge, 80px, accent stroke, serves as link home. **Storefront buttons**: Rose accent `bg-accent text-accent-foreground`. **Admin buttons**: Indigo `admin-accent`. **Admin table**: Hover state `admin-table-row:hover`, bordered cards `admin-card`.

## Logo Implementation Guide

**Step 1**: Create SVG logo at `/src/frontend/public/assets/images/logo.svg` (80×80px, circular DW monogram in accent color #E85D3C).

**Step 2**: Update `Header.tsx` logo section — replace text logo with `<img src="/assets/images/logo.svg" alt="Dammy's Wardrobe" className="header-logo" />`.

**Step 3**: Adjust layout — wrap logo + text-based branding in flex container, or use logo as standalone mark with store name below in smaller text.

**CSS classes ready**: `.header-logo` (80px size, opacity hover, responsive margin) + `.logo-badge` + `.logo-text` for fine-tuning.

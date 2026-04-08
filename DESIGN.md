# Design Brief

## Direction

Fashion Storefront — Contemporary e-commerce platform with editorial clarity, sophisticated typography, and refined product discovery experience.

## Tone

Editorial minimalism with fashion personality. Clean, aspirational, trust-building — inspired by contemporary luxury retail (Everlane, COS) not corporate tech.

## Differentiation

Strategic rose/coral accent used sparingly on CTAs and badges against cool-white neutrals creates instant fashion personality without visual clutter.

## Color Palette

| Token      | OKLCH             | Role                                 |
| ---------- | ----------------- | ------------------------------------ |
| background | 0.98 0.008 230    | Cool off-white, spacious feeling     |
| foreground | 0.18 0.015 230    | Charcoal text, high contrast         |
| card       | 1.0 0.004 230     | Pure white product cards             |
| primary    | 0.3 0.02 260      | Deep charcoal headings               |
| accent     | 0.58 0.16 15      | Rose/coral CTA, badges, highlights   |
| muted      | 0.94 0.01 230     | Subtle section dividers              |

## Typography

- Display: Space Grotesk — geometric, bold headings and product names
- Body: Figtree — warm, approachable UI labels and body copy
- Scale: Hero `text-4xl font-bold`, Section h2 `text-2xl font-bold tracking-tight`, Labels `text-sm font-semibold`, Body `text-base`

## Elevation & Depth

Minimal shadow hierarchy with crisp separation: card backgrounds on `bg-card` with `border-b` divider, product cards with subtle `shadow-xs`, no drop-shadow effects — focus on layered backgrounds and white space.

## Structural Zones

| Zone    | Background      | Border                  | Notes                                     |
| ------- | --------------- | ----------------------- | ----------------------------------------- |
| Header  | bg-card         | border-b border-border  | Fixed, white, logo/search/cart            |
| Content | bg-background   | —                       | Cool off-white main content area          |
| Section | bg-card         | —                       | Alternate white sections for grid layout  |
| Footer  | bg-muted/10     | border-t border-border  | Subtle background, brand info/links       |

## Spacing & Rhythm

Spacious density with clear visual breathing room: 3rem section gaps, 1.5rem card padding, 2rem content margin — reinforces editorial quality over cramped information density.

## Component Patterns

- Buttons: Rose accent `bg-accent text-accent-foreground rounded-md`, hover darkens slightly via opacity
- Cards: `bg-card rounded-md shadow-xs` with clean image-first layout
- Badges: Rose accent pill badges for gender/category tags with `rounded-full px-3 py-1`
- Filters: Horizontal pill layout with `border-2 border-border` for unselected, `bg-accent` for active

## Motion

- Entrance: Product cards fade in on scroll via `opacity-0` to `opacity-100` over 0.3s
- Hover: Button `bg-opacity` decreases by 10% on hover, card shadow lifts slightly
- Decorative: None — restraint enforces premium aesthetic

## Constraints

- No gradients on backgrounds; only accent gradient on buttons/CTAs
- Category pills always use accent color when active; never purple or blue
- Product images must display at 1:1 or 4:3 aspect ratio with rounded corners
- Search input borders use `border-border`, no shadow on focus — only `ring-accent` outline

## Signature Detail

Rose/coral accent used exclusively for interactive elements (CTAs, active pills, hover states) creates instant brand personality while maintaining minimalist grid clarity.

# PropertyMing -- Premium Property Consulting Website

## Overview

PropertyMing is a Next.js 15 website built for a Singapore-based property consultant. It features a premium visual design with gold-and-navy branding, fully responsive layouts, and page transitions powered by Framer Motion. The site covers services such as asset progression, property investment guidance, and portfolio reviews, with dedicated landing pages for lead generation.

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Development

```bash
npm install
npm run dev
```

The development server starts at [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                          # Pages and layouts (App Router)
│   ├── layout.tsx                # Root layout with Header, Footer, WhatsApp button
│   ├── globals.css               # Design tokens and utility classes
│   ├── page.tsx                  # Homepage
│   ├── contact/
│   │   └── page.tsx              # Contact page with inquiry form
│   ├── content/
│   │   └── page.tsx              # Content hub with category filter tabs
│   ├── cta/
│   │   ├── free-property-review/
│   │   │   └── page.tsx          # Free property review landing page
│   │   └── investment-strategy-call/
│   │       ├── page.tsx          # Investment strategy call booking page
│   │       └── InvestmentCallForm.tsx
│   ├── insights/
│   │   └── page.tsx              # Educational guides listing
│   ├── services/
│   │   └── asset-progression/
│   │       └── page.tsx          # Asset progression service page
│   └── success-stories/
│       ├── page.tsx              # Case studies overview
│       └── [slug]/
│           └── page.tsx          # Individual case study (dynamic route)
├── components/                   # Reusable UI components
│   ├── AnimatedReveal.tsx
│   ├── CTASection.tsx
│   ├── ContactForm.tsx
│   ├── ContentCard.tsx
│   ├── FloatingWhatsAppButton.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── MobileNav.tsx
│   ├── PremiumButton.tsx
│   ├── PropertyReviewForm.tsx
│   ├── SectionHeading.tsx
│   ├── ServiceCard.tsx
│   ├── SuccessStoryCard.tsx
│   └── TestimonialCard.tsx
└── data/                         # TypeScript data files
    ├── content.ts                # Content hub articles and videos
    ├── insights.ts               # Educational guide entries
    ├── navigation.ts             # Header and footer navigation links
    ├── services.ts               # Service definitions and features
    └── success-stories.ts        # Case study data
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, services overview, testimonials, and CTA |
| `/services/asset-progression` | Asset progression service guide |
| `/success-stories` | Case studies overview |
| `/success-stories/[slug]` | Individual case study page (dynamic) |
| `/content` | Content hub with category filter tabs |
| `/insights` | Educational guides listing |
| `/contact` | Contact page with inquiry form |
| `/cta/free-property-review` | Free property review landing page with form |
| `/cta/investment-strategy-call` | Investment strategy call booking page |

## Design System

The design system is defined in `src/app/globals.css` using Tailwind CSS v4's `@theme inline` directive.

### Colors

- **Gold** (`gold-50` through `gold-900`) -- Primary accent, CTAs, highlights
- **Navy** (`navy-50` through `navy-950`) -- Headings, dark backgrounds, text
- **Cream** (`cream: #FAF8F5`) -- Page background
- **Charcoal** (`charcoal: #2D2D2D`) -- Body text

### Typography

- **Headings:** Georgia serif (`--font-heading`)
- **Body:** system-ui sans-serif (`--font-body`)
- Responsive heading sizes via `clamp()` functions

### Utility Classes

- `.text-gradient` -- Gold gradient text effect
- `.premium-shadow` -- Multi-layered subtle shadow
- `.glass-card` -- Frosted-glass card with backdrop blur

## Components

| Component | Purpose |
|-----------|---------|
| `AnimatedReveal` | Scroll-triggered fade-in animation wrapper (up, left, right directions) |
| `CTASection` | Reusable call-to-action banner with primary and optional secondary buttons |
| `ContactForm` | Multi-field inquiry form with service selection dropdown |
| `ContentCard` | Card for content hub items with image, category badge, and metadata |
| `FloatingWhatsAppButton` | Fixed-position WhatsApp chat button (bottom-right) |
| `Footer` | Site footer with navigation columns, social links, and legal info |
| `Header` | Sticky header with desktop dropdown navigation and scroll-aware styling |
| `HeroSection` | Full-width hero banner with background image, overlay, and CTA |
| `MobileNav` | Animated slide-out mobile navigation drawer |
| `PremiumButton` | Styled button/link component with primary, secondary, and outline variants |
| `PropertyReviewForm` | Lead capture form for the free property review landing page |
| `SectionHeading` | Consistent section title with optional subtitle and accent line |
| `ServiceCard` | Animated card displaying a service with icon, description, and features |
| `SuccessStoryCard` | Case study preview card with stats, outcome summary, and image |
| `TestimonialCard` | Client testimonial with quote, name, title, and avatar/initials |

## MCP-Linked Design Workflow

This project was built using an MCP (Model Context Protocol) design-to-code workflow with Google Stitch integration.

- **Google Stitch MCP** was configured as the design-to-code bridge, enabling direct inspection of design screens and tokens during development.
- The **design system** (colors, spacing, typography) is defined centrally in `src/app/globals.css` within the `@theme inline` block.
- Each route maps to a design screen. When Stitch designs are updated, the mapping is:
  - Stitch screen maps to the corresponding page in `src/app/`
  - Design tokens map to the `@theme inline` block in `globals.css`
  - Component patterns map to files in `src/components/`

### Updating from New Stitch Designs

1. Inspect the updated Stitch output via the MCP tooling.
2. Compare design tokens (colors, fonts, spacing) with the values in `globals.css`.
3. Update components and page files to match the new designs.
4. Run `npm run build` to verify the build succeeds with no errors.

## Customization

- **Replace placeholder images:** Search the codebase for `images.unsplash.com` URLs and swap them with your own assets.
- **Update contact information:** Search for `"placeholder"` across the codebase and replace with real details.
- **Update case study data:** Edit `src/data/success-stories.ts`.
- **Update content hub entries:** Edit `src/data/content.ts`.
- **Update educational guides:** Edit `src/data/insights.ts`.
- **Update services:** Edit `src/data/services.ts`.
- **CEA registration and legal info:** Update `src/components/Footer.tsx`.

## Disclaimer

This website provides general property guidance for the Singapore market. It does not constitute financial, legal, or investment advice. Users should consult qualified professionals before making property-related decisions.

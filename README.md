# The Crown Pub House

A world-class, luxury pub and cocktail lounge website built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## Features

- **Cinematic Hero Section** with parallax effects and floating cocktail icons
- **About Section** with animated statistics counters
- **Signature Drinks Menu** with category filters and lightbox modal
- **Food Menu** with elegant tabbed layout and chef recommendations
- **Events Section** with featured event cards and list view
- **Masonry Gallery** with category filters and lightbox navigation
- **Reservation Form** with validation and success animation
- **Testimonials Carousel** with auto-play and smooth transitions
- **Location Section** with contact info and opening hours
- **Premium Footer** with newsletter signup and back-to-top button

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** components
- **Framer Motion** for animations
- **Lucide React** for icons

## Design System

- **Colors**: Black (#0a0a0a), Charcoal (#1a1a1a), Gold (#c9a962)
- **Typography**: Playfair Display (serif) + Inter (sans-serif)
- **Effects**: Glassmorphism, gold gradients, backdrop blur, glow effects
- **Animations**: Fade-in, stagger, parallax, magnetic hover, counter animations

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
app/
  sections/          # Page sections (Hero, About, Drinks, etc.)
  globals.css        # Global styles with custom theme
  layout.tsx         # Root layout with fonts
  page.tsx           # Main page composing all sections

components/
  ui/                # shadcn/ui components (Button, Card, Dialog, etc.)
  animations/        # Reusable animation components
  navbar.tsx         # Sticky navigation with mobile menu

lib/
  utils.ts           # Utility functions (cn, formatPrice, etc.)

types/
  index.ts           # TypeScript interfaces
```

## License

MIT

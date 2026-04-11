# Portfolio Documentation

> Comprehensive documentation for the Portfolio website — a modern, interactive personal portfolio built with React, TypeScript, and Motion.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Components](#components)
- [Styling & Design](#styling--design)
- [Configuration](#configuration)
- [Deployment](#deployment)
- [Performance](#performance)
- [Testing](#testing)
- [Changelog](#changelog)

---

## Overview

This portfolio is a **high-performance, visually stunning** personal website designed to showcase projects, skills, and professional experience. It features smooth animations, interactive UI elements, and a modern dark theme with accent colors.

**Live Site:** [Deploy your portfolio]  
**Author:** Lokesh Verma  
**License:** Private and Proprietary

---

## Features

### Core Features

| Feature | Description |
|---------|-------------|
| 🎨 **Custom Cursor** | Interactive cursor with hover states and smooth transitions |
| 📱 **Responsive Design** | Fully responsive layout for all device sizes |
| ✨ **Smooth Animations** | Motion-powered animations with spring physics |
| 🌓 **Dark Theme** | Modern dark aesthetic with `#ff6b6b` accent color |
| 📊 **Interactive Projects** | Expandable project cards with hover effects |
| 📈 **Skills Visualization** | Animated progress bars for technical capabilities |
| 📜 **Timeline Experience** | Clean chronological experience display |
| 📬 **Contact Section** | Direct contact information with call-to-action |
| 🧪 **Test Suite** | Comprehensive component tests with Vitest |

### UI Components

- **Navbar** — Fixed navigation with Portfolio and Contact links
- **Hero** — Full-screen introduction with animated text
- **Work Section** — Interactive project showcase with scanline effects
- **Capabilities** — Tabbed skills display with animated progress bars
- **Experience** — Timeline-based work history
- **Manifesto** — Creative philosophy section with marquee text
- **Footer** — Contact details and social links

---

## Tech Stack

### Frontend

```
React 19.0.0
TypeScript 5.8.2
Motion (Framer Motion alternative)
Lucide React (Icons)
```

### Build & Development

```
Vite 6.2.0 (Build tool)
TailwindCSS 4.1.14 (Styling)
```

### Testing

```
Vitest 3.1.1 (Test runner)
@testing-library/react 15.0.7 (Component testing)
@testing-library/jest-dom 6.6.3 (DOM matchers)
@testing-library/user-event 14.6.1 (User interactions)
jsdom 26.1.0 (Browser environment)
@vitest/ui 3.1.1 (Visual test UI)
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.0.0 | UI Library |
| `react-dom` | ^19.0.0 | React DOM Renderer |
| `motion` | ^12.23.24 | Animation Library |
| `lucide-react` | ^0.546.0 | Icon Library |
| `@tailwindcss/vite` | ^4.1.14 | TailwindCSS Vite Plugin |
| `vite` | ^6.2.0 | Build Tool |
| `vitest` | ^3.1.1 | Test Runner |
| `@testing-library/react` | ^15.0.7 | Testing utilities |

---

## Project Structure

```
Portfolio/
├── index.html              # Entry HTML file
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
├── .env.example            # Environment variables template
├── README.md               # Project README
├── docs.md                 # Technical documentation
├── TESTING.md              # Test suite documentation
└── src/
    ├── main.tsx            # React entry point
    ├── App.tsx             # Main application component
    ├── index.css           # Global styles & Tailwind
    └── test/
        ├── setup.ts        # Test configuration & mocks
        └── App.test.tsx    # Component test cases
```

---

## Components

### Component Architecture

All components are defined within `App.tsx` as functional React components:

| Component | Purpose |
|-----------|---------|
| `CustomCursor` | Custom cursor with hover detection |
| `Navbar` | Top navigation bar |
| `Hero` | Landing section with introduction |
| `Work` | Projects showcase section |
| `Capabilities` | Skills and expertise display |
| `Experience` | Work history timeline |
| `Manifesto` | Creative philosophy section |
| `Footer` | Contact and footer content |

### Key Component Features

#### CustomCursor
- Tracks mouse position with `useState` and `useEffect`
- Detects hover states on interactive elements
- Smooth animations using Motion

#### Work (Projects)
- Accordion-style horizontal layout
- Hover to expand project details
- Scanline animation effect
- Tech stack badges

#### Capabilities
- Tabbed interface for different skill categories
- Animated progress bars
- Dynamic content based on active index

---

## Styling & Design

### Design System

**Color Palette:**

| Color | Value | Usage |
|-------|-------|-------|
| Background | `#050505` | Primary background |
| Surface | `#0a0a0a` | Card/element backgrounds |
| Accent | `#ff6b6b` | Primary accent color |
| Text Primary | `#ffffff` | Main text |
| Text Secondary | `rgba(255, 255, 255, 0.5)` | Muted text |

**Typography:**

| Style | Font | Usage |
|-------|------|-------|
| Display | `font-display` | Headings, titles |
| Mono | `font-mono` | Technical text, labels |
| Sans | `font-sans` | Body text |

### CSS Classes (index.css)

Key custom classes:
- `.cursor-dot` — Small cursor dot
- `.cursor-outline` — Larger cursor ring
- `.scanline` — Scanning line animation
- `.bg-grid` — Background grid pattern
- `.glass-text` — Glassmorphism text effect

---

## Configuration

### Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
GEMINI_API_KEY=your_api_key_here
```

### Vite Configuration

See `vite.config.ts` for build settings and TailwindCSS integration.

### TypeScript

TypeScript configuration is defined in `tsconfig.json` with strict type checking enabled.

---

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Development Server

```bash
npm run dev
```

Runs on `http://localhost:3000`

### Deployment Platforms

Recommended platforms for deployment:

| Platform | Configuration |
|----------|---------------|
| Vercel | Auto-detects Vite projects |
| Netlify | Drop `dist/` folder or connect Git |
| GitHub Pages | Use `gh-pages` package |
| Cloudflare Pages | Direct Git integration |

---

## Performance

### Optimization Techniques

1. **Code Splitting** — Vite automatically splits code for optimal loading
2. **Lazy Loading** — Components load as needed
3. **CSS Optimization** — TailwindCSS purges unused styles
4. **Animation Performance** — GPU-accelerated transforms via Motion

### Best Practices

- ✅ Minimal external dependencies
- ✅ Optimized images (Unsplash CDN)
- ✅ Efficient re-renders with React hooks
- ✅ Semantic HTML structure
- ✅ Accessible color contrast

### Lighthouse Scores Target

| Metric | Target |
|--------|--------|
| Performance | 90+ |
| Accessibility | 90+ |
| Best Practices | 90+ |
| SEO | 90+ |

---

## Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run clean` | Remove build artifacts |
| `npm run lint` | TypeScript type checking |
| `npm run test` | Run tests in watch mode |
| `npm run test:run` | Run tests once (CI/CD) |
| `npm run test:ui` | Run tests with visual UI |
| `npm run test:coverage` | Run tests with coverage report |

---

## Testing

### Test Suite Overview

The project includes a comprehensive test suite using **Vitest** and **React Testing Library**.

**Test Location:** `src/test/`

### Running Tests

```bash
# Watch mode (development)
npm run test

# Run once (CI/CD)
npm run test:run

# Visual UI dashboard
npm run test:ui

# With coverage report
npm run test:coverage
```

### Test Coverage

| Component | Tests | Status |
|-----------|-------|--------|
| App | 12 | ✅ Passing |
| Navbar | Included in App | ✅ |
| Hero | Included in App | ✅ |
| Work | Included in App | ✅ |
| Capabilities | Included in App | ✅ |
| Experience | Included in App | ✅ |
| Footer | Included in App | ✅ |

### Test Cases

The test suite covers:
- Component rendering
- Navigation structure
- Hero section content
- Project listings
- Skills display
- Experience timeline
- Contact information
- Accessibility (ARIA roles)

### Writing New Tests

See [TESTING.md](./TESTING.md) for detailed testing documentation.

---

## Changelog

### v1.0.0 (March 26, 2026)

**Features:**
- ✨ Initial portfolio implementation
- 🎨 Custom interactive cursor
- 📱 Fully responsive design
- ✨ Smooth animations with Motion
-  Interactive project showcase
-  Skills visualization with progress bars
- 📜 Experience timeline
- 📬 Contact section

**Documentation:**
- 📚 Created comprehensive docs.md
- 📚 Created TESTING.md
- 📚 Improved README.md

**Testing:**
- 🧪 Set up Vitest test runner
- 🧪 Added React Testing Library
- 🧪 Created 12 passing component tests

**Performance:**
- ⚡ Added SEO meta tags
- ⚡ Added Open Graph tags
- ⚡ Added font preconnect
- ⚡ Optimized build configuration

**Cleanup:**
- 🧹 Removed promotional content
- 🧹 Updated navbar (removed Manifesto link)
- 🧹 Cleaned up configuration files

---

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | Latest |
| Firefox | Latest |
| Safari | Latest |
| Edge | Latest |

---

## Documentation Files

| File | Description |
|------|-------------|
| [README.md](./README.md) | Quick start and project overview |
| [docs.md](./docs.md) | Comprehensive technical documentation |
| [TESTING.md](./TESTING.md) | Test suite documentation and guide |

---

## Resources

- [React Documentation](https://react.dev/)
- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [TailwindCSS](https://tailwindcss.com/)
- [Motion](https://motion.dev/)

---

**Last Updated:** March 26, 2026  
**Maintained By:** Lokesh Verma

# Netflix Web App Prototype

> A professional, Netflix-inspired streaming web app with cinematic hero, horizontal scroll movie rows, hover video previews, and full-screen playback. Built with modern Next.js & premium UI design.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss)
![Zustand](https://img.shields.io/badge/Zustand-5-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

## Overview

This is a production-ready Netflix clone prototype showcasing **9 curated movies** with an intuitive, cinematic user experience. Features include an auto-playing hero banner, Netflix-style horizontal scrolling movie rows, hover video previews, full-screen playback with premium controls, and a premium dark theme aesthetic.

**Built for:** Al-Imtedad Front-End Developer Interview Task  
**Status:** ✅ Complete with all features + premium UI redesign

---

## 🚀 Quick Start

```bash
# Install & run
git clone https://github.com/your-username/netflix-clone.git
cd netflix-clone
npm install
npm run dev
```

Open **http://localhost:3000** → Enjoy the app!

---

## ✨ Features

- **🎬 Cinematic Hero Section** — Large featured movie with multi-layer gradient overlays, "Netflix Original" badge, match percentage, and maturity rating
- **📺 Horizontal Movie Rows** — Netflix-style scrollable rows with chevron navigation, "Explore All" CTA, and smooth scroll-snap behavior
- **🎞️ Hover Video Preview** — Hovering over a movie card plays muted video preview with fade-in, match %, genres, action buttons
- **🖥️ Full-Screen Playback** — Click any movie to watch in cinematic full-screen mode with auto-hiding controls
- **⌨️ Premium Player Controls** — Play/pause, seek bar with progress, rewind/forward 10s, volume control, auto-play on open
- **👁️ Cursor-Responsive UI** — Back button appears on mouse move, auto-hides after 3 seconds, cursor hides during idle
- **📱 Fully Responsive** — Optimized for desktop, tablet, and mobile with adaptive layouts
- **🎨 Netflix Dark Aesthetic** — Custom color palette, smooth animations, premium typography, gradient overlays
- **⚡ High-Quality HD Thumbnails** — 1920x1080 Unsplash images optimized for fast loading
- **🎯 Top 10 Ranking Display** — Movies can display ranking badges for curated lists

---

## Tech Stack

| Technology       | Purpose                                      |
| ---------------- | -------------------------------------------- |
| **Next.js 14**   | React framework with App Router & SSR        |
| **TypeScript**   | Type safety and better developer experience  |
| **Tailwind CSS** | Utility-first CSS for rapid, responsive UI   |
| **Zustand**      | Lightweight global state management          |

### Why These Choices?

- **Next.js** — Industry-standard React framework with built-in routing, image optimization, and excellent developer experience.
- **Tailwind CSS** — Enables rapid UI development with consistent design tokens, responsive utilities, and zero runtime CSS overhead.
- **Zustand** — Minimal boilerplate state management (3KB), ideal for coordinating hover/playback state across components without prop drilling.
- **TypeScript** — Catches bugs at compile time and provides better IDE support for a more robust codebase.

---

## 🎨 Design Philosophy

This prototype goes beyond basic functionality to deliver a **premium Netflix-like experience**:

- **Cinematic Aesthetics** — Dark theme with gradient overlays, multi-layer depth effects, and strategically placed typography
- **Micro-Interactions** — Smooth scale transitions on hover, fade-in/slide-up animations, and auto-hiding controls for clean UI
- **Premium Typography** — Hierarchical text sizing, proper contrast ratios, and thematic font weights matching Netflix branding
- **Visual Hierarchy** — Featured hero section, organized horizontal rows, clear CTAs (Play, Add, More Info)
- **Responsive by Design** — Breakpoints at SM/MD/LG ensure pixel-perfect layouts on all devices
- **Performance First** — Next.js Image optimization, lazy loading, and efficient CSS-in-JS reduce bundle size

---

## 🧩 Components Overview

| Component | Description |
|---|---|
| **Navbar** | Premium top navigation with gradient profile avatar, notification badge, mobile menu toggle |
| **HeroBanner** | 85vh cinematic hero with featured movie, multi-gradient background, Netflix Original badge, match % |
| **MovieRow** | Horizontal scrollable row with chevron nav buttons, smooth scroll-snap, "Explore All" CTA |
| **MovieCard** | Expandable card on hover with video preview, bottom info panel, action buttons (Play/Add/Like) |
| **FullScreenPlayer** | Cinematic full-screen player with progress bar, play/pause, 10s seek, volume, auto-hide controls |
| **Footer** | Premium footer with social icons (Facebook, Instagram, Twitter, YouTube), service code button |

---

## 📁 Project Structure

```
netflix-clone/
├── public/                     # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css         # Global styles (Tailwind + custom scrollbar)
│   │   ├── layout.tsx          # Root layout (metadata, fonts, body styling)
│   │   └── page.tsx            # Main page — orchestrates all components
│   ├── components/
│   │   ├── Footer.tsx          # Decorative Netflix-style footer
│   │   ├── FullScreenPlayer.tsx # Full-screen video player with back button
│   │   ├── HeroBanner.tsx      # Hero section with featured movie
│   │   ├── MovieCard.tsx       # Individual movie card with hover preview
│   │   ├── MovieGrid.tsx       # Responsive grid layout for movie cards
│   │   └── Navbar.tsx          # Fixed top navigation bar
│   ├── data/
│   │   └── movies.ts           # Mock data for 9 movies (metadata + video URLs)
│   ├── store/
│   │   └── useMovieStore.ts    # Zustand store (hover state, playback state)
│   └── types/
│       └── movie.ts            # TypeScript interface for Movie entity
├── next.config.mjs             # Next.js configuration (image domains)
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies and scripts
```

### File Descriptions

| File                   | Purpose                                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------------------------------- |
| `page.tsx`             | Main entry point — renders Navbar, HeroBanner, MovieGrid sections, FullScreenPlayer overlay, and Footer   |
| `MovieCard.tsx`        | Displays movie thumbnail; plays muted video preview on hover; triggers full-screen playback on click      |
| `FullScreenPlayer.tsx` | Full-viewport video player with auto-hiding back button (appears on mouse move, hides after 3s)           |
| `HeroBanner.tsx`       | Large hero section featuring the first movie with Play and More Info buttons                               |
| `MovieGrid.tsx`        | Responsive CSS grid (1/2/3 columns) that maps movie data to MovieCard components                          |
| `Navbar.tsx`           | Fixed navigation bar that transitions from transparent to solid on scroll                                 |
| `Footer.tsx`           | Simple decorative footer with Netflix-style links                                                         |
| `movies.ts`            | Array of 9 movie objects with titles, descriptions, genres, thumbnails, and video URLs                    |
| `useMovieStore.ts`     | Zustand store managing `hoveredMovie`, `playingMovie`, and `isCursorVisible` state                        |
| `movie.ts`             | TypeScript `Movie` interface defining the shape of movie data                                             |
| `globals.css`          | Custom scrollbar, smooth scroll, dark theme base styles                                                   |

---

## 🛠️ Setup Instructions

### Prerequisites

- **Node.js** 18+ ([download](https://nodejs.org/))
- **npm** 9+ (included with Node.js)
- **Git** for cloning the repository

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/your-username/netflix-clone.git
cd netflix-clone

# 2. Install dependencies
npm install

# 3. Start development server (with hot reload)
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server with hot reload (port 3000) |
| `npm run build` | Build for production (Next.js static export) |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint to check code quality |

---

## � Video Sources

All videos are **publicly available sample videos** from Google's hosted sample bucket:

- **Preview clips**: Short trailer-style videos (ForBiggerBlazes, ForBiggerEscapes, etc.)
- **Full videos**: Open-source animated short films (Big Buck Bunny, Elephant's Dream, Sintel, Tears of Steel)

Source: `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/`

These are industry-standard test videos widely used by developers for prototyping media players. No copyrighted content is used.

---

## 🎬 How It Works

1. **Browse** — The page loads with a cinematic hero banner (85vh) featuring a random movie with Netflix Original badge and match %. Below are 6 horizontal scrolling rows of movies.
2. **Explore Rows** — Each row is independently scrollable with chevron buttons. Hover over a row to reveal "Explore All" CTA. Rows include: Trending Now, Top 10, Popular, New Releases, Watch Again, Action & Adventure.
3. **Hover Preview** — Move cursor over a movie card to see it expand with a scaled shadow, showing video preview (muted), match %, rating, genres, and action buttons. Only one preview plays at a time.
4. **Click to Play** — Click a movie card to enter full-screen playback. The main page fades out and the player takes over.
5. **Cinematic Playback** — Watch with premium controls: play/pause, progress bar with scrubbing, 10s seek buttons, volume control. Controls auto-hide after 3 seconds of inactivity.
6. **Mouse Move** — Move mouse during playback to reveal controls + back button (top-left). Cursor hides when controls are hidden for immersive experience.
7. **Go Back** — Click back button or press Escape to return to browse mode. Video stops and you're back to exploring rows.

---

## ✅ Evaluation Checklist

- [x] **9 movies displayed** in Netflix-style horizontal rows with Unsplash HD thumbnails
- [x] **Hover video preview** — One preview plays at a time with fade-in animation
- [x] **Click plays full-screen** — Cinematic playback overlay with gradient effects
- [x] **Back button on mouse move** — Transparent, auto-hiding after 3 seconds
- [x] **Back returns to browse** — Seamless page transition with fade effect
- [x] **Responsive design** — Desktop, tablet, mobile all optimized
- [x] **Clean TypeScript code** — Type-safe interfaces, zero `any` types
- [x] **Zustand state management** — Lightweight, zero boilerplate
- [x] **README with setup** — Complete documentation + component descriptions
- [x] **Demo video script** — 8-scene walkthrough included
- [x] **Premium UI/UX** — Netflix-authentic design, animations, typography
- [x] **Hero Banner** — Auto-playing featured movie section (85vh)
- [x] **Top 10 Ranking** — Movies display numerical ranks in dedicated rows
- [x] **Action Buttons** — Play, Add to List, Like, Info buttons on hover
- [x] **Player Controls** — Play/pause, seek, rewind/forward, volume

---

## 🌐 Browser Support

| Browser | Support | Notes |
|---|---|---|
| Chrome/Edge | ✅ Full | Recommended for best experience |
| Firefox | ✅ Full | All features working |
| Safari | ✅ Full | iOS Safari 14+ |
| Mobile Browsers | ✅ Full | Responsive design adapts to all screen sizes |

---

## 📝 License

This project is a prototype built for interview/demonstration purposes only.

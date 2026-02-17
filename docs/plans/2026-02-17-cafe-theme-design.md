# HKPUG Café Theme Design Document

**Date:** 2026-02-17
**Status:** Approved
**Theme:** Retro Hong Kong Café/Bakery (冰室)

## Overview

Single-page website with 4 full-viewport sections. Each section uses a themed background image with interactive elements positioned on top. The design evokes a nostalgic HK café atmosphere while showcasing HKPUG as a warm, down-to-earth community.

## Brand Identity

- **Warm-heartening** - welcoming and friendly
- **Down-to-earth** - approachable and practical
- **Human connection focused** - emphasizing real relationships

## Architecture

### File Structure

```
src/
├── pages/
│   ├── en/index.astro          # Single-page with 4 sections
│   └── zh-hk/index.astro       # Chinese version
├── components/
│   ├── sections/
│   │   ├── HeroSection.astro
│   │   ├── EventsSection.astro
│   │   ├── AboutSection.astro
│   │   └── ResourcesSection.astro
│   ├── SnakeGame.astro         # Extracted game logic
│   ├── Newspaper.astro         # About Us content
│   └── PriceTag.astro          # Resource links
├── layouts/
│   └── CafeLayout.astro        # New layout (no header)
└── styles/
    └── global.css
```

### Layout Component (CafeLayout.astro)

- No fixed header/footer for immersive experience
- `overflow-x-hidden` on body
- Footer at bottom of page (after all sections)

---

## Section 1: Hero

**Background:** `hkpug-bg-3-4k.webp`
- Vintage TV in center
- Bakery display case on left
- Sleeping cat on right
- Striped curtains dividing sections

### Elements

1. **HKPUG Text**
   - MTR Sung font
   - Positioned over TV screen area
   - White with drop shadow
   - Fades out when game starts

2. **TV Clickable Zone**
   - Absolutely positioned over TV screen
   - `cursor: pointer`
   - Click triggers snake game

3. **Snake Game** (ported from existing code)
   - Canvas overlays TV screen
   - Mosaic tile background (estate blue/yellow)
   - White snake, red food
   - Arrow key controls (WASD also works)
   - Wrap-around movement
   - Score display
   - "CONN_LOST" crash message

### Interaction Flow

1. User sees HKPUG text on TV
2. Clicks TV → HKPUG fades, snake game starts
3. Plays with arrow keys
4. Crashes → game stops, HKPUG returns

---

## Section 2: Events

**Background:** `hkpug-wall-bg-3-4k.webp`
- Light green tiled wall
- Calendar showing "18"
- Metal hook

### Elements

**Menu Board** (adapted from existing EventsSection)
- Cream paper background (`#fffbf0`)
- Red double-border styling
- "EVENTS" header stamp
- Slight rotation for natural look
- Positioned on right side of wall

**Menu Structure:**
- Set A: Upcoming events (red border)
  - "Free drink" badge
  - Dotted leaders
- Set B: Past events (green border)
- Footer: Meetup link

### Mock Data

```javascript
const upcomingEvents = [
  { title: "Intro to Python & AI", date: "Mar 15" },
  { title: "Data Science Workshop", date: "Apr 20" }
];
const pastEvents = [
  { title: "Web Scraping 101", date: "Feb 05" },
  { title: "Monthly Meetup", date: "Jan 12" }
];
```

---

## Section 3: About Us

**Background:** Composite table scene

### Elements (Z-index layers)

1. **French Toast** (z-30) - center, clickable
2. **Red Bean Ice** (z-20) - top-right corner
3. **Cutlery** (z-20) - lower-left corner
4. **Newspaper** (z-10) - center, underneath french toast

### French Toast Animation

```css
.french-toast {
  transition: transform 0.5s ease-out;
  cursor: pointer;
}
.french-toast.revealed {
  transform: translate(-60%, -60%); /* slides to upper-left */
}
```

Click toggles `.revealed` class.

### Newspaper Content

- "About HKPUG" headline
- Brief history
- Mission statement
- PyCon HK mention

---

## Section 4: Resources

**Background:** `hkpug-takeout-bg-3-4k.webp`
- Pink display cabinet
- Three shelves with baked goods
- Vintage cash register on left

### Elements

**Price Tags** on cabinet shelves:
1. Discord - "Chat with us"
2. Slides - "Past Presentations"

### Price Tag Component

- Cardboard/paper aesthetic (tan/beige)
- Slight rotation and shadow
- Hover: lifts slightly (`translateY(-4px)`)
- Opens in new tab

```typescript
interface Props {
  title: string;      // "Discord" or "Slides"
  subtitle: string;   // "Chat" or "Talks"
  href: string;       // URL
}
```

---

## Technical Details

### Image Handling

```css
.section-bg {
  background-size: cover;
  background-position: center; /* crops at center for mobile 9:16 */
}
```

### i18n

- All text through `useTranslations(lang)`
- Same translation keys structure
- Add new keys for newspaper content

### Responsive Strategy

- Desktop-first design
- Images crop at center for mobile
- Element positions may need adjustment via media queries

---

## Constraints

- Start fresh but port snake game + menu styling
- Desktop-first, mobile secondary
- No fixed navigation for now (can add later)
- Mock data for events (RSS integration later)

---

## Out of Scope

- Navigation UI (dots, MTR-style, etc.)
- Real Meetup RSS integration
- Cat breathing animation
- Blog section

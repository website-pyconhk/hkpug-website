# HKPUG Website Implementation Todo

**Project:** Hong Kong Python User Group (HKPUG) Website
**Tech Stack:** Astro 6.0 Beta + Cloudflare Pages
**Languages:** English (en), Traditional Chinese Hong Kong (zh-hk)
**Created:** 2026-02-14
**Updated:** 2026-02-17

---

## Project Overview

Building a bilingual website for HKPUG to replace the existing python.hk static site.

### Brand Identity

HKPUG is a community that is:
- **Warm-heartening** - welcoming and friendly
- **Down-to-earth** - approachable and practical
- **Human connection focused** - emphasizing real relationships over technology

The website uses a **retro Hong Kong café/bakery (冰室)** aesthetic to evoke nostalgia and a sense of community gathering.

---

## Visual Design Specifications

### Background Assets

| File | Description | Section |
|------|-------------|---------|
| `hkpug-bg-3-4k.webp` | Scene with vintage TV, bakery case, sleeping cat | Hero |
| `hkpug-wall-bg-3-4k.webp` | Tiled wall with calendar showing "18", metal hook | Events |
| `hkpug-takeout-bg-3-4k.webp` | Bakery interior with pink display cabinet | Resources |
| `hkpug-table-french-toast-3-4k.webp` | French toast with butter and syrup on white plate | About Us |
| `hkpug-table-red-bean-ice-3-4k.webp` | Bowl of red bean ice with spoon | About Us |
| `hkpug-table-cultery-3-4k.webp` | Fork and knife on folded napkin | About Us |
| `hkpug-table-bg-3-4k.webp` | Menu/flyer with pastry illustration | Events |

---

## Section Specifications

### 1. Hero Section

**Background:** `hkpug-bg-3-4k.webp`

**Concept:**
- The mosaic "HKPUG" text sits on the screen of the **orange vintage TV** in the center
- Clicking the TV or the "HKPUG" text triggers a **snake game**

**Tasks:**
- [ ] Create single-page layout structure
- [ ] Set up full-viewport sections with smooth scroll
- [ ] Position "HKPUG" mosaic text on the TV screen area
- [ ] Implement snake game trigger on click
- [ ] Create snake game overlay/modal
- [ ] Snake game should be Python-themed (green snake, Python logo as food?)

**Interactivity:**
| Element | Action | Result |
|---------|--------|--------|
| TV/HKPUG text | Click | Snake game starts |

---

### 2. Events Section

**Background:** `hkpug-wall-bg-3-4k.webp`

**Concept:**
- The calendar on the wall shows "18" - could display next event date
- An interactive menu is **hung on the wall** (near the calendar/hook)
- Users can interact with the menu to see upcoming events

**Tasks:**
- [ ] Position menu on the wall area (near the calendar/hook)
- [ ] Menu should display upcoming HKPUG events from Meetup RSS
- [ ] Calendar number dynamically shows next event date
- [ ] Add hover/interaction effects on menu items

**Interactivity:**
| Element | Action | Result |
|---------|--------|--------|
| Menu | Click/Hover | Reveal event details |
| Calendar | Display | Show next event date |

---

### 3. About Us Section

**Background:** Composite scene on a table

**Concept:**
- A newspaper with "About Us" content is **underneath the french toast**
- **French toast** is in the **center** (highest z-index, clickable)
- **Red bean ice** is in the **top-right corner**
- **Cutlery** is in the **lower-left corner**
- User must **click the french toast** to move it aside and reveal the About Us newspaper

**Layout (z-index from high to low):**
```
┌─────────────────────────────────────┐
│                    [Red Bean Ice]   │  <- top right
│                                     │
│         [French Toast]              │  <- center (clickable, moves aside)
│                                     │
│ [Cutlery]                           │  <- lower left
│                                     │
│        [Newspaper - About Us]       │  <- underneath french toast
└─────────────────────────────────────┘
```

**Tasks:**
- [ ] Create composite background or position individual images
- [ ] Position french toast in center with high z-index
- [ ] Position red bean ice in top-right
- [ ] Position cutlery in lower-left
- [ ] Create newspaper element with About Us content
- [ ] Implement click-to-move animation on french toast
- [ ] French toast slides aside to reveal newspaper
- [ ] Second click returns french toast to center

**Interactivity:**
| Element | Action | Result |
|---------|--------|--------|
| French toast | Click | Slides aside to reveal About Us newspaper |
| French toast (again) | Click | Returns to center position |

---

### 4. Resources Section

**Background:** `hkpug-takeout-bg-3-4k.webp`

**Concept:**
- Links to resources (Google Drive, Discord) are displayed as **price tags** on the **display cabinet**
- Price tags should look like those found in traditional HK bakeries (cardboard/paper look)

**Tasks:**
- [ ] Design price tag component (cardboard/paper aesthetic)
- [ ] Position price tags on the display cabinet shelves
- [ ] Add Google Drive link as a price tag
- [ ] Add Discord link as a price tag
- [ ] Add more resource links as needed
- [ ] Add hover effects (price tag lifts slightly)

**Interactivity:**
| Element | Action | Result |
|---------|--------|--------|
| Google Drive price tag | Click | Opens Google Drive |
| Discord price tag | Click | Opens Discord invite |

---

## Implementation Roadmap

### Phase 1: Foundation
- [ ] Set up single-page layout structure with 4 full-viewport sections
- [ ] Add all background images with proper positioning
- [ ] Implement smooth scrolling between sections
- [ ] Set up responsive image handling (4K sources, responsive versions)
- [ ] Create base CSS for the café aesthetic

### Phase 2: Hero Section (Priority 1)
- [ ] Position HKPUG mosaic text on TV screen
- [ ] Build snake game component
- [ ] Add click trigger for snake game
- [ ] Test on mobile

### Phase 3: About Us Section (Priority 2)
- [ ] Position all table items (french toast, red bean ice, cutlery)
- [ ] Create newspaper content component
- [ ] Implement french toast click-to-reveal animation
- [ ] Add About Us content to newspaper

### Phase 4: Events Section (Priority 3)
- [ ] Integrate Meetup RSS feed
- [ ] Position menu on wall
- [ ] Display events in menu format
- [ ] Dynamic calendar date display

### Phase 5: Resources Section (Priority 4)
- [ ] Create price tag component
- [ ] Position price tags on cabinet
- [ ] Add resource links
- [ ] Hover animations

### Phase 6: Polish
- [ ] i18n for all content (EN + ZH-HK)
- [ ] Mobile responsiveness
- [ ] Accessibility (ARIA, keyboard nav)
- [ ] Loading states for images
- [ ] Final animations and transitions

---

## Technical Implementation

### File Structure (New)

```
src/
├── pages/
│   ├── index.astro              # Redirects to /en/
│   ├── en/
│   │   └── index.astro          # Single-page app with all sections
│   └── zh-hk/
│       └── index.astro          # Chinese version
├── components/
│   ├── sections/
│   │   ├── HeroSection.astro
│   │   ├── EventsSection.astro
│   │   ├── AboutSection.astro
│   │   └── ResourcesSection.astro
│   ├── SnakeGame.astro
│   ├── PriceTag.astro
│   ├── EventMenu.astro
│   ├── Newspaper.astro
│   └── FrenchToast.astro
├── layouts/
│   └── SinglePageLayout.astro
├── lib/
│   └── meetup.ts                # RSS feed parser
├── i18n/
│   ├── ui.ts                    # Translation strings
│   └── utils.ts                 # Helper functions
└── styles/
    └── global.css
```

### Key Commands

```bash
pnpm dev          # Development server
pnpm build        # Production build
pnpm preview      # Preview production build
pnpm test         # Run unit tests
pnpm test:e2e     # Run E2E tests
```

---

## Reference

### Social Links
- Facebook Group: https://www.facebook.com/groups/hkpug/
- Meetup: https://www.meetup.com/pythonhk/
- Discord: [invite link]
- Google Drive: [link]
- GitHub: https://github.com/pythonhk
- PyCon HK: https://pycon.hk/

### Meetup RSS Feed
- **URL:** `https://www.meetup.com/pythonhk/events/rss/`
- **No authentication required** - public feed

### Supporters
- JetBrains: https://www.jetbrains.com/

---

## Future Enhancements

1. **Cat breathing animation** - Subtle animation on the sleeping cat in hero
2. **Blog section** - Separate blog page or modal
3. **Member testimonials** - Could be added as "customer reviews" on the café theme
4. **Event archive** - Past events displayed somewhere
5. **Newsletter signup** - Maybe as a "subscription card" on the table

---

*Last updated: 2026-02-17*

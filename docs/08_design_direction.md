# ABcube — Stage 8: Design Direction & Visual Identity Moodboard

**Product Name:** ABcube  
**Document Stage:** Stage 8 — Design Direction, Visual Identity & Aesthetic Foundations  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Reference Document:** ABcube PRD (Section 21, 22)  

---

## 1. Creative Concept & Design Philosophy

The design direction for ABcube is **"Contemporary Architectural Luxury"**.

It merges the restrained sophistication of international private members' clubs (such as Aman Resorts, Soho House, and Equinox) with the vibrant, confident elegance of contemporary urban Nigeria (Ikoyi, Victoria Island, and Maitama Abuja).

```
   TRADITIONAL LEGACY CLUBS                     GENERIC SAAS / BOOTSTRAP                    ABCUBE CONTEMPORARY LUXURY
┌───────────────────────────────┐           ┌───────────────────────────────┐           ┌───────────────────────────────┐
│ • Stodgy, archaic aesthetic   │           │ • Bright blue gradient buttons│           │ • Deep Forest Green canvas     │
│ • Low-contrast serif walls    │           │ • Cluttered cards & drop-shadows│           │ • Muted Warm Gold accents     │
│ • Uninviting, bureaucratic    │    vs     │ • Generic tech aesthetic      │    vs     │ • Restrained, elegant typography│
│ • Rigid desktop-only layouts  │           │ • Feels like software utility │           │ • Architectural photography   │
│ • Disconnected physical vibes │           │ • Lacks warmth and lifestyle  │           │ • Effortless digital ease     │
└───────────────────────────────┘           └───────────────────────────────┘           └───────────────────────────────┘
```

### Core Design Principles:
1. **Sanctuary & Grounding**: Deep forest green and warm ivory create a psychological sense of retreat from the bustle of the city.
2. **Tactile Craftsmanship**: Fine 1px hairline borders in muted gold, subtle glassmorphism on sticky headers, and generous whitespace.
3. **Editorial Typography**: Pairing an authoritative editorial serif for prestigious headlines with a crisp, geometric sans-serif for UI elements and financial tabular numbers.
4. **Cinematic Spatial Flow**: Full-bleed lifestyle imagery, fluid transitions, and clear visual hierarchy that guides users without cognitive overload.

---

## 2. Color Palette & Token Hierarchy

```mermaid
flowchart LR
    subgraph PrimaryPalette["Primary Brand Palette"]
        P1["Deep Forest Green\n#173C32\nDominant Brand Sanctuary"]
        P2["Dark Forest Base\n#0E241E\nEvening & Dark Canvas"]
        P3["Warm Ivory\n#F7F5EF\nPrimary Public Canvas"]
        P4["Muted Warm Gold\n#B99A62\nLuxury Accent & Highlights"]
    end

    subgraph NeutralPalette["Neutral & Surface Palette"]
        N1["Charcoal / Off-Black\n#1A1C1A\nPrimary Headings & Text"]
        N2["Subtle Stone Grey\n#E9E9E4\nCard Dividers & Borders"]
        N3["Pure White\n#FFFFFF\nCrisp Cards & Text On Dark"]
    end

    subgraph SemanticPalette["Semantic & Financial Status"]
        S1["Emerald Success\n#10B981\nConfirmed / Active"]
        S2["Amber Pending\n#F59E0B\nSlot Held / Review"]
        S3["Crimson Alert\n#EF4444\nDeclined / Cancelled"]
        S4["Royal Slate\n#3B82F6\nGateway Rail / Info"]
    end
```

### Detailed Color Token Specifications:

| Token Name | Hex Code | HSL | Contrast Ratio (vs White / Canvas) | Primary Usage |
|---|---|---|---|---|
| `--color-forest-deep` | `#173C32` | `165°, 45%, 16%` | 10.4:1 (AAA on White) | Primary brand hero, VIP badges, primary buttons |
| `--color-forest-dark` | `#0E241E` | `165°, 44%, 10%` | 14.8:1 (AAA on White) | Dark theme surfaces, lounge & night mode headers |
| `--color-ivory-warm` | `#F7F5EF` | `45°, 33%, 95%` | Base Light Canvas | Public website background, light card surfaces |
| `--color-gold-muted` | `#B99A62` | `38°, 38%, 55%` | 3.2:1 (Large text AA on Forest) | Key CTA borders, metallic icons, VIP accents |
| `--color-gold-light` | `#DFCA9F` | `40°, 48%, 75%` | 5.8:1 (AA on Forest) | Interactive hover states, subtle card borders |
| `--color-charcoal` | `#1A1C1A` | `120°, 4%, 11%` | 13.9:1 (AAA on Ivory) | Body text, high-contrast dark elements |
| `--color-stone-soft` | `#E9E9E4` | `60°, 7%, 91%` | 1.2:1 (Subtle border) | Hairline 1px dividers, modal borders |
| `--color-emerald` | `#10B981` | `160°, 84%, 39%` | 4.8:1 (AA on Forest) | Wallet credit success, active booking badges |
| `--color-amber` | `#F59E0B` | `38°, 92%, 50%` | 3.5:1 (Warning badge) | 10-minute slot lock countdown, pending reviews |
| `--color-crimson` | `#EF4444` | `0°, 84%, 60%` | 4.6:1 (AA on Dark) | Payment errors, cancelled bookings, danger zones |

---

## 3. Typography Hierarchy & Pairings

We establish a **dual-font typographic architecture** pairing an editorial luxury serif with a high-performance modern geometric sans-serif:

```
DISPLAY & EDITORIAL HEADLINES: Playfair Display / Cormorant Garamond
"One Destination. Multiple Experiences. A Better Way to Enjoy Life."

BODY, INTERFACE & NAVIGATION: Plus Jakarta Sans / Inter
"Book floodlit courts, manage VIP spa credits, and fund your wallet with instant liquidity."

FINANCIAL DATA & CODE VALUES: JetBrains Mono (Tabular Numbers)
"₦ 180,000.00  |  TRX-2026-WLT-00491  |  18:00 - 19:00"
```

### Typographic Scale:

| Style Class | Font Family | Weight | Size (Desktop) | Line Height | Letter Spacing | Purpose |
|---|---|---|---|---|---|---|
| **Display 1** | Cormorant / Playfair | SemiBold (600) | `56px / 3.5rem` | `1.1` | `-0.02em` | Homepage Hero Title |
| **Heading 1** | Cormorant / Playfair | Medium (500) | `40px / 2.5rem` | `1.2` | `-0.01em` | Facility & Membership Page Titles |
| **Heading 2** | Plus Jakarta Sans | SemiBold (600) | `28px / 1.75rem` | `1.3` | `-0.01em` | Section Titles, Modal Headers |
| **Heading 3** | Plus Jakarta Sans | Medium (500) | `20px / 1.25rem` | `1.4` | `0em` | Card Titles, Dashboard Widgets |
| **Body Large**| Plus Jakarta Sans | Regular (400) | `18px / 1.125rem`| `1.6` | `0em` | Hero Subtitles, Lead Paragraphs |
| **Body Regular**| Plus Jakarta Sans | Regular (400) | `15px / 0.938rem`| `1.5` | `0em` | General UI copy, descriptions |
| **Label / Nav**| Plus Jakarta Sans | SemiBold (600) | `13px / 0.813rem`| `1.2` | `+0.05em (Caps)`| Navigation links, Badges, Table Headers |
| **Currency Data**| JetBrains Mono / Inter | Medium (500) | `24px / 1.5rem` | `1.2` | `0em (Tabular)` | Wallet balances, Total prices, Clock timers |

---

## 4. Imagery & Moodboard Art Direction

### 4.1 Aesthetic Tone & Photography Guidelines
- **Lighting**: Natural golden-hour sunlight filtering through architectural pergolas, complemented by warm 2700K ambient interior lighting.
- **Environment**: Lush tropical greenery (monstera, palms, living plant walls) contrasting against warm limestone, terracotta clay tennis courts, brass hardware, and deep green velvet lounge seating.
- **People**: Sophisticated, authentic representation of urban Nigerian executives, tastemakers, and families dressed in understated luxury athletic and smart-casual attire.
- **Composition**: Asymmetrical, architectural crops emphasizing craftsmanship, texture (clay court dust, steam in hydrotherapy suites, artisanal ice in cocktails), and human vitality.

```
+------------------------------------+ +------------------------------------+
| [PHOTO MOOD: SPA & WELLNESS]       | | [PHOTO MOOD: TENNIS & ATHLETICS]   |
| Warm limestone, steam, bamboo,     | | French red clay court at sunset,   |
| organic linen, acoustic calmness   | | floodlit night play, crisp white line|
+------------------------------------+ +------------------------------------+
+------------------------------------+ +------------------------------------+
| [PHOTO MOOD: RESTAURANT & WINE]    | | [PHOTO MOOD: BAR & EVENING LOUNGE] |
| Marble tables, brass cutlery,      | | Deep green velvet booths, amber    |
| contemporary West African plating  | | spirits, live acoustic jazz vibes  |
+------------------------------------+ +------------------------------------+
```

---

## 5. UI Elevation, Shadows & Border Craftsmanship

- **Elevation 0 (Flat)**: Background canvas (`#F7F5EF` or `#173C32`).
- **Elevation 1 (Card Level)**: Surface `#FFFFFF` on light or `#0E241E` on dark.
  - Border: `1px solid rgba(185, 154, 98, 0.2)` (Muted Gold hairline).
  - Shadow: `0 4px 20px -2px rgba(23, 60, 50, 0.05)`.
- **Elevation 2 (Floating Popover / Dropdown)**:
  - Surface: `#FFFFFF` with `backdrop-filter: blur(12px)`.
  - Shadow: `0 12px 32px -4px rgba(23, 60, 50, 0.12)`.
- **Elevation 3 (Modal Overlay / Pass Sheet)**:
  - Shadow: `0 24px 64px -8px rgba(14, 36, 30, 0.3)`.
- **Corner Radii Hierarchy**:
  - Buttons & Badges: `rounded-full` (Pill shape) for buttons and status indicators.
  - Facility Cards & Dashboard Widgets: `rounded-2xl` (`16px`) for warm, inviting tactility.
  - Modals & Booking Steppers: `rounded-3xl` (`24px`).

---

## 6. Design Direction Stage Sign-Off

Upon stakeholder approval of Stage 8 (Design Direction & Visual Identity), the project advances directly to **Stage 9: Design System & Reusable Components** (authoring complete CSS variables, tokens, button states, input variants, and UI component specifications).

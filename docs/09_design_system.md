# ABcube — Stage 9: Design System & Component Library

**Product Name:** ABcube  
**Document Stage:** Stage 9 — Design System, Tokens & Reusable Component Library  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Reference Document:** ABcube PRD (Section 21, 22)  

---

## 1. Design Tokens & Foundations (CSS / Tailwind Variables)

```css
:root {
  /* Brand Sanctuary Colors */
  --color-forest-900: #0E241E;   /* Dark base / evening lounge canvas */
  --color-forest-800: #173C32;   /* Primary brand forest green */
  --color-forest-700: #1F4D41;   /* Hover surface on dark */
  --color-forest-600: #296153;   /* Lighter accent forest */
  
  /* Canvas & Warm Neutrals */
  --color-ivory-50:  #FAF9F5;    /* Lightest bleached canvas */
  --color-ivory-100: #F7F5EF;    /* Primary public background */
  --color-ivory-200: #EFECE1;    /* Secondary card surface */
  --color-stone-300: #E2DFD2;    /* Hairline borders on light */
  --color-stone-400: #C5C1B2;    /* Inactive icons / muted text */
  --color-charcoal:  #1A1C1A;    /* Primary typography on light */
  
  /* Metallic Accent Gold */
  --color-gold-300:  #DFCA9F;    /* Soft gold hover / highlights */
  --color-gold-400:  #CDB07B;    /* Medium warm gold */
  --color-gold-500:  #B99A62;    /* Primary luxury gold token */
  --color-gold-600:  #9E814D;    /* Pressed active gold */
  
  /* Semantic Status */
  --color-emerald:   #10B981;    /* Active pass / success debit */
  --color-amber:     #F59E0B;    /* 10-Minute slot lock / pending */
  --color-crimson:   #EF4444;    /* Error / decline / danger */
  --color-slate-blue:#3B82F6;    /* Paystack gateway rail / info */

  /* Typography Stacks */
  --font-serif: 'Cormorant Garamond', 'Playfair Display', Georgia, serif;
  --font-sans: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;

  /* Spacing Scale (8pt Grid) */
  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;
  --space-4: 16px;  --space-5: 20px;  --space-6: 24px;
  --space-8: 32px;  --space-10: 40px; --space-12: 48px;
  --space-16: 64px; --space-20: 80px; --space-24: 96px;

  /* Border Radii */
  --radius-sm: 6px;    /* Badges & inline pills */
  --radius-md: 10px;   /* Form inputs */
  --radius-lg: 16px;   /* Standard cards & lists */
  --radius-xl: 24px;   /* Facility cards & modal panels */
  --radius-full: 9999px; /* Primary CTA buttons & slot pills */

  /* Shadows */
  --shadow-subtle: 0 4px 20px -2px rgba(23, 60, 50, 0.05);
  --shadow-hover:  0 10px 30px -4px rgba(23, 60, 50, 0.12);
  --shadow-modal:  0 25px 65px -10px rgba(14, 36, 30, 0.35);
  --shadow-gold:   0 0 25px rgba(185, 154, 98, 0.35);
}
```

---

## 2. Button Component Architecture & Interaction States

All buttons share high-touch tactile feedback, subtle border transitions, and clear accessibility focus rings:

```
[ BUTTON MATRIX ]
┌───────────────────────────┬────────────────────────────────────────────────────────────────────────┐
│ VARIANT                   │ INTERACTION STATES (Default, Hover, Active, Disabled, Loading)          │
├───────────────────────────┼────────────────────────────────────────────────────────────────────────┤
│ Primary Luxury CTA        │ [ Default: Deep Forest #173C32 | Border: 1px Gold #B99A62 | Text: Ivory]│
│ (e.g. "Become a Member")  │ [ Hover:   #1F4D41 | Gold Glow shadow | translateY(-1px)              ]│
│                           │ [ Active:  #0E241E | scale(0.98)                                       ]│
│                           │ [ Disabled:Opacity 0.4 | cursor: not-allowed                          ]│
│                           │ [ Loading: Spinner replaces label | aria-busy="true"                   ]│
├───────────────────────────┼────────────────────────────────────────────────────────────────────────┤
│ Gold Accent CTA           │ [ Default: Muted Gold #B99A62 | Text: Forest #0E241E | Weight: 600     ]│
│ (e.g. "Reserve Slot")     │ [ Hover:   Lighter Gold #DFCA9F | Box-shadow gold glow                ]│
│                           │ [ Active:  Darker Gold #9E814D                                         ]│
├───────────────────────────┼────────────────────────────────────────────────────────────────────────┤
│ Secondary Outline         │ [ Default: Transparent | 1.5px Hairline Stone #C5C1B2 | Text: Charcoal]│
│ (e.g. "Explore Details")  │ [ Hover:   Border: Gold #B99A62 | Text: Forest #173C32                 ]│
│                           │ [ Active:  Background: rgba(185, 154, 98, 0.08)                        ]│
├───────────────────────────┼────────────────────────────────────────────────────────────────────────┤
│ Tertiary Ghost / Link     │ [ Default: Transparent | Underline offset 4px | Text: Gold/Forest      ]│
│ (e.g. "View Compare ->")  │ [ Hover:   Letter-spacing expands slightly + right arrow translates   ]│
└───────────────────────────┴────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Form Controls & Input System

### 3.1 Currency Input with NGN (₦) Adornment
```
+-------------------------------------------------------------------+
| FUNDING AMOUNT (₦)                                                |
| +----+----------------------------------------------------------+ |
| | ₦  |  150,000.00                                              | |
| +----+----------------------------------------------------------+ |
| Helper: Min deposit ₦5,000  •  Max daily ₦2,000,000               |
+-------------------------------------------------------------------+
- States:
  - Default: Border 1px solid var(--color-stone-300), Background: #FFFFFF
  - Focus: Border 1.5px solid var(--color-gold-500), Ring 3px rgba(185, 154, 98, 0.15)
  - Error: Border 1.5px solid var(--color-crimson), Error text in red
```

### 3.2 Nigerian Phone Number Input
```
+-------------------------------------------------------------------+
| PHONE NUMBER                                                      |
| +-------+-------------------------------------------------------+ |
| | 🇳🇬 +234 | 803 123 4567                                         | |
| +-------+-------------------------------------------------------+ |
+-------------------------------------------------------------------+
```

### 3.3 Dynamic Time-Slot Selector Pill
```
[ TIME SLOT STATES ]
[ 06:00 - 07:00 ] -> Default Available (White card, grey border, hover to gold)
[ 07:00 - 08:00 ] -> Selected (Deep Forest #173C32, Ivory text, Gold border)
[ 08:00 - 09:00 ] -> Booked / Disabled (Muted grey, strikethrough, unclickable)
[ 18:00 - 19:00 ] -> Peak Floodlit [★ Peak] (Amber badge indicator)
[ 19:00 - 20:00 ] -> Held by You (Amber outline with pulsating "09:42" lock icon)
```

---

## 4. Complex Reusable Components

### 4.1 Facility Showcase Card Component
```
+--------------------------------------------------------------------+
| [ IMAGE: Tennis Red Clay Court (High-Res 16:9) ]                   |
| [CATEGORY BADGE: ATHLETICS & SPORTS]             [RATING: 5.0 ★]   |
|                                                                    |
| TENNIS COURTS                                                      |
| 2 Red Clay & 2 Decoturf hard courts equipped with 500-lux          |
| tournament floodlights and professional ITF certified coaching.     |
|                                                                    |
| SPEC TAGS:  [ Red Clay ]  [ Floodlit ]  [ Racket Rental Available ]|
|                                                                    |
| PRICING:                                                           |
| From ₦15,000 / hr (Non-Members)  •  Free for VIP Members (4 hrs/mo)|
|                                                                    |
| [ Learn More ]                        [ Reserve Court Now -> ]     |
+--------------------------------------------------------------------+
```

### 4.2 Membership Tier Comparison Card
```
+--------------------------------------------------------------------+
| [VIP MEMBERSHIP]                                  [MOST PRESTIGIOUS]
| For those who command uncompromised luxury and seamless recreation |
|                                                                    |
| ₦ 1,200,000 / year                                                 |
| (Billed annually — equivalent to ₦100,000 / month)                 |
|                                                                    |
| PRIVILEGES INCLUDED:                                               |
|  ✓ Unlimited Gym & Bio-Recovery Access                             |
|  ✓ 4 Complimentary Spa Treatments per Month                        |
|  ✓ 4 Free Tennis or Football Court Hours per Month                 |
|  ✓ Priority Instant Table Reservations in Restaurant & VIP Lounge  |
|  ✓ 8% Cashback credited to ABcube Digital Wallet on all club spend  |
|  ✓ 12 Guest Day-Passes per Quarter                                 |
|  ✓ 24/7 Dedicated Concierge & Valet Service                        |
|                                                                    |
| [ Become a VIP Member Now ]                                        |
+--------------------------------------------------------------------+
```

### 4.3 Digital Check-In Pass & Boarding Ticket
```
+--------------------------------------------------------------------+
| ABCUBE LIFESTYLE CLUB                           DIGITAL PASS #8941 |
| GUEST: Dr. Amina Bello                          TIER: VIP Member   |
|--------------------------------------------------------------------|
| FACILITY: Tennis Centre Court 1 (Clay)                             |
| DATE:     Saturday, 28 Nov 2026                                    |
| TIME:     18:00 - 19:00 (Peak Floodlit)                            |
| STATUS:   CONFIRMED                                                |
|----------------- - - - - - PERFORATED FOLD - - - - - - ------------|
|                                                                    |
|               +-----------------------------+                      |
|               |  [ HIGH-RES QR PASS CODE ]  |                      |
|               |      SCAN AT FRONT DESK     |                      |
|               +-----------------------------+                      |
|                                                                    |
| [ + Add to Apple Wallet ]               [ Save to Google Wallet ]  |
+--------------------------------------------------------------------+
```

### 4.4 Split-Payment Interactive Selector Widget
```
+--------------------------------------------------------------------+
| PAYMENT METHOD SUMMARY                                             |
| Total Due:                                             ₦ 60,000.00 |
|                                                                    |
| [ ( ) Pay Full ₦60,000 via Debit Card / Bank Transfer (Paystack) ] |
| [ (o) Split Payment (Recommended)                                ] |
|                                                                    |
|   Available ABcube Wallet Balance:       ₦ 35,000.00               |
|   Amount to Debit from Wallet:         - ₦ 35,000.00               |
|   --------------------------------------------------               |
|   Remaining Balance Charged to Card:     ₦ 25,000.00               |
|                                                                    |
| [ Lock Slot & Pay ₦25,000 via Card (09:48) -> ]                    |
+--------------------------------------------------------------------+
```

---

## 5. Accessibility & Interaction Specifications (WCAG 2.1 AA)

1. **Focus Rings**: Universal `:focus-visible` styling using `outline: 2px solid #B99A62` with a `2px offset`.
2. **Screen Reader Live Regions**: Real-time 10-minute slot lock countdown timer announces updates via `aria-live="polite"` at 5-minute, 2-minute, and 1-minute milestones.
3. **Touch Targets**: Minimum interactive touch area on mobile displays is $48\text{px} \times 48\text{px}$.
4. **Motion & Transitions**: All UI state animations respect `prefers-reduced-motion: reduce` by degrading to immediate opacity cuts.

---

## 6. Design System Stage Sign-Off

Upon stakeholder approval of Stage 9 (Design System & Reusable Components), the project advances directly to **Stage 10: High-Fidelity UI Design** (crafting the full, pixel-perfect production screen designs across public pages, checkout, and portal dashboards).

# ABcube — Stage 10: High-Fidelity UI Design & Screen Architecture

**Product Name:** ABcube  
**Document Stage:** Stage 10 — High-Fidelity UI Design Specifications  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Reference Document:** ABcube PRD (Sections 7, 8, 9, 10, 11, 14, 15, 21, 23)  

---

## 1. High-Fidelity Screen Architecture Overview

Stage 10 translates the wireframes and design system tokens into pixel-perfect high-fidelity screen specifications, rendering components in their true contemporary architectural luxury styling.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              ABCUBE HIGH-FIDELITY SCREEN SUITE                          │
├───────────────────────────────┬───────────────────────────────┬────────────────────────┤
│ 1. PUBLIC DISCOVERY SUITE     │ 2. RESERVATIONS & COMMERCE    │ 3. CUSTOMER & ADMIN    │
│ • Homepage (Cinematic Luxury) │ • Facility Detail & Specs     │ • Customer Dashboard   │
│ • 6 Facility Experiential Hubs│ • 10-Min Concurrency Checkout │ • Digital Wallet Hub   │
│ • Membership Comparison Matrix│ • Split Payment Engine Modal  │ • QR Pass Boarding Card│
│ • Direct Member Onboarding    │ • Policy Reschedule Engine    │ • Admin Master Grid    │
└───────────────────────────────┴───────────────────────────────┴────────────────────────┘
```

---

## 2. Screen 1: Public Homepage (`/`)

### Visual Composition:
- **Header**: Deep Forest Green (`#173C32`) with 85% opacity backdrop blur.
  - Left: Gold Monogram logo **ABCUBE** in Cormorant Garamond with a delicate geometric cube mark.
  - Center: Nav items (*About*, *Experiences ▾*, *Membership*, *Reservations*, *Events*, *Contact*) in Plus Jakarta Sans (`14px`, tracking `+0.02em`).
  - Right: `[Sign In]` link in Ivory + `[Become a Member]` pill button in Forest Green with a 1.5px Muted Gold border (`#B99A62`).
- **Hero Section**:
  - Full-width cinematic background video/photo showing golden-hour light streaming across the red clay tennis courts and the tranquil hydrotherapy spa.
  - Tagline (Upper pill): `PREMIER RECREATIONAL & LIFESTYLE CLUB • LAGOS, NIGERIA`
  - Headline (Playfair/Cormorant, 56px): *"One Destination. Multiple Experiences. A Better Way to Enjoy Life."*
  - Subtitle: *"Discover Nigeria's premier wellness, athletic, culinary, and social club. Six world-class facilities united under one seamless digital membership."*
  - Dual CTAs:
    - Primary Button: `[ Explore Experiences ]` (Solid Muted Gold `#B99A62` with dark forest text).
    - Secondary Button: `[ Compare Memberships ]` (Transparent with 1.5px Warm Ivory border).
  - Ticker Bar (Bottom of Hero): Floating glassmorphic pill showcasing live facility counters:
    *✦ 2 Red Clay & 2 Hard Courts • ✦ 5 & 7 Astro-Turf Pitches • ✦ Hydrotherapy & 6 Spa Suites • ✦ Fine Dining & Wine Cellar • ✦ 1,200m² Gym Floor • ✦ VIP Executive Lounge*
- **The ABcube Philosophy Section**:
  - Warm Ivory (`#F7F5EF`) canvas.
  - Left: Two offset architectural imagery cards with 16px border-radius and subtle gold hairline borders.
  - Right: Editorial typography highlighting the club's four cornerstones: **Sanctuary**, **Performance**, **Gastronomy**, and **Community**.
- **Six-Pillar Experiential Grid**:
  - Interactive 3-column, 2-row luxury card grid.
  - Each card features:
    - 16:9 high-res image with subtle hover zoom (`scale-105 transition-all 500ms`).
    - Top tag: Category pill (`WELLNESS`, `ATHLETICS`, `DINING`, `SOCIAL`).
    - Title: e.g., **Spa & Wellness** (*"Bespoke rejuvenation, hydrotherapy suites, and certified holistic therapists."*).
    - Pricing footnote: e.g., *"From ₦25,000 / treatment • Complimentary for VIP Members"*.
    - Bottom Actions: `[ View Facility Details ]` + `[ Reserve Slot -> ]`.
- **ABcube Digital Wallet Feature Spotlight**:
  - Dark Forest (`#0E241E`) full-width immersive banner.
  - Left: Isometric 3D card graphic illustrating the ABcube Digital Card with live balance (₦250,000.00), contactless symbol, and instant Paystack / NIP rails.
  - Right: Three value bullets:
    1. *Instant Funding*: Top up via Card, USSD, or Bank Transfer.
    2. *Frictionless In-Club Spend*: Tap to pay across tennis courts, spa treatments, dining, and bar tabs.
    3. *Instant Bank Withdrawals*: Zero lock-in. Withdraw unspent funds back to any verified Nigerian bank account in under 60 seconds.
- **Membership Teaser & Annual Billing Switcher**:
  - Interactive switcher: `[ Annual Billing (Save 15%) ]` / `[ Quarterly Billing ]`.
  - Side-by-side cards for **Essential** (₦450k/yr), **Premium** (₦750k/yr), and **VIP** (₦1.2M/yr). VIP card is elevated with a Muted Gold metallic border and "Most Selected" badge.
- **Luxury Footer**:
  - Deep Forest Green with 4 columns: Brand & Philosophy, Facilities Directory, Member Services, Contact & Concierge (Ikoyi/VI address, +234 phone, WhatsApp, NDPR Privacy badge).

---

## 3. Screen 2: Facility Experience Detail (`/experiences/tennis`)

### Visual Composition:
- **Contextual Sticky Navigation**: Docks cleanly beneath the global header:
  `Overview` | `Court Specifications` | `Coaching & Clinics` | `Rate Card` | `Gallery` | `[ Reserve a Court ]`
- **Hero Carousel**:
  - 3-slide panoramic viewer of Centre Court 1 (French Red Clay), Court 2 (Decoturf Hard Court), and the Players' Pavilion with cold plunge baths.
- **Two-Column Interactive Layout**:
  - **Left Side (60%) — Content & Specs**:
    - Architectural overview, French clay maintenance standards, 500-lux tournament floodlight certification, ball-boy assistance, and racket restringing service.
    - Rate Card Table:
      - Non-Member Standard Rate: ₦15,000 / hr
      - Non-Member Peak Floodlit Rate (17:00–22:00): ₦20,000 / hr
      - Essential Member: 10% Discount (₦13,500 / ₦18,000)
      - Premium Member: 25% Discount (₦11,250 / ₦15,000)
      - VIP Member: 4 Free Monthly Hours (Then 30% Discount)
  - **Right Side (40%) — Sticky Real-Time Booking Engine**:
    - Surface Card in Warm White (`#FFFFFF`) with 24px border radius and 1px gold hairline border.
    - **Step 1: Choose Court**:
      - Radio toggle cards: `[ (o) Centre Court 1 (Clay) ]` vs `[ ( ) Court 2 (Hard Court) ]`.
    - **Step 2: Select Date**:
      - Horizontal date ribbon with day-of-week pills (`Wed 25`, `Thu 26`, `Fri 27`, `Sat 28*`, `Sun 29`).
    - **Step 3: Select Time Slot**:
      - Morning grid: `06:00–07:00`, `07:00–08:00 (Booked)`, `08:00–09:00`, `09:00–10:00`.
      - Evening floodlit grid (with gold star badge): `17:00–18:00`, `18:00–19:00 (Selected)`, `19:00–20:00`, `20:00–21:00`.
    - **Live Price & Entitlement Summary**:
      - Base Peak Rate: ₦20,000
      - Detected User: *Dr. Amina Bello (VIP Member)*
      - Auto-Applied Perk: *-₦20,000 (1 of 4 Complimentary Credits)*
      - Net Due: **₦0.00**
    - **Primary Action**:
      - `[ Lock Slot & Proceed (10 Min Hold) -> ]` (Gold CTA button).

---

## 4. Screen 3: Membership Comparison & Onboarding (`/membership/compare`)

### Visual Composition:
- **Header**: Editorial banner with headline: *"Elevate Your Lifestyle. Select Your Privilege Tier."*
- **Billing Cycle Toggle**:
  - Centered pill switch: `[ (o) Annual (Save 15%) ]` • `[ ( ) Semi-Annual ]` • `[ ( ) Monthly ]`.
- **Comprehensive 10-Row Comparison Matrix**:
  - Sticky table header showing tier badges: **Essential**, **Premium**, **VIP**, **Family**, **Corporate**.
  - Rows with custom checkmark icons (Gold on Forest):
    1. *Gym & High-Performance Floor*: Full Access across all tiers.
    2. *Group Boutique Classes*: Standard vs Unlimited vs Priority VIP booking.
    3. *Spa & Recovery Entitlements*: 10% off vs 2 free/mo vs 4 free/mo vs 4 free/mo.
    4. *Tennis & Football Court Quotas*: 10% off vs 20% off vs 4 free hrs/mo vs 6 free hrs/mo.
    5. *Dining Table Priority*: 24h notice vs Instant VIP Table Concierge.
    6. *Bar & Lounge Access*: Standard vs Private VIP Booths & Tasting Cellar.
    7. *Digital Wallet Cashback*: 2% vs 5% vs 8% on all club spending.
    8. *Guest Day-Passes*: 2/quarter vs 6/quarter vs 12/quarter.
    9. *Family Dependents*: N/A vs 1 Dependent vs Spouse + 3 Children.
    10. *Corporate Invoicing & Whitelist*: Bespoke for Corporate Tier.
- **Action Row**: Bottom sticky row with direct `[ Join Essential ]`, `[ Join Premium ]`, `[ Join VIP ]` buttons linking to frictionless 2-minute registration.

---

## 5. Screen 4: Concurrency-Locked Checkout & Split-Payment Modal

### Visual Composition:
- **Modal Overlay**: Backdrop blur with 40% black tint.
- **Container**: 680px wide card, `#FFFFFF` surface, 28px rounded corners, 1.5px gold border.
- **Top Urgency Banner**:
  - Amber banner (`#FFFBEB` with `#D97706` text and border):
  - `⚠️ Slot Reserved Exclusively for You: 09:34 remaining. Complete payment to confirm.`
- **Order Summary**:
  - Facility: *Football Courts — Pitch 2 (7-a-side Floodlit Astro-Turf)*
  - Date & Time: *Friday, 27 Nov 2026 | 20:00 - 21:30*
  - Total Fee: **₦60,000.00**
- **Payment Method Selection (Split Payment Interactive State)**:
  - Radio Card 1: `Paystack Gateway (Full ₦60,000 via Card / Bank Transfer)`
  - Radio Card 2 (Active / Selected): `ABcube Split Payment (Recommended)`
    - Details:
      - Available Wallet Balance: `₦35,000.00`
      - Debit from Wallet: `- ₦35,000.00` (100% of available funds applied)
      - Remaining Balance: **₦25,000.00** (Charged securely via Paystack)
- **Security & Policy Acceptance**:
  - Checkbox: `[x] I agree to the 6-hour cancellation policy. Unencumbered refunds return to ABcube Wallet.`
- **Action Button**:
  - `[ Pay ₦25,000 via Paystack & Confirm Pitch 2 -> ]`
  - Launches inline 3DS gateway modal. Upon completion, instantly transitions to the Digital Check-In Pass screen.

---

## 6. Screen 5: Customer Portal Dashboard (`/portal/dashboard`)

### Visual Composition:
- **Top Command Bar**:
  - Left: Welcome heading in Cormorant Garamond: *"Good afternoon, Dr. Bello"*
  - Center: Status Badge: `VIP MEMBER` in gold foil pill with validity date `Nov 2027`.
  - Right: Quick Action Buttons: `[ + Fund Wallet ]`, `[ - Withdraw ]`, `[ Make Reservation ]`, Avatar dropdown.
- **Three-Card Metric Row**:
  - **Card 1: ABcube Digital Wallet**:
    - Deep Forest Green background (`#173C32`) with gold watermark.
    - Large tabular balance: `₦ 180,000.00`
    - Subtext: `Available: ₦180,000.00 • Reserved / Pending: ₦0.00`
    - Quick actions: `[ Add Funds ]` (Gold text) • `[ Withdraw to Bank ]` (Ivory outline).
  - **Card 2: VIP Entitlement Quotas**:
    - Warm White card with progress bars:
      - Spa Recovery Sessions: `2 of 4 remaining this month` (50% progress bar in emerald).
      - Tennis & Football Hours: `3 of 4 remaining this month` (75% progress bar in emerald).
      - Guest Day Passes: `8 passes remaining`.
  - **Card 3: Next Reservation Countdown**:
    - Highlight card: *Tomorrow at 18:00 (Tennis Centre Court 1 Clay)*.
    - Live countdown badge: `In 26 Hours • Floodlit Match`.
- **Active Digital Passes Carousel**:
  - High-res boarding ticket card featuring:
    - QR Code pass for gate entry and court lights.
    - Add to Apple Wallet and Google Wallet buttons.
    - Self-service buttons: `[ Reschedule Slot ]` • `[ Cancel Booking ]`.
- **Recent Transaction Ledger Table**:
  - Columns: *Date*, *Reference ID*, *Category Badge*, *Description*, *Payment Rail*, *Amount*, *Status*.
  - Rows with green `+₦100,000.00` for deposits and charcoal `-₦45,000.00` for payments.
  - Action: `[ Download PDF Statement ]`.

---

## 7. Screen 6: Digital Wallet Hub (`/portal/wallet`)

### Visual Composition:
- **Balance Header**: Full breakdown of *Total Net Worth in Club*, *Available Balance*, *Pending Clearances*, and *Lifetime Spend*.
- **Add Money Modal**:
  - Presets: `[ ₦10,000 ]`, `[ ₦25,000 ]`, `[ ₦50,000 ]`, `[ ₦100,000 ]`, `[ ₦250,000 ]`.
  - Custom input field with live formatting.
  - Gateway selector: Paystack (Cards, NIP Bank Transfer, USSD, Apple Pay).
- **Withdraw Money Modal**:
  - Verified Destination Accounts list with NIBSS verification checkmarks:
    - `(o) Guaranty Trust Bank — 012****109 (Dr. Amina Bello) [Verified]`
    - `( ) Zenith Bank — 200****881 (Dr. Amina Bello) [Verified]`
    - `[ + Add New Commercial Bank Account ]`
  - Amount input with fee breakdown:
    - Amount: ₦150,000.00
    - NIP Rail Transfer Fee: ₦100.00
    - Net Credit to Bank: ₦149,900.00
    - Payout SLA: Instant (< 2 minutes) for sums under ₦250k.
  - 2FA / Password security challenge input before submission.

---

## 8. Screen 7: Administrative Console — Master Dispatch Grid (`/admin/reservations`)

### Visual Composition:
- **Command Nav**: Master dispatch filter bar by facility (*All*, *Tennis*, *Football*, *Spa*, *Dining*, *Lounge*), date picker, and quick search by Guest Name, Booking Ref, or Member ID.
- **Master Visual Timeline Grid**:
  - Horizontal time-axis from 06:00 to 23:00.
  - Vertical resource rows:
    - Tennis Court 1 (Clay), Tennis Court 2 (Hard)
    - Football Pitch 1 (5-a-side), Football Pitch 2 (7-a-side)
    - Spa Suites 1–6 (Therapist names assigned)
    - Dining Tables 1–15 & Private Chef Room
    - VIP Lounge Booths 1–4
  - Interactive booking blocks colored by status:
    - Emerald Green: `Checked-In / In Progress`
    - Deep Forest: `Confirmed / Awaiting Arrival`
    - Amber: `Temporary Slot Lock (Cart Hold)`
    - Light Grey: `Maintenance / Clean-up Buffer`
- **Front-Desk QR Scanner Terminal**:
  - Dedicated pop-over camera view scanning incoming guest smartphone passes with instant auditory chime and green checkmark display in under 2 seconds.

---

## 9. High-Fidelity UI Stage Sign-Off

Upon stakeholder approval of Stage 10 (High-Fidelity UI Design), the project advances directly to **Stage 11: Interactive Prototype** (building the fully functional, interactive web prototype implementing all 4 planes, real-time booking locks, wallet ledgers, split payments, and member dashboards).

# ABcube — Stage 7: Low-Fidelity Wireframes & Structural Schematics

**Product Name:** ABcube  
**Document Stage:** Stage 7 — Low-Fidelity Wireframes, Layout Hierarchies & Screen Schematics  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Reference Document:** ABcube PRD (Sections 7, 8, 9, 10, 11, 14, 15, 21)  

---

## 1. Wireframe 1: Public Homepage (`/`)

### 1.1 Desktop Layout Schematic (1440px)
```
+----------------------------------------------------------------------------------------------------+
| [LOGO: ABCUBE]    About    Experiences [v]    Membership    Reservations    Events    Contact   [Sign In] [Become a Member] |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|   HERO SECTION (Cinematic Video/High-Res Photography Background)                                    |
|   "One Destination. Multiple Experiences. A Better Way to Enjoy Life."                             |
|   Discover Nigeria's premier wellness, athletic, culinary, and social club in the heart of Lagos.  |
|                                                                                                    |
|   [ Explore Experiences ]             [ Become a Member ]                                          |
|                                                                                                    |
|   [Quick Facility Ticker: Spa & Wellness | Gym & Fitness | Dining | Tennis | Football | Lounge]    |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|   THE ABCUBE PHILOSOPHY (Curated Lifestyle Narrative)                                              |
|   "Six distinct worlds. One unified membership. Zero compromise."                                 |
|   [Image: Club Architecture]   [Brand Story Excerpt: Comfort, Wellness, Exclusivity & Community]   |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|   EXPLORE OUR EXPERIENCES (6 Pillar Showcase Grid)                                                 |
|   +--------------------+  +--------------------+  +--------------------+                           |
|   | [IMG: Spa]         |  | [IMG: Gym]         |  | [IMG: Dining]      |                           |
|   | SPA & WELLNESS     |  | GYM & FITNESS      |  | RESTAURANT & DINING|                           |
|   | Facials, Massages  |  | Elite Cardio, Bio  |  | Fine Dining, Wine  |                           |
|   | [Explore] [Book]   |  | [Explore] [Book]   |  | [Explore] [Reserve]|                           |
|   +--------------------+  +--------------------+  +--------------------+                           |
|   +--------------------+  +--------------------+  +--------------------+                           |
|   | [IMG: Tennis]      |  | [IMG: Football]    |  | [IMG: Lounge]      |                           |
|   | TENNIS COURTS      |  | FOOTBALL COURTS    |  | BAR & LOUNGE       |                           |
|   | Clay & Hard Courts |  | 5/7 Astro-Turf     |  | Mixology & Acoustics|                          |
|   | [Explore] [Book]   |  | [Explore] [Book]   |  | [Explore] [Reserve]|                           |
|   +--------------------+  +--------------------+  +--------------------+                           |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|   THE ABCUBE DIGITAL WALLET HIGHLIGHT                                                              |
|   "Frictionless Hospitality. Fund once, spend across all six facilities, withdraw anytime."        |
|   [Illustration: Digital Card + Balance ₦250,000 + Instant NIP Bank Transfer + Split Checkout]     |
|   [ How the Wallet Works ]                                                                         |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|   MEMBERSHIP PACKAGES TEASER (Tier Comparison Preview)                                             |
|   [Billing: Annual (Save 15%) | Quarterly]                                                         |
|   +------------------+  +------------------+  +------------------+  +------------------+           |
|   | ESSENTIAL        |  | PREMIUM          |  | VIP (Most Popular)|  | FAMILY / CORP    |           |
|   | ₦450,000/yr      |  | ₦750,000/yr      |  | ₦1,200,000/yr    |  | Custom Quote     |           |
|   | - Gym access     |  | - Gym + 2 Spa    |  | - All Inclusive  |  | - Multi-card     |           |
|   | - Standard rates |  | - 20% Court Disc |  | - Free Court Hrs |  | - Dependents     |           |
|   | [Join Essential] |  | [Join Premium]   |  | [Join VIP]       |  | [Inquire]        |           |
|   +------------------+  +------------------+  +------------------+  +------------------+           |
|   [ View Full Plan Comparison Table -> ]                                                           |
|                                                                                                    |
+----------------------------------------------------------------------------------------------------+
|   FOOTER: Navigation Links | Contact Details | Operating Hours | Social Media | Legal & NDPR Info   |
+----------------------------------------------------------------------------------------------------+
```

---

## 2. Wireframe 2: Facility Experience Detail (`/experiences/tennis`)

```
+----------------------------------------------------------------------------------------------------+
| [GLOBAL NAV: ABCUBE]                                                        [₦180,000 (Wallet)] [Amina v] |
+----------------------------------------------------------------------------------------------------+
| Breadcrumbs: Home > Experiences > Tennis Courts                                                    |
|                                                                                                    |
| STICKY SUB-NAV: Overview | Specifications & Courts | Rate Card | Gallery | [ Reserve Court Now ]   |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
| HERO CAROUSEL: Centre Court Red Clay (Day/Floodlit) | Court 2 Hard Court | Player Lounge           |
|                                                                                                    |
| [LEFT COLUMN: 65% - Facility Details]           | [RIGHT COLUMN: 35% - Sticky Booking Widget]     |
|                                                 |                                                  |
| ABOUT TENNIS AT ABCUBE                          | RESERVE A COURT                                  |
| Professional-grade courts engineered for singles| Select Court:                                    |
| and doubles play, complete with high-lux LED    | [ (o) Court 1 (Clay)   ( ) Court 2 (Hard Court) ]|
| floodlights for evening matches.                |                                                  |
|                                                 | Select Date:                                     |
| SPECIFICATIONS                                  | [< Nov 2026 >] [24] [25] [26*] [27] [28]         |
| - 2 Red Clay Courts (French Roland Garros spec) |                                                  |
| - 2 Hard Acrylic Decoturf Courts                | Available Time Slots:                            |
| - 500 Lux Night Match Floodlights               | Morning:                                         |
| - Certified ITF Coaches & Racket Restringing    | [ 06:00 - 07:00 ]  [ 07:00 - 08:00 (Booked) ]    |
| - Changing Suites & Cold Plunge Recovery Pools  | [ 08:00 - 09:00 ]  [ 09:00 - 10:00 ]             |
|                                                 | Evening (Floodlit Peak):                         |
| RATE CARD & ENTITLEMENTS                        | [ 17:00 - 18:00 ]  [ 18:00 - 19:00 (Selected) ]  |
| Non-Member Rate: ₦15,000 / hr (Off-Peak)        | [ 19:00 - 20:00 ]  [ 20:00 - 21:00 ]             |
| Non-Member Peak: ₦20,000 / hr (Floodlit)        |                                                  |
| Essential Member: 10% Discount                  | Pricing Summary:                                 |
| Premium Member: 25% Discount                    | Base Rate (Peak): ₦20,000                        |
| VIP Member: 4 Free Monthly Hours (Then 30% Off) | VIP Entitlement: -₦20,000 (1 Free Credit)        |
|                                                 | Subtotal Due: ₦0                                 |
|                                                 | [ Lock Slot & Proceed (10 Min Hold) -> ]         |
+----------------------------------------------------------------------------------------------------+
```

---

## 3. Wireframe 3: Membership Comparison Matrix (`/membership/compare`)

```
+----------------------------------------------------------------------------------------------------+
| [GLOBAL NAV: ABCUBE]                                                                               |
+----------------------------------------------------------------------------------------------------+
| HERO: Choose Your ABcube Membership Tier                                                            |
| "Experience our world without friction. Transparent benefits, zero hidden levies."                 |
| [Billing Toggle: (o) Annual (Save 15%)   ( ) Semi-Annual   ( ) Monthly]                             |
+----------------------------------------------------------------------------------------------------+
| FEATURES & PRIVILEGES     | ESSENTIAL    | PREMIUM      | VIP (Popular) | FAMILY       | CORPORATE |
|---------------------------+--------------+--------------+---------------+--------------+-----------|
| Annual Subscription Fee   | ₦450,000     | ₦750,000     | ₦1,200,000    | ₦2,200,000   | Bespoke   |
| Gym & Fitness Floor       | Full Access  | Full Access  | Full Access   | 4 Passports  | 10+ Staff |
| Group Fitness Classes     | Standard     | Unlimited    | VIP Priority  | Unlimited    | Custom    |
| Spa & Wellness Credit     | 10% Discount | 2 Free/month | 4 Free/month  | 4 Free/month | 15% Disc  |
| Tennis & Football Courts  | 10% Discount | 20% Discount | 4 Free Hrs/mo | 6 Free Hrs/mo| Preferred |
| Table Reservation Priority| Standard     | 24h Advance  | Instant VIP   | Reserved VIP | Concierge |
| Lounge & Cellar Access    | Standard     | Standard     | Private Booths| Full Access  | Event Tab |
| Digital Wallet Cashback   | 2% on spend  | 5% on spend  | 8% on spend   | 5% on spend  | Monthly Inv|
| Guest Passes per Quarter  | 2 Passes     | 6 Passes     | 12 Passes     | 16 Passes    | Bespoke   |
| Dedicated Concierge Line  | Email/Chat   | Priority Chat| 24/7 Butler   | Dedicated Mgr| Exec Desk |
|---------------------------+--------------+--------------+---------------+--------------+-----------|
| ACTION                    | [Select Plan]| [Select Plan]| [Select VIP]  | [Select Plan]| [Inquire] |
+----------------------------------------------------------------------------------------------------+
```

---

## 4. Wireframe 4: Multi-Facility Reservation & Checkout Modal

```
+----------------------------------------------------------------------------------------------------+
| MODAL: COMPLETE YOUR RESERVATION                                                               [X] |
|                                                                                                    |
| [BANNER: ⚠️ Slot Held for You: 09:42 remaining | Resource: Tennis Court 1 (Clay)]                  |
|                                                                                                    |
| STEP 1 OF 3: BOOKING SUMMARY                                                                       |
| Facility: Tennis Courts (Centre Clay)                                                             |
| Date & Time: Saturday, 28 Nov 2026 | 18:00 - 19:00 (Peak Floodlit)                                 |
| Players: 2 Players | Ball-Boy Assistance: Included | Racket Rental: None                          |
|                                                                                                    |
| STEP 2 OF 3: BENEFIT CALCULATION                                                                   |
| Guest / Member: Dr. Amina Bello (VIP Member #ABC-VIP-0042)                                        |
| Standard Non-Member Peak Rate:                    ₦20,000                                          |
| VIP Complimentary Session Allowance:             -₦20,000 (1 of 4 credits applied)                |
| Net Amount Due:                                        ₦0                                          |
|                                                                                                    |
| STEP 3 OF 3: CONFIRMATION                                                                          |
| [ ] I agree to the 6-hour cancellation policy.                                                     |
|                                                                                                    |
| [ Confirm Free Reservation & Issue Digital Pass ]                                                  |
+----------------------------------------------------------------------------------------------------+
| ALTERNATE SCENARIO: NON-MEMBER / EXCEEDED QUOTA (SPLIT PAYMENT AVAILABLE)                          |
| Net Amount Due:                                   ₦20,000                                          |
| Your ABcube Wallet Balance:                       ₦12,000                                          |
|                                                                                                    |
| Select Payment Method:                                                                             |
| ( ) Full Card Payment via Paystack (₦20,000)                                                       |
| (o) Split Payment: Use ₦12,000 from Wallet + Pay ₦8,000 via Paystack Card                         |
|                                                                                                    |
| [ Pay ₦8,000 with Card & Lock Slot (09:15) -> ]                                                    |
+----------------------------------------------------------------------------------------------------+
```

---

## 5. Wireframe 5: Customer Portal Dashboard (`/portal/dashboard`)

```
+----------------------------------------------------------------------------------------------------+
| [LOGO: ABCUBE]   Explore Facilities   My Bookings [1]   My Wallet   [Bell (2)]   [Dr. Amina Bello v] |
+----------------------------------------------------------------------------------------------------+
| WELCOME BACK, DR. AMINA BELLO                                                                      |
| Tier: VIP MEMBER (Valid through 15 Nov 2027) | Digital Pass #ABC-VIP-0042 [Show QR Pass]           |
|                                                                                                    |
| +-----------------------------------+ +----------------------------------+ +----------------------+ |
| | ABCUBE DIGITAL WALLET             | | REMAINING MEMBER ENTITLEMENTS    | | QUICK ACTIONS        | |
| | Available Balance:   ₦180,000.00  | | - Spa Sessions: 2 of 4 remaining | | [ + Fund Wallet ]    | |
| | Pending Funds:              ₦0.00 | | - Tennis Hours: 3 of 4 remaining | | [ - Withdraw Funds ] | |
| | Total Spent:         ₦420,000.00  | | - Guest Passes: 8 remaining      | | [ Make Reservation ] | |
| | [Add Money]    [Withdraw to Bank] | | [ View Benefit Breakdown ]       | | [ View Digital ID ]  | |
| +-----------------------------------+ +----------------------------------+ +----------------------+ |
|                                                                                                    |
| UPCOMING RESERVATIONS & DIGITAL PASSES                                                             |
| +------------------------------------------------------------------------------------------------+ |
| | SATURDAY, 28 NOV 2026 | 18:00 - 19:00                                       [ STATUS: CONFIRMED ]| |
| | Facility: Tennis Courts (Court 1 Clay - Floodlit)                                [ QR PASS CODE ]| |
| | Ref: #ABC-2026-TNN-8941 | Guests: 2 Players | Paid: ₦0 (VIP Complimentary Credit)               | |
| | [ View Pass & Add to Apple Wallet ]    [ Reschedule Slot ]    [ Cancel Booking ]               | |
| +------------------------------------------------------------------------------------------------+ |
|                                                                                                    |
| RECENT TRANSACTION LEDGER                                                                          |
| Filter: [ All Transactions v ]   [ Date Range v ]                           [ Download PDF Ledger ]|
| Date        | Reference      | Category         | Description            | Amount       | Status  |
| 24 Nov 2026 | WLT-FND-8901   | Wallet Funding   | Paystack Deposit (Card)| +₦100,000.00 | SUCCESS |
| 21 Nov 2026 | ABC-RES-4412   | Restaurant       | Chef Tasting Table (x2)| -₦45,000.00  | SUCCESS |
| 18 Nov 2026 | WLT-WTH-0092   | Bank Withdrawal  | GTBank NIP Payout      | -₦50,000.00  | SUCCESS |
| 15 Nov 2026 | ABC-MEM-0042   | Membership       | VIP Annual Renewal     | -₦1,200,000  | SUCCESS |
| [ View All 24 Transactions -> ]                                                                    |
+----------------------------------------------------------------------------------------------------+
```

---

## 6. Wireframe 6: Wallet Funding & Bank Withdrawal Modals

### 6.1 Modal A: Add Money to Wallet
```
+-------------------------------------------------------------+
| ADD MONEY TO ABCUBE WALLET                              [X] |
| Current Available Balance: ₦180,000.00                      |
|                                                             |
| Quick Amount Selection:                                     |
| [ ₦10,000 ]  [ ₦25,000 ]  [ ₦50,000 ]  [ ₦100,000 ]  [ ₦250,000 ]|
|                                                             |
| Or Enter Custom Amount (₦):                                 |
| [ ₦ 150,000.00                                            ] |
| Min: ₦5,000 | Max Daily: ₦2,000,000                         |
|                                                             |
| Select Payment Channel:                                     |
| (o) Paystack (Debit Card, NGN Bank Transfer, USSD)          |
| ( ) Flutterwave Alternate Gateway                           |
|                                                             |
| Total Deposit: ₦150,000.00 | Processing Fee: ₦0.00          |
|                                                             |
| [ Proceed to Secure Payment -> ]                            |
+-------------------------------------------------------------+
```

### 6.2 Modal B: Withdraw Funds to Bank Account
```
+-------------------------------------------------------------+
| WITHDRAW AVAILABLE FUNDS                                [X] |
| Available to Withdraw: ₦180,000.00                          |
|                                                             |
| Select Verified Destination Bank:                           |
| (o) GTBank — 012****109 (Amina Bello) [Verified NIBSS]      |
| ( ) Zenith Bank — 200****881 (Amina Bello) [Verified NIBSS] |
| [ + Link New Commercial Bank Account ]                      |
|                                                             |
| Withdrawal Amount (₦):                                      |
| [ ₦ 150,000.00                                            ] |
| Min: ₦2,000 | Max Available: ₦180,000                       |
|                                                             |
| Breakdown:                                                  |
| Requested Amount:               ₦150,000.00                 |
| Transfer Fee (NIP Rail):        ₦100.00                     |
| Net Payout to Bank:             ₦149,900.00                 |
| Estimated Payout SLA:           Instant (< 2 mins)          |
|                                                             |
| Security Verification:                                      |
| Enter Account Password / 2FA:   [ * * * * * * ]             |
|                                                             |
| [ Confirm & Transfer Funds -> ]                             |
+-------------------------------------------------------------+
```

---

## 7. Wireframe 7: Administrative Console — Master Dispatch Grid (`/admin/reservations`)

```
+----------------------------------------------------------------------------------------------------+
| [ABCUBE ADMIN]   Reservations   Facilities   Memberships   Finance & Wallet   Staff   [Admin Segun]|
+----------------------------------------------------------------------------------------------------+
| MASTER FACILITY DISPATCH CALENDAR                                                                  |
| Facility Filter: [ All Facilities v ]   Date: [ < Saturday, 28 Nov 2026 > ]   [ + Manual Booking ] |
| Views: [ (o) Timeline Grid   ( ) List Table ]                                  [ Scan QR Pass ]    |
|----------------------------------------------------------------------------------------------------|
| RESOURCE            | 07:00       | 08:00       | 09:00       | 17:00       | 18:00       | 19:00  |
|---------------------+-------------+-------------+-------------+-------------+-------------+--------|
| Tennis Court 1(Clay)| [A. Bello]  | [Free]      | [M. Cole]   | [Free]      | [A. Bello]  | [Free] |
|                     | #8940 (In)  |             | #8942       |             | #8941(Hold) |        |
| Tennis Court 2(Hard)| [Free]      | [K. Adams]  | [K. Adams]  | [Tournament]| [Tournament]| [Free] |
| Football Pitch 1    | [Free]      | [Free]      | [Youth Lg]  | [Free]      | [Bank Squad]| [Free] |
| Football Pitch 2    | [Free]      | [Free]      | [Free]      | [Free]      | [E. Okafor] | [Free] |
| Spa Suite 1 (Massage| [Free]      | [A. Bello]  | [T. Adeleke]| [Free]      | [Free]      | [Free] |
| Spa Suite 2 (Facial)| [Free]      | [Free]      | [O. Balogun]| [Free]      | [Free]      | [Free] |
| Dining Table 1-4    | [Breakfast] | [Breakfast] | [Free]      | [Dinner Rsv]| [Dinner Rsv]| [VIP]  |
| Dining Table 5-8    | [Free]      | [Free]      | [Free]      | [Free]      | [Private]   | [Priv] |
| VIP Lounge Booth 1  | [Closed]    | [Closed]    | [Closed]    | [Available] | [T. Adeleke]| [Tunde]|
|---------------------+-------------+-------------+-------------+-------------+-------------+--------|
| QUICK STATS TODAY: Total Bookings: 142 | Check-Ins: 89 | Occupancy: 84% | Wallet Revenue: ₦3.4M     |
+----------------------------------------------------------------------------------------------------+
```

---

## 8. Low-Fidelity Wireframes Stage Sign-Off

Upon stakeholder approval of Stage 7 (Low-Fidelity Wireframes), the project advances directly to **Stage 8: Design Direction & Moodboard** (defining the luxury visual aesthetic, typography pairings, color harmonies, and brand elevation).

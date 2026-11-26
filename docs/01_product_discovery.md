# ABcube — Stage 1: Product Discovery Document

**Product Name:** ABcube  
**Document Stage:** Stage 1 — Product Discovery & Strategic Alignment  
**Document Version:** 1.0  
**Target Market:** Nigeria (Urban Metropolitan Hub: Lagos / Abuja corridor)  
**Primary Platform:** Responsive Web Platform (Mobile, Tablet, Desktop)  
**Status:** Awaiting Stakeholder Sign-Off  

---

## 1. Executive Summary & Club Overview

ABcube represents an ambitious, high-end lifestyle, wellness, sports, dining, and recreational destination combining six distinct physical experiences under one premier brand:

1. **Spa & Wellness**: Holistic wellness, massage therapies, bespoke facials, hydrotherapy, and rejuvenation suites.
2. **Gym & Fitness**: State-of-the-art strength and cardio training, boutique group fitness classes, and certified personal training.
3. **Restaurant & Dining**: Curated culinary experience, fine dining, private chef tables, and à la carte reservation dining.
4. **Tennis Courts**: Professional-grade courts (singles/doubles), floodlit night play, ball-boy/racket rental, and coaching slots.
5. **Football Courts**: Floodlit 5-a-side and 7-a-side astro-turf pitches, recreational leagues, and squad reservations.
6. **Bar & Lounge**: Exclusive cocktail lounge, premium spirits and wine cellar, VIP booths, and live evening acoustic/social sets.

The digital platform acts as the **central nervous system** for ABcube. It integrates public discovery, transparent membership tiering, real-time multi-facility reservations, and an integrated proprietary financial ecosystem: the **ABcube Digital Wallet**.

---

## 2. Problem Space & Market Opportunity

### 2.1 The Current Lifestyle & Recreational Friction (Nigerian Market Reality)
In metropolitan Nigeria (particularly Lagos and Abuja), affluent consumers, expats, and lifestyle enthusiasts face fragmented, high-friction experiences when engaging with clubs and recreational hubs:
- **Disjointed Channels**: Customers currently must call or WhatsApp different department heads (gym desk, restaurant maître d', tennis coach, spa reception) across disparate numbers.
- **Manual Payment Verification Friction**: High reliance on manual bank transfers, sending WhatsApp screenshots of debit alerts, and waiting for manual confirmation before a court or table is locked in.
- **Opaque Membership Perks**: Members often have no real-time ledger showing remaining complimentary sessions, guest pass allowances, or active discount rates.
- **Double-Booking & Slot Contention**: Lack of real-time scheduling leads to court schedule conflicts and friction at physical arrival.
- **Cashless & Tipping Difficulties**: On-premise spending requires multiple card POS swipes with erratic network downtime.

### 2.2 The ABcube Digital Solution
ABcube replaces this operational friction with a seamless, unified web platform:
- **Single Digital Identity**: One account bridges non-member discovery, active membership privileges, court bookings, dining reservations, and personal finances.
- **Unified Reservation Engine**: Live slot availability across all six facilities, respecting slot capacity, duration, and conflict avoidance.
- **Integrated ABcube Digital Wallet**: Instant NGN wallet funding via premier payment gateways (Paystack / Flutterwave), 1-click frictionless in-club payments, split-tender checkout, and verified bank account withdrawals.
- **Clear Membership Tiering**: Dynamic calculation of member discounts and complimentary quotas at checkout, preventing revenue leakage and manual concierge math.

---

## 3. Product Ecosystem Architecture

```mermaid
flowchart TD
    subgraph Users["Users & Stakeholders"]
        Guest["Non-Member Visitor"]
        Member["Club Member"]
        Staff["Operations & Concierge"]
        Admin["Club Executive / Admin"]
    end

    subgraph Platform["ABcube Digital Platform"]
        PublicWeb["Public Discovery Portal\n(Brand, 6 Facilities, Plans)"]
        AuthSystem["Unified Identity & RBAC"]
        BookingEngine["Multi-Facility Reservation Engine\n(Spa, Gym, Dining, Tennis, Football, Lounge)"]
        MemberEngine["Membership Tier & Benefits Engine"]
        WalletEngine["ABcube Digital Wallet & Ledger\n(Fund, Spend, Split, Withdraw, Refund)"]
        AdminPortal["Central Operations & Finance Portal"]
    end

    subgraph Integrations["External Services"]
        PGW["Payment Gateway (Paystack/Flutterwave)"]
        BankAPI["NIP / Bank Transfer Payout Rails"]
        NotifyGateway["Email / SMS Notification Gateway"]
    end

    Users --> PublicWeb
    Users --> AuthSystem
    AuthSystem --> BookingEngine
    AuthSystem --> MemberEngine
    AuthSystem --> WalletEngine
    Admin --> AdminPortal
    Staff --> AdminPortal
    WalletEngine <--> PGW
    WalletEngine <--> BankAPI
    Platform --> NotifyGateway
```

---

## 4. Competitive Landscape & Positioning

| Parameter | Traditional Legacy Clubs (e.g. Ikoyi Club) | Boutique Standalone Facilities (Gyms, Spas) | ABcube Platform |
|---|---|---|---|
| **Digital Booking** | Paper-based / WhatsApp concierge | Siloed apps (e.g., individual gym apps) | **Unified multi-facility booking portal** |
| **Financial Engine** | Annual invoice / Cash / Physical POS | Card on file / POS at front desk | **Closed-loop NGN Digital Wallet + Instant Bank Withdrawal** |
| **Access Model** | Strict legacy membership only | Public walk-in | **Dual Model: Premium Members + Non-Member Guests** |
| **Cross-facility Perks** | Manual voucher stamps | None | **Automated benefit redemption & dynamic pricing** |
| **Digital Experience** | Static or dated web presence | Functional, generic template | **Contemporary luxury, bespoke visual hierarchy** |

---

## 5. Stakeholder Mapping & Value Proposition

| Stakeholder | Key Motivations | Primary Value Delivered |
|---|---|---|
| **Prospective Member** | Evaluating lifestyle investment, facility quality, prestige. | Transparent benefit comparison, virtual facility tour, instant onboarding. |
| **Active Member** | Unlocking priority slots, using guest allowances, quick dining & court booking. | 1-click booking, wallet payment, live entitlement balances, zero concierge friction. |
| **Non-Member Guest** | Booking weekend football turf or couples spa without committing to full membership. | Transparent non-member rates, frictionless guest booking flow, instant receipts. |
| **Facility Managers** | Maximizing slot occupancy, avoiding double bookings, managing therapist schedules. | Real-time capacity calendar, automated conflict prevention, attendance tracking. |
| **Finance Team** | Reconciling gateway payments, managing wallet float, monitoring withdrawals. | Tamper-proof transaction ledger, withdrawal authorization workflows, automated reconciliation. |

---

## 6. Business Assumptions & Regulatory Considerations

1. **Currency & Localization**: Default currency is Nigerian Naira (NGN / ₦). Phone number formatting defaults to Nigerian standard (`+234`).
2. **Fintech & Wallet Compliance**: The wallet operates as a closed-loop customer stored-value ledger for club services. Bank withdrawals and deposits are securely brokered via CBN-licensed payment solution service providers (e.g., Paystack/Flutterwave payout and collection APIs), adhering to KYC/AML standards.
3. **No Automatic Balance Expiry**: Stored wallet balances belong to the user indefinitely until consumed or withdrawn.
4. **Multi-Experience Single Location**: Phase 1 serves the flagship physical location with 6 distinct operational wings before future expansion.

---

## 7. Open Business Decisions (Discovery Matrix)

| ID | Item | Proposed Assumption | Status |
|---|---|---|---|
| **BD-01** | Gateway Provider | Paystack as primary, Flutterwave as secondary fallback | Pending Confirmation |
| **BD-02** | Initial Wallet Limits | Min funding: ₦5,000; Max funding: ₦2,000,000 / day | Under Review |
| **BD-03** | Withdrawal Processing | Instant automated API transfer for verified accounts < ₦200,000; manual finance review for > ₦200,000 | Under Review |
| **BD-04** | Operating Hours | Sports (06:00–22:00), Spa (08:00–20:00), Dining & Lounge (11:00–02:00) | Configurable |
| **BD-05** | Cancellation Windows | Free cancellation up to 4 hours prior; 50% wallet credit if within 2–4 hours | Configurable |

---

## 8. Discovery Phase Sign-Off & Next Steps

With Stage 1 (Product Discovery) mapped out, the project roadmap progresses sequentially to:
- **Stage 2: Requirements Analysis** (Traceability matrix, edge cases, state machine definitions for reservations and wallet).
- **Stage 3: Information Architecture** (Comprehensive sitemap, taxonomy, and permission matrix).
- **Stage 4: User Personas & Empathy Maps**.
- **Stage 5: User Journeys**.
- **Stage 6: Detailed User Flows**.
- **Stage 7: Low-Fidelity Wireframes**.
- **Stage 8: Design Direction & Moodboard**.
- **Stage 9: Design System & Tokens**.
- **Stage 10: High-Fidelity UI Screens**.
- **Stage 11: Interactive Prototype**.
- **Stage 12: Responsive Breakpoints**.
- **Stage 13: UX & UI QA**.

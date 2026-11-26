# ABcube — Stage 3: Information Architecture (IA) & Structural Taxonomy

**Product Name:** ABcube  
**Document Stage:** Stage 3 — Information Architecture & Wayfinding Systems  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Reference Document:** ABcube PRD (Sections 7, 8, 9, 14, 15, 17, 18)  

---

## 1. High-Level System Architecture & Navigation Topology

The ABcube digital ecosystem is organized into four interconnected functional planes:
1. **Public Discovery Website** (Unauthenticated visitors & prospective members)
2. **Authentication & Onboarding Hub** (Secure identity verification & onboarding)
3. **Customer Portal** (Unified hub for active members & registered non-member guests)
4. **Administrative Console** (Centralized operations, facility scheduling, finance, & audit)

```mermaid
flowchart TD
    Root["ABcube Digital Ecosystem (abcube.club)"]
    
    Root --> Public["1. Public Discovery Platform"]
    Root --> Auth["2. Authentication & Onboarding"]
    Root --> Customer["3. Customer Portal (Member & Guest)"]
    Root --> Admin["4. Admin Operations Portal"]

    subgraph Public["1. Public Discovery Platform"]
        P_Home["Homepage (Hero, Pillars, Plans, Events)"]
        P_About["About ABcube (Story, Mission, Philosophy)"]
        P_Exp["Experiences Hub (All 6 Facilities)"]
        P_Fac["Facility Pages (Spa, Gym, Dining, Tennis, Football, Lounge)"]
        P_Mem["Membership Hub (Plans, Comparison, Calculator)"]
        P_Res["Reservations Gateway (Facility Picker)"]
        P_Events["Events & Club Life"]
        P_Contact["Contact & Concierge"]
    end

    subgraph Auth["2. Authentication & Onboarding"]
        A_Login["Secure Sign In"]
        A_Register["Account Registration"]
        A_Forgot["Password Recovery"]
        A_Verify["Email / Phone OTP Verification"]
    end

    subgraph Customer["3. Customer Portal"]
        C_Dash["Dashboard Overview (Status, Wallet, Bookings)"]
        C_Mem["My Membership (Tiers, Perks, Renewal, Digital Pass)"]
        C_Book["My Reservations (Upcoming, History, Reschedule)"]
        C_Wallet["My Wallet (Balance, Fund, Withdraw, Ledger)"]
        C_Banks["Saved Bank Accounts (Verified NIP)"]
        C_Notif["Notification Center"]
        C_Profile["Profile & Security Settings"]
    end

    subgraph Admin["4. Admin Operations Portal"]
        AD_Dash["Operations Dashboard (KPIs, Float, Occupancy)"]
        AD_Book["Master Reservation Grid (All Facilities)"]
        AD_Fac["Facility & Resource Mgmt (Courts, Tables, Rooms)"]
        AD_Mem["Membership CRM (Subscribers, Tiers, Perks)"]
        AD_Wallet["Wallet & Ledger Audit (Float, High-Value Payouts)"]
        AD_Pay["Gateway Settlement & Reconciliation"]
        AD_Staff["Staff RBAC & Access Grants"]
        AD_Reports["Financial & Utilization Reports"]
    end
```

---

## 2. Detailed Website & Application Sitemap

### 2.1 Public Discovery Plane (`/`)
```
/ (Homepage)
├── /about (Brand Story, Club Philosophy, Physical Location & Virtual Showcase)
├── /experiences (Master Facilities Directory)
│   ├── /experiences/spa (Spa & Wellness: Treatments, Therapists, Packages, Book)
│   ├── /experiences/gym (Gym & Fitness: Equipment, Trainers, Class Timetable, Book)
│   ├── /experiences/dining (Restaurant & Dining: Menus, Chef Table, Reserve Table)
│   ├── /experiences/tennis (Tennis Courts: Clay/Hard Specs, Night Play, Reserve Court)
│   ├── /experiences/football (Football Courts: 5/7-a-side Astro-Turf, Squads, Reserve Pitch)
│   └── /experiences/lounge (Bar & Lounge: Cocktails, Cellar, VIP Booths, Reserve)
├── /membership (Membership Packages Overview)
│   ├── /membership/plans (Essential, Premium, VIP, Family, Corporate)
│   ├── /membership/compare (Interactive Entitlement & Pricing Comparison Table)
│   └── /membership/apply (Direct Package Onboarding Flow)
├── /reservations (Cross-Facility Booking Gateway)
│   └── /reservations/book/:facilitySlug (Step-by-Step Slot Selection & Checkout)
├── /events (Club Experiences, Tournaments, Live Acoustic Nights)
│   └── /events/:eventId (Event Details, Guest/Member RSVP)
├── /contact (Concierge Inquiries, Location Map, Valet, FAQs)
└── /legal (Terms of Service, Privacy Policy / NDPR, Cancellation & Refund Policy)
```

### 2.2 Customer Portal Plane (`/portal/`)
```
/portal/dashboard (Personalized Member/Guest Hub)
├── /portal/membership (Current Plan, Digital ID Card, Member Perks Tracker)
│   ├── /portal/membership/upgrade (Switch Tiers / Add Family Dependents)
│   └── /portal/membership/renew (Instant Wallet/Gateway Subscription Renewal)
├── /portal/reservations (Upcoming Bookings, Past History, Active Check-In Passes)
│   ├── /portal/reservations/:id (Detailed Booking Pass, QR Code, Receipts)
│   ├── /portal/reservations/:id/reschedule (Date/Time Slot Shift Engine)
│   └── /portal/reservations/:id/cancel (Automated Refund to Wallet Engine)
├── /portal/wallet (Wallet Overview, Available vs Pending Balance)
│   ├── /portal/wallet/fund (Gateway Deposit Modal / NGN Card / USSD)
│   ├── /portal/wallet/withdraw (NIP Bank Payout to Verified Bank Account)
│   ├── /portal/wallet/bank-accounts (Add/Verify Commercial Bank Account via NIBSS)
│   └── /portal/wallet/transactions (Filterable Transaction History & PDF Invoices)
├── /portal/notifications (Transactional & Promotional In-App Alerts)
├── /portal/profile (Personal Details, Emergency Contacts, Dietary/Allergy Notes)
└── /portal/security (Password Change, 2FA, Active Sessions)
```

### 2.3 Administrative Operations Plane (`/admin/`)
```
/admin/dashboard (Real-Time Club Operations, Today's Bookings, Revenue, Wallet Float)
├── /admin/reservations (Master Multi-Facility Dispatch Grid)
│   ├── /admin/reservations/calendar (Daily / Weekly Resource Grid View)
│   ├── /admin/reservations/check-in (Staff QR Scanner / Manual Check-In)
│   └── /admin/reservations/:id (Override Slot, Staff Notes, Force Cancellation)
├── /admin/facilities (Resource & Asset Configuration)
│   ├── /admin/facilities/courts (Tennis Court 1-4, Football Pitches 1-2)
│   ├── /admin/facilities/dining (Restaurant Floor Plan, Tables 1-25, Lounge Booths)
│   ├── /admin/facilities/spa (Treatment Suites 1-6, Therapist Shift Rosters)
│   └── /admin/facilities/pricing (Peak/Off-Peak Rates, Floodlight Surcharges)
├── /admin/memberships (Member CRM & Subscriber Management)
│   ├── /admin/memberships/directory (Active Members, Renewal Dates, Spending)
│   ├── /admin/memberships/packages (Create/Edit Tier Benefits & Pricing)
│   └── /admin/memberships/corporate (Corporate Accounts, Domain White-listing)
├── /admin/finance (Wallet Ledger, Payout Queues, Gateway Settlements)
│   ├── /admin/finance/ledger (Immutable Platform Audit Trail)
│   ├── /admin/finance/withdrawals (Pending Review Queue for Payouts > ₦250k)
│   ├── /admin/finance/reconciliation (Paystack / Flutterwave Settlement Matching)
│   └── /admin/finance/refunds (Manual Override Refund Authorizations)
├── /admin/reports (Utilization Analytics, Churn, Peak Hours, Facility Revenue)
├── /admin/staff (Role-Based Permissions, Concierge / Staff Logins)
└── /admin/settings (Club Operating Hours, Blackout Dates, Global Notice Banners)
```

---

## 3. Global Navigation Systems & Wayfinding

### 3.1 Public Header (Desktop & Mobile)
- **Brand Mark**: ABcube Logo (Upper Left, linking to `/`).
- **Primary Links**:
  - `About`
  - `Experiences ▾` (Mega-Menu highlighting 6 facilities with thumbnail previews & 1-click book action)
  - `Membership`
  - `Reservations`
  - `Events`
  - `Contact`
- **Utility Actions (Right)**:
  - Unauthenticated: `Sign In` (Text Link) + `Become a Member` (Primary CTA Button)
  - Authenticated: `Wallet Balance Pill (₦XXX,XXX)` + `My Portal ▾` (User Avatar dropdown: Dashboard, Reservations, Wallet, Logout)

### 3.2 Facility Detail Page Wayfinding (Contextual Sticky Sub-Nav)
When viewing any facility (e.g., `/experiences/tennis`), a secondary contextual bar docks beneath the global header:
`Overview` | `Amenities & Specs` | `Pricing & Plans` | `Gallery` | `[Reserve Court Now]`

### 3.3 Customer Portal Navigation
- **Desktop**: Left Vertical Collapsible Sidebar with badge counters (e.g., `Upcoming Bookings [2]`, `Notifications [1]`).
- **Mobile**: Sticky Top App Bar + Persistent Bottom Navigation Bar:
  1. `Home` (Dashboard)
  2. `Book` (Quick Facility Reservation)
  3. `My Passes` (Active QR codes for gate & check-in)
  4. `Wallet` (Balance & Quick Fund/Withdraw)
  5. `Menu` (Profile, Settings, Support)

### 3.4 Checkout Wayfinding (3-Step Stepper)
`1. Select Slot & Service` ➔ `2. Review & Apply Member Perks` ➔ `3. Payment (Wallet / Split / Gateway)` ➔ `Confirmation Pass`

---

## 4. Content Schemata & Data Models

### 4.1 Facility & Resource Data Schema
```json
{
  "facilityId": "fac_tennis_01",
  "category": "TENNIS_COURTS",
  "name": "Centre Court (Clay)",
  "specifications": {
    "surface": "Red Clay",
    "lighting": "LED Floodlit (500 Lux)",
    "capacity": 4,
    "racketRentalAvailable": true
  },
  "operatingHours": {
    "open": "06:00",
    "close": "22:00",
    "slotDurationMinutes": 60
  },
  "pricing": {
    "standardNonMemberRate": 15000,
    "peakNonMemberRate": 20000,
    "memberDiscountPercent": 30,
    "complimentaryEligibleTiers": ["VIP", "PREMIUM"]
  }
}
```

### 4.2 Reservation Data Schema
```json
{
  "bookingReference": "ABC-2026-TNN-8941",
  "customerId": "usr_991823",
  "facilityCategory": "TENNIS_COURTS",
  "resourceId": "court_01",
  "slot": {
    "date": "2026-11-26",
    "startTime": "18:00",
    "endTime": "19:00",
    "isPeak": true
  },
  "financials": {
    "basePrice": 20000,
    "tierDiscountApplied": 6000,
    "subtotal": 14000,
    "paymentMethod": "SPLIT_PAYMENT",
    "walletDebited": 10000,
    "gatewayPaid": 4000,
    "gatewayTrxRef": "pstk_live_99214488a"
  },
  "status": "CONFIRMED",
  "checkInPass": {
    "qrCodePayload": "ABC:BOOK:8941:VALID",
    "checkedInAt": null
  }
}
```

### 4.3 Digital Wallet Ledger Entry Schema
```json
{
  "transactionRef": "WLT-TRX-2026-00491",
  "walletId": "wlt_usr_991823",
  "type": "RESERVATION_PAYMENT",
  "direction": "DEBIT",
  "amount": 10000,
  "balanceBefore": 25000,
  "balanceAfter": 15000,
  "referenceEntity": "ABC-2026-TNN-8941",
  "status": "SUCCESSFUL",
  "timestamp": "2026-11-24T14:30:00Z"
}
```

---

## 5. Information Architecture Sign-Off

Upon stakeholder approval of this Information Architecture & Structural Taxonomy, the project progresses directly to **Stage 4: User Personas & Empathy Maps** and **Stage 5: User Journeys**.

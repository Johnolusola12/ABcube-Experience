# ABcube — Stage 11: Interactive Prototype Documentation & User Guide

**Product Name:** ABcube  
**Document Stage:** Stage 11 — Interactive Prototype & Live System Simulation  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Application Entry Point:** [`index.html`](file:///c:/Users/Admin/OneDrive/Desktop/anti/index.html)  

---

## 1. Interactive Prototype Architecture

The Stage 11 Interactive Prototype delivers a complete, cohesive, zero-dependency responsive web application in working code, implementing the entire ABcube customer and operational lifecycle.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               ABCUBE INTERACTIVE SYSTEM STACK                          │
├──────────────────────────┬─────────────────────────────┬───────────────────────────────┤
│ PRESENTATION LAYER       │ STATE & BUSINESS LOGIC      │ DATA & SCHEMAS                │
│ • index.html             │ • js/store.js               │ • js/data.js                  │
│ • css/style.css          │ • Reactive Store            │ • 6 Facilities Specs          │
│ • Contemporary Luxury UI │ • 10-Min Concurrency Lock   │ • 5 Membership Tiers          │
│ • Cormorant & Jakarta    │ • Wallet Ledger Engine      │ • 4 Interactive Personas      │
│ • Modal System & Toasts  │ • Split-Payment Calculator  │ • Rate Cards & Slot Schedules │
└──────────────────────────┴─────────────────────────────┴───────────────────────────────┘
```

---

## 2. Interactive Feature Matrix & Verification Scenarios

### 2.1 Persona Switcher Bar (Top Header)
Users can toggle between four authentic personas directly from the top banner to experience how the platform dynamically personalizes rates, entitlements, and views:
1. **Dr. Amina Bello** (*VIP Active Member*):
   - Wallet Balance: `₦180,000`
   - Active Entitlements: `2 of 4 Spa credits remaining`, `3 of 4 Tennis hours remaining`.
   - Checkout Behavior: Automatically calculates 100% complimentary VIP credit (Net Due: ₦0) with zero manual math.
2. **Emeka Okafor** (*Non-Member Guest*):
   - Wallet Balance: `₦35,000`
   - Active Entitlements: Standard non-member rates.
   - Checkout Behavior: Prompts the **Split-Payment Engine** to use his ₦35,000 wallet balance and charge the remaining balance via Paystack card.
3. **Segun Adeleke** (*Concierge & Operations Lead*):
   - Operations access: Unlocks the **Master Facility Dispatch Calendar** and the **2-Second QR Reception Scanner**.
4. **Chidi Nnamdi** (*Head of Finance & Wallet Admin*):
   - Financial access: Unlocks **Customer Float Monitoring (₦48.2M)** and the high-value withdrawal review queue.

---

### 2.2 The 10-Minute Concurrency-Locked Slot Engine
- Selecting any available time slot (e.g. Saturday 18:00–19:00 on Tennis Centre Court 1 Clay) initiates an atomic 10-minute countdown lock.
- Both the facility detail screen and the checkout modal feature live countdown timers.
- Prevents double-booking and slot contention while granting users sufficient time to review and pay.

---

### 2.3 Closed-Loop ABcube Digital Wallet Engine
1. **Add Money Modal**:
   - Preset amounts (`₦25k`, `₦50k`, `₦100k`, `₦250k`, `₦500k`, `₦1.0M`) and custom input.
   - Simulated Paystack 3DS gateway checkout with immediate atomic ledger credit and toast confirmation.
2. **Withdraw to Bank Account Modal**:
   - NIBSS verified commercial bank accounts (`Guaranty Trust Bank`, `Zenith Bank`).
   - Transfer fee breakdown (`₦100 NIP rail`) and instant payout SLA.
3. **Immutable Ledger**:
   - Full auditable ledger tracking deposits, service payments, withdrawals, and refunds.

---

### 2.4 Rescheduling & Policy-Based Auto-Refund Cancellation
- Navigating to **My Passes** (`/portal/bookings`) provides self-service options:
  - **Reschedule**: Allows shifting the reservation to a new preferred slot.
  - **Cancel**: Automatically computes cancellation policy rules and credits 100% of the funds back into the customer's ABcube Digital Wallet.

---

### 2.5 Concierge On-Premise Master Dispatch & QR Check-In
- Access via **Master Dispatch Grid** (`admin-grid`):
  - Timeline view across all 6 facilities (Tennis 1-2, Football 1-2, Spa 1-6, Dining Tables).
  - One-click launch of the **Camera Scanner Terminal** that verifies guest QR tokens (`ABC:TNN:8941:VALID`) and updates status to `IN_PROGRESS` in under 2 seconds.

---

## 3. How to Launch & Experience the Prototype

The interactive prototype is completely self-contained in your workspace:

1. Open [`index.html`](file:///c:/Users/Admin/OneDrive/Desktop/anti/index.html) directly in any modern browser (Google Chrome, Microsoft Edge, Safari, or Brave).
2. Test the customer journeys:
   - Browse the homepage and explore the six facility cards.
   - Navigate to **Tennis Courts**, pick Saturday 18:00–19:00, and watch the 10-minute temporary inventory lock activate.
   - Complete checkout using Dr. Amina Bello's VIP complimentary quota or test split-payment with Emeka Okafor.
   - View your digital pass with its high-resolution dynamic QR code.
   - Switch personas to **Segun Adeleke** and launch the Concierge Scanner to verify the pass.
   - Fund the wallet with ₦100,000 or execute a bank withdrawal.

---

## 4. Interactive Prototype Stage Sign-Off

Upon stakeholder approval of Stage 11 (Interactive Prototype), the project advances directly to **Stage 12: Responsive Design & Cross-Device Breakpoints** (validating and optimizing fluid layouts across Mobile 390px, Tablet 768px, Laptop 1024px, and Desktop 1440px).

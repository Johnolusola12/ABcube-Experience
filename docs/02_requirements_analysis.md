# ABcube — Stage 2: Requirements Analysis & Specification

**Product Name:** ABcube  
**Document Stage:** Stage 2 — Requirements Analysis & Functional Decomposition  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Reference Document:** ABcube Product Requirements Document (PRD v1.0)  

---

## 1. Functional Requirements Decomposition & Traceability Matrix

The 26 core functional requirements defined in PRD Section 19 are expanded into detailed specifications, system behaviors, and verification criteria:

| ID | Module | Requirement Description | Detailed Functional Behavior & Acceptance Criteria | Priority |
|---|---|---|---|---|
| **FR-001** | Discovery | Explore 6 ABcube Facilities | Visitors can browse dedicated hubs for Spa, Gym, Restaurant, Tennis, Football, and Bar & Lounge with high-res galleries, service menus, court specs, trainer profiles, and transparent member/non-member rate cards. | Critical |
| **FR-002** | Auth | Customer Registration | Users can register via email/phone and password with full name, DOB verification, and terms acceptance. Profile accounts are created immediately without mandatory membership purchase. | Critical |
| **FR-003** | Auth | Secure Authentication & RBAC | Secure password-hashing, JWT/session management, password reset flow, and role assignments (Guest, Member Tier, Facility Staff, Finance Admin, Super Admin). | Critical |
| **FR-004** | Membership | Browse Membership Packages | Interactive view of Essential, Premium, VIP, Family, and Corporate packages detailing price, duration, facility entitlements, discounts, and guest passes. | Critical |
| **FR-005** | Membership | Purchase & Upgrade Memberships | Instant checkout for membership plans via ABcube Wallet or external gateway (Paystack/Flutterwave). Immediate issuance of digital membership ID and entitlement provisioning. | Critical |
| **FR-006** | Membership | Real-Time Benefit Tracking | Members can inspect dynamic benefit consumption (e.g., remaining monthly complimentary spa sessions, free court hours, VIP lounge access quotas) in their dashboard. | Critical |
| **FR-007** | Booking | Member Reservations | Logged-in members select services/slots; system verifies active status, applies tier discounts or burns complimentary credits, and confirms booking. | Critical |
| **FR-008** | Booking | Non-Member Reservations | Non-members can book eligible slots (tennis/football courts, spa sessions, dining tables, lounge entry) at standard non-member rates with contact collection. | Critical |
| **FR-009** | Booking | Live Availability Engine | Calendar displays available dates and real-time open time slots per resource (court, therapist, table) respecting operating hours and buffer times. | Critical |
| **FR-010** | Booking | Double-Booking Prevention | Concurrency protection: booking engine issues a 10-minute temporary inventory hold during checkout. Backend enforces strict unique constraints per resource-slot. | Critical |
| **FR-011** | Wallet | Personal Wallet Funding | Customers fund personal wallet with custom amounts ($\ge$ ₦5,000) using debit cards, USSD, or direct bank transfer via gateway. | Critical |
| **FR-012** | Wallet | Server-Side Gateway Verification | Wallet is credited *only* after backend webhook/server-to-server signature validation. Frontend-only payment confirmation is rejected. | Critical |
| **FR-013** | Wallet | Seamless Wallet Payments | 1-click checkout for all bookings, subscriptions, dining deposits, and club tabs using available wallet balance with atomic debit. | Critical |
| **FR-014** | Wallet | Bank Account Withdrawals | Customers can withdraw unencumbered available funds to any verified Nigerian bank account (NIP rail) with automated/manual AML checks. | High |
| **FR-015** | Wallet | Zero Balance Expiry | System enforces permanent validity of deposited wallet funds without auto-deductions, activity clocks, or maintenance fees. | Critical |
| **FR-016** | Wallet | Real-Time Transaction Ledger | Complete auditable ledger with unique transaction references, category tags, timestamps, payment methods, and downloadable PDF receipts. | Critical |
| **FR-017** | Billing | Digital Invoices & Receipts | Automated generation of branded receipts and tax breakdown for all transactions (funding, spending, withdrawals, refunds). | High |
| **FR-018** | Booking | Self-Service Booking Mgmt | Customers can view upcoming/past bookings, reschedule eligible slots within policy windows, or cancel with automated wallet refund calculation. | Critical |
| **FR-019** | Membership | Subscription Renewals | Auto-reminder notifications before expiry, manual 1-click renewal, and grace period handling. | High |
| **FR-020** | Admin | Facility & Resource Config | Admins can configure courts, pitch dimensions, spa rooms, tables, operating hours, blackout dates, and slot pricing. | Critical |
| **FR-021** | Admin | Membership Package Mgmt | Admins can create/edit tiers, update pricing, assign facility perks, and configure promotional packages. | Critical |
| **FR-022** | Admin | Central Booking Control | Admins and facility managers can view master schedule grid, manage check-ins, reassign resources, and resolve booking conflicts. | Critical |
| **FR-023** | Admin | Wallet & Payout Audit | Finance admins can inspect customer wallets, monitor deposit floats, approve high-tier withdrawals, and audit ledger entries. | Critical |
| **FR-024** | Admin | Payment & Gateway Reconciliation | Reconciliation tool matching gateway settlement reports against platform ledger, flagging discrepancies or chargebacks. | Critical |
| **FR-025** | Notify | Multi-Channel Notifications | Triggered transactional emails, SMS, and in-app alerts for bookings, payments, wallet credits, cancellations, and renewals. | High |
| **FR-026** | UX/UI | Responsive Multi-Device UI | High-performance responsive layouts for mobile phones, tablets, laptops, and ultra-wide desktop displays. | Critical |

---

## 2. System State Machines

### 2.1 Reservation Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> Draft: User selects facility, service, & date/time
    Draft --> PendingPayment: 10-Min Temporary Slot Lock acquired
    PendingPayment --> Confirmed: Payment Verified (Wallet / Gateway)
    PendingPayment --> Expired: Lock timeout (10 mins without payment)
    Expired --> [*]: Slot released back to public inventory
    PendingPayment --> PaymentFailed: Gateway error / Declined card
    PaymentFailed --> PendingPayment: Retry with alternate method
    PaymentFailed --> Cancelled: User abandons checkout
    Confirmed --> InProgress: Customer checks in at facility
    InProgress --> Completed: Service rendered / Slot concluded
    Confirmed --> Rescheduled: Customer reschedules within policy window
    Rescheduled --> Confirmed: New slot locked
    Confirmed --> Cancelled: Customer/Admin cancels
    Cancelled --> Refunded: Eligible refund credited to ABcube Wallet
    Completed --> [*]
    Refunded --> [*]
```

### 2.2 Digital Wallet Transaction Ledger State Machine

```mermaid
stateDiagram-v2
    [*] --> Initiated: User requests Funding or Withdrawal
    
    state "Funding Flow" as Funding {
        Initiated --> GatewayPending: Gateway checkout launched
        GatewayPending --> Verified: Webhook signature & amount verified
        GatewayPending --> Failed: Gateway declined / abandoned
        Verified --> Credited: Atomic Ledger Credit applied
    }
    
    state "Withdrawal Flow" as Withdrawal {
        Initiated --> BalanceLocked: Amount moved from Available to Reserved
        BalanceLocked --> UnderReview: If amount > ₦250k or flagged
        BalanceLocked --> PayoutDispatched: Automated NIP transfer triggered
        UnderReview --> PayoutDispatched: Approved by Finance Admin
        UnderReview --> Reversed: Rejected by Finance Admin
        PayoutDispatched --> Settled: Bank settlement confirmed
        PayoutDispatched --> Reversed: Bank transfer failed / Invalid account
        Reversed --> BalanceUnlocked: Funds restored to Available balance
    }

    state "Service Payment Flow" as Payment {
        Initiated --> BalanceChecked: Verify Available Balance >= Amount
        BalanceChecked --> Debited: Atomic Ledger Debit & Booking confirmed
    }

    Credited --> [*]
    Settled --> [*]
    Debited --> [*]
    Failed --> [*]
```

---

## 3. Split Payment Engine Specification

When a customer's available wallet balance is insufficient to cover the total transaction amount ($A_{total} > B_{wallet}$ where $B_{wallet} > 0$):

```
Step 1: Calculate Balance Delta:
        Remaining_Amount = Total_Amount - Available_Wallet_Balance

Step 2: Reserve Wallet Funds:
        Wallet_Portion = Available_Wallet_Balance
        Status = "HELD_PENDING_EXTERNAL_PAYMENT" (10-minute TTL)

Step 3: Initialize Gateway Transaction:
        Amount = Remaining_Amount
        Gateway_Reference = Unique TRX ID (cross-referenced to Wallet Hold)

Step 4: Gateway Webhook Verification:
        IF External_Payment == SUCCESS:
           Atomic Transaction:
             - Permanently debit Wallet_Portion from Wallet Ledger
             - Record External Gateway Payment for Remaining_Amount
             - Transition Reservation to "CONFIRMED"
             - Generate Split-Tender Receipt
        ELSE IF External_Payment == FAILED / TIMEOUT:
           - Release Wallet Hold (Available_Wallet_Balance restored)
           - Release Temporary Slot Lock
           - Mark Reservation as "PAYMENT_FAILED"
```

---

## 4. Concurrency & Double-Booking Prevention Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Customer A
    actor Customer B
    participant Frontend
    participant BookingService
    participant RedisLock
    participant DB as Postgres Ledger

    Customer A->>BookingService: Selects Tennis Court 1 (18:00 - 19:00)
    BookingService->>RedisLock: SETNX lock:court1:2026-11-25:1800 (TTL: 600s)
    RedisLock-->>BookingService: Lock ACQUIRED (Customer A)
    BookingService-->>Customer A: 10-Minute Checkout Window Active

    Customer B->>BookingService: Selects Tennis Court 1 (18:00 - 19:00)
    BookingService->>RedisLock: SETNX lock:court1:2026-11-25:1800
    RedisLock-->>BookingService: Lock FAILED (Already held)
    BookingService-->>Customer B: "Slot currently held by another user. Try 19:00 or wait."

    Customer A->>BookingService: Confirms Payment (Wallet Debit)
    BookingService->>DB: INSERT into Bookings (status: CONFIRMED)
    BookingService->>RedisLock: RELEASE lock & SET persistent booked_status
    BookingService-->>Customer A: Booking Confirmed & Digital Pass Issued
```

---

## 5. Non-Functional Requirements Deep-Dive

### 5.1 Performance & Scalability
- **Page Load Speed**: Initial DOM load $\le 1.8$s, Time to Interactive (TTI) $\le 2.5$s over standard 4G networks in Nigeria.
- **Reservation Hold Latency**: Slot locking roundtrip $\le 250$ms.
- **CDN Strategy**: Static assets and media optimized via WebP/AVIF with global CDN edge caching.

### 5.2 Security & Financial Integrity
- **Idempotency**: All payment, funding, debit, and withdrawal API endpoints require client-generated UUID `Idempotency-Key` headers to prevent double charges on mobile retries.
- **Ledger Invariance**: The digital wallet operates on an immutable append-only ledger pattern. Balances are derived from sum of valid transactions, not directly mutable row values.
- **Data Protection**: Full compliance with Nigeria Data Protection Regulation (NDPR). Sensitive customer PII and bank details encrypted at rest (AES-256) and in transit (TLS 1.3).

### 5.3 Accessibility (a11y)
- Target: **WCAG 2.1 Level AA** compliance.
- Minimum contrast ratio of 4.5:1 for normal text and 3:1 for large display text against the deep forest green (#173C32) and warm ivory (#F7F5EF) backgrounds.
- Comprehensive ARIA labels for dynamic time-slot pickers, calendar widgets, and modal dialogues.

---

## 6. Role-Based Access Control (RBAC) Matrix

| Permission / Functionality | Non-Member Guest | Club Member | Facility Concierge | Finance Manager | Super Admin |
|---|:---:|:---:|:---:|:---:|:---:|
| Browse Public Facilities & Rates | ✅ | ✅ | ✅ | ✅ | ✅ |
| Book Eligible Slots (Standard Rates) | ✅ | ✅ | ✅ | ✅ | ✅ |
| Access Member Discounts & Perks | ❌ | ✅ | ❌ | ❌ | ✅ |
| Maintain & Fund Digital Wallet | ✅ | ✅ | ❌ | ❌ | ✅ |
| Request Bank Account Withdrawal | ✅ | ✅ | ❌ | ❌ | ✅ |
| Check-in Guests at Facility Entrance | ❌ | ❌ | ✅ | ❌ | ✅ |
| Block Out Maintenance Slots/Courts | ❌ | ❌ | ✅ | ❌ | ✅ |
| Review & Approve Withdrawals > ₦250k | ❌ | ❌ | ❌ | ✅ | ✅ |
| Reconcile Payment Gateway Settlements | ❌ | ❌ | ❌ | ✅ | ✅ |
| Modify Membership Tier Configurations | ❌ | ❌ | ❌ | ❌ | ✅ |
| Manage Staff Accounts & Role Grants | ❌ | ❌ | ❌ | ❌ | ✅ |

---

## 7. Edge Cases & Exception Handling Rules

1. **Gateway Timeout during Wallet Funding**: If payment gateway charges customer card but webhook is delayed, user can click "Verify Transaction". System queries gateway API using transaction reference and credits wallet immediately upon confirmation.
2. **Rescheduling into Different Pricing Tier**: If member reschedules from off-peak (₦10,000) to peak floodlit night slot (₦15,000), system prompts for the ₦5,000 difference via wallet debit before confirming the shift. If shifting to cheaper slot, difference is credited to wallet.
3. **Partial Group Booking Cancellations**: For football pitches or dining tables with deposits, cancellation rules apply to the entire slot reservation; individual guest changes do not alter court allocation.
4. **Invalid Bank Details on Withdrawal**: System performs automated NIBSS account lookup (Name Inquiry) displaying verified account name prior to withdrawal confirmation.

---

## 8. Requirements Stage Sign-Off

Upon receiving stakeholder approval for this Requirements Analysis & Specification document, the project immediately advances to **Stage 3: Information Architecture** (full website & portal sitemap, taxonomy, and navigation schemas).

# ABcube — Stage 5: User Journeys & Experience Mapping

**Product Name:** ABcube  
**Document Stage:** Stage 5 — User Journeys & End-to-End Experience Mapping  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Reference Document:** ABcube PRD (Section 18, 20)  

---

## 1. Journey Overview & Behavioral Stages

Every interaction with ABcube follows a structured emotional and functional trajectory across five core stages:

```mermaid
flowchart LR
    A["1. Discovery & Awareness"] --> B["2. Consideration & Evaluation"]
    B --> C["3. Action & Transaction"]
    C --> D["4. On-Premise Fulfillment"]
    D --> E["5. Post-Experience & Retention"]
```

---

## 2. End-to-End User Journeys

---

### Journey 1: Prospective Member Discovery to VIP Onboarding & Wallet Activation
**Actor:** Tunde Adeleke (Managing Partner, VC)  
**Goal:** Discover ABcube, evaluate membership tiers, purchase a VIP package, fund wallet with ₦500k, and receive instant digital membership credentials.

| Phase | Touchpoint / Action | Customer Mindset & Emotional State | System Response & Feature Behavior | Friction Eliminated |
|---|---|---|---|---|
| **1. Discovery** | Lands on ABcube Homepage on iPhone 15 Pro via referral/Instagram. | Intrigued, evaluating aesthetic prestige. 😊 *(Excitement)* | Delivers cinematic video hero, 6 facility showcase, clear value proposition. | No generic SaaS templates; immediate luxury feel. |
| **2. Consideration** | Navigates to `/membership/compare`. Toggles between Premium and VIP. | Analytical: "What are my actual entitlements?" 🧐 *(Focus)* | Interactive comparison table highlights gym access, spa credits, court privileges, guest passes. | No hidden clauses or opaque club rules. |
| **3. Action** | Clicks "Apply for VIP", enters name, email, phone, sets password. | Motivated: "Let's get this set up quickly." ⚡ *(Efficiency)* | Lightweight form; zero multi-week paperwork delays. | No manual vetting committee delays. |
| **4. Payment** | Selects Paystack Gateway to pay VIP annual subscription. | Reassured by recognizable payment rails. 🔒 *(Trust)* | Direct 3DS verification, instant server-side webhook reconciliation. | Eliminates manual bank transfer screenshots. |
| **5. Activation** | Customer Dashboard loads; prompts "Fund your ABcube Wallet". | Impressed by seamless transition. 💳 *(Delight)* | Deposits ₦500,000 via debit card; ledger updates atomically; Digital VIP Pass with QR generated. | Single account manages membership and spend. |

```mermaid
sequenceDiagram
    autonumber
    actor Tunde as Tunde Adeleke
    participant Web as Public Website
    participant Auth as Auth & Member Engine
    participant Gateway as Paystack Gateway
    participant Portal as Customer Portal

    Tunde->>Web: Views Homepage & /membership/compare
    Tunde->>Web: Selects "VIP Membership" (₦1,200,000/yr)
    Tunde->>Auth: Submits registration details
    Auth->>Gateway: Initiates payment modal
    Tunde->>Gateway: Completes 3DS card payment
    Gateway-->>Auth: Webhook verifies payment signature
    Auth->>Portal: Activates VIP Tier & Issues Digital Card #ABC-VIP-0042
    Portal-->>Tunde: Welcome screen + Prompts Wallet Funding
    Tunde->>Portal: Adds ₦500,000 to Wallet via 1-click Paystack
    Portal-->>Tunde: Wallet Balance ₦500,000 Active
```

---

### Journey 2: Active VIP Member 1-Click Booking & On-Premise Check-In
**Actor:** Dr. Amina Bello (Senior Cardiologist & VIP Member)  
**Goal:** Book a Saturday morning tennis court and a post-match recovery massage using her VIP complimentary quota, then check in seamlessly.

| Phase | Touchpoint / Action | Customer Mindset & Emotional State | System Response & Feature Behavior | Friction Eliminated |
|---|---|---|---|---|
| **1. Access** | Opens Customer Portal on iPad while reviewing schedule. | Calm, focused on personal wellness. 🧘 *(Routine)* | Personalized greeting: "Welcome Dr. Bello", displays Wallet balance (₦180,000) and remaining VIP credits (2 Spa, 4 Tennis). | No login hurdles; instant entitlement visibility. |
| **2. Selection** | Selects Tennis Court 1 for Saturday 07:00–08:00 + Deep Tissue Spa 08:30–09:30. | Seamless scheduling: "Can I do both in one go?" 🗓️ *(Convenience)* | Multi-facility scheduling interface verifies availability without conflict. | No calling separate phone desks. |
| **3. Checkout** | Reaches review screen; system applies 100% complimentary VIP credit to court and spa. | Highly valued: "The club recognizes my status." ⭐ *(Appreciation)* | Total: ₦0. Burns 1 Tennis credit and 1 Spa credit. Locks both slots atomically. | No manual voucher code redemption. |
| **4. Pass Issuance** | Receives unified booking pass with Apple Wallet add-link and QR code. | Organized: "Everything is on my device." 📱 *(Preparedness)* | Sends transactional email and SMS confirmation with calendar `.ics` invite. | Eliminates paper receipts. |
| **5. Check-In** | Arrives at reception; concierge scans QR code from phone screen. | Effortless arrival. 😎 *(Confidence)* | Concierge iPad displays: "Dr. Amina Bello — VIP Member — Court 1 & Spa Suite 3 Checked In". | Zero waiting in line at front desk. |

---

### Journey 3: Non-Member Guest Football Pitch Booking with Split Payment
**Actor:** Emeka Okafor (Fintech PM & Football Squad Captain)  
**Goal:** Book floodlit 7-a-side pitch for Friday 20:00–21:30 (₦60,000), using his ₦35,000 wallet balance and paying the remaining ₦25,000 via card.

| Phase | Touchpoint / Action | Customer Mindset & Emotional State | System Response & Feature Behavior | Friction Eliminated |
|---|---|---|---|---|
| **1. Discovery** | Enters `/experiences/football` from WhatsApp invite. | Eager to secure squad pitch before slots sell out. ⚽ *(Urgency)* | Live pitch visual calendar shows Pitch 2 available at 20:00 with floodlights. | No back-and-forth messaging with pitch manager. |
| **2. Slot Lock** | Clicks 20:00–21:30 slot; enters player count (14). | Focused: "Don't let anyone take this slot." 🔒 *(Security)* | Engine acquires 10-minute inventory lock: "Slot held for 09:59". | Eliminates double-booking anxiety. |
| **3. Split Checkout** | Total: ₦60,000. Clicks "ABcube Wallet" (Balance: ₦35,000). System prompts: "Apply ₦35,000 from wallet and pay ₦25,000 via Card?" | Relieved: "Perfect, I don't have to fund the full amount first." 💡 *(Delight)* | Holds ₦35,000 wallet funds; launches Paystack modal for remaining ₦25,000. | No separate wallet top-up step required. |
| **4. Confirmation** | Completes ₦25,000 gateway charge. | Victorious: "The match is locked in." 🏆 *(Satisfaction)* | Executes atomic split debit; updates wallet balance to ₦0; issues Pitch Pass with squad share link. | No manual calculation or reconciliation. |
| **5. Post-Match** | Post-match, squad orders drinks at Bar & Lounge using the digital pass tab. | Relaxed social unwinding. 🍹 *(Community)* | Lounge POS scans digital pass; charges settled seamlessly. | Cashless hospitality experience. |

```mermaid
sequenceDiagram
    autonumber
    actor Emeka as Emeka Okafor (Guest)
    participant Engine as Booking Engine
    participant Wallet as ABcube Wallet
    participant Gateway as Paystack Rail
    participant Pass as Digital Pass Hub

    Emeka->>Engine: Selects Football Pitch 2 (20:00 - 21:30 | ₦60,000)
    Engine->>Engine: Acquires 10-Min Temporary Concurrency Lock
    Emeka->>Wallet: Selects Wallet (Balance: ₦35,000) + Split Payment
    Wallet->>Wallet: Puts ₦35,000 on hold
    Wallet->>Gateway: Opens checkout for remaining ₦25,000
    Emeka->>Gateway: Pays ₦25,000 with Debit Card
    Gateway-->>Wallet: Webhook verifies ₦25,000 success
    Wallet->>Wallet: Debits ₦35,000 Wallet + Records ₦25,000 Gateway
    Wallet->>Engine: Confirms Pitch 2 Booking
    Engine->>Pass: Generates Digital Squad Pass with Share Link
    Pass-->>Emeka: Pass displayed + Squad invite links generated
```

---

### Journey 4: Digital Wallet Payout & Bank Withdrawal Lifecycle
**Actor:** Chidi Nnamdi (Finance Admin) & Dr. Amina Bello (Member)  
**Goal:** Dr. Amina withdraws ₦150,000 unspent funds back to her GTBank account; system executes automated NIP payout with zero manual delays.

| Phase | Touchpoint / Action | Customer Mindset & Emotional State | System Response & Feature Behavior | Friction Eliminated |
|---|---|---|---|---|
| **1. Request** | Amina visits `/portal/wallet` and clicks "Withdraw Funds". | Clear, purposeful: "Moving unspent funds back to my bank." 🏦 *(Trust)* | Displays Available Balance: ₦180,000 (Available to withdraw: ₦180,000; Pending: ₦0). | Transparency between available and reserved funds. |
| **2. Bank Selection** | Selects saved GTBank account ending in 4109 (previously verified via NIBSS name inquiry). | Confident in security. 🛡️ *(Safety)* | Confirms account name: "AMINA BELLO". Prompts withdrawal amount: ₦150,000. | Zero risk of wrong account number typo. |
| **3. Validation** | Clicks "Confirm Withdrawal"; enters 2FA code / password. | In control. 🔒 *(Assurance)* | System verifies amount $\le$ available balance; verifies amount $< ₦250k$ auto-threshold. | Immediate straight-through processing. |
| **4. Payout Rails** | Payout service dispatches transfer via Paystack/Flutterwave NIP rails. | Waiting briefly. ⏳ *(Anticipation)* | Moves ₦150,000 from Available to "Processing Payout"; issues unique transaction reference. | Immutable ledger recording before bank dispatch. |
| **5. Settlement** | GTBank sends credit alert within 60 seconds; portal updates status to "Completed". | Impressed: "My money is genuinely liquid." 🚀 *(High Loyalty)* | Generates PDF withdrawal receipt; updates available balance to ₦30,000. | Proves ABcube is not a trapped-value platform. |

---

### Journey 5: Front-Desk Reception Check-in & Operations Dispatch
**Actor:** Segun Adeleke (Concierge Lead)  
**Goal:** Receive arriving guests, scan digital passes, manage court lighting and therapist room allocations in real-time.

```mermaid
flowchart TD
    GuestArrives["Guest Arrives at ABcube Reception"] --> PresentPass["Presents Mobile Digital Pass (QR Code)"]
    PresentPass --> Scan["Segun Scans Pass with Concierge iPad"]
    Scan --> Validate{"Pass Valid & Active?"}
    
    Validate -- No --> Error["Alert: Invalid / Expired Pass / Wrong Slot Time"]
    Validate -- Yes --> DisplayInfo["Displays: Guest Name, Tier, Facility, Court/Room #"]
    
    DisplayInfo --> AutoCheckIn["One-Tap Check-In Recorded in System"]
    AutoCheckIn --> CourtLight["Triggers Court Light / Room Dispatch Notice"]
    CourtLight --> Welcome["Segun Welcomes Guest & Directs to Facility"]
```

---

## 3. Emotional Journey Curves & Friction Mitigation

```mermaid
xychart-beta
    title "Customer Emotional Satisfaction Curve Across Stages"
    x-axis ["1. Discovery", "2. Plan Comparison", "3. Checkout & Pay", "4. Pass Generation", "5. Facility Arrival", "6. Post-Service & Retention"]
    y-axis "Delight & Confidence (1 to 10)" 0 --> 10
    series [6, 7, 9, 10, 9, 10]
```

### Key Moments of Delight Built In:
1. **The Instant Slot Lock**: Seeing the 10-minute countdown timer gives guests immediate relief that their court or table cannot be snatched while entering card details.
2. **Auto-Applied Entitlements**: Members never have to ask "Do I get a discount for this?" — the checkout engine calculates and applies their VIP privileges automatically.
3. **Frictionless Split Checkout**: Eliminates the frustrating requirement to "top up your wallet by ₦5,000 first before you can buy"; it simply charges the remaining balance to the card.
4. **Instant Bank Withdrawals**: Proves that ABcube respects customer funds, dramatically increasing their willingness to store large balances (₦500k+) in the wallet.

---

## 4. User Journey Stage Sign-Off

Upon stakeholder approval of Stage 5 (User Journeys), the project advances directly to **Stage 6: Detailed User Flows** (decision-tree diagrams and screen-by-screen task flows for every critical path).

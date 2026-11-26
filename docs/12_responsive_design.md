# ABcube — Stage 12: Responsive Design & Cross-Device Adaptation

**Product Name:** ABcube  
**Document Stage:** Stage 12 — Responsive Design, Fluid Breakpoints & Cross-Device Optimization  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Reference Document:** ABcube PRD (Section 20.5, 21, 22)  

---

## 1. Breakpoint Grid & Fluid Device Standards

ABcube employs a mobile-first, fluid responsive architecture engineered to deliver an uncompromising luxury experience across all device form-factors:

```
┌─────────────────┬───────────────────┬────────────────────────────────────────────────────────┐
│ BREAKPOINT TIER │ VIEWPORT RANGE    │ TARGET HARDWARE & CONTEXT                              │
├─────────────────┼───────────────────┼────────────────────────────────────────────────────────┤
│ Mobile Portrait │ 360px – 480px     │ iPhone 14/15 Pro, Samsung Galaxy S23/S24, Pixel 8       │
│ Mobile Landscape│ 481px – 767px     │ Phablets & Mobile Landscape                            │
│ Tablet Portrait │ 768px – 1023px    │ iPad Mini, iPad 10.9", iPad Pro 11"                    │
│ Laptop / Desktop│ 1024px – 1439px   │ MacBook Air / Pro 13"/14", Surface Pro, 1080p Monitors │
│ Ultra-Wide / 4K │ 1440px – 2560px+  │ MacBook Pro 16", Studio Display, 4K Luxury Desktops    │
└─────────────────┴───────────────────┴────────────────────────────────────────────────────────┘
```

---

## 2. Key Device Adaptations & Layout Morphologies

### 2.1 Mobile Viewport (< 900px)
1. **Persistent Glassmorphic Bottom App Bar**:
   - Fixed at `bottom: 0`, 68px height, `backdrop-filter: blur(20px)` with 1px Muted Gold top border.
   - 5 primary touchpoints: **Home**, **Book**, **Passes**, **Wallet**, **Portal**.
   - Minimum tap target of $48\text{px} \times 48\text{px}$ adhering to WCAG 2.1 touch criteria.
2. **Facility Detail & Sidebar Stacking**:
   - The desktop 60/40 two-column layout stacks seamlessly into a single vertical narrative.
   - The interactive slot selector and 10-minute hold countdown dock naturally beneath the court specifications.
3. **Modal Dialogues as Bottom Sheets**:
   - Modals (Checkout, Wallet Fund, Bank Withdrawal, QR Pass) transform from centered desktop floating windows into full-width mobile sheets with ergonomic thumb-friendly CTA buttons.
4. **Card & Grid Stacking**:
   - The 6-pillar experiential grid collapses from 3 columns to an intuitive 1-column card stack.
   - Metric KPI cards stack vertically with large legible tabular figures.

---

### 2.2 Tablet Viewport (768px – 1023px)
- Multi-column 2-column grid for facility cards and dashboard metrics.
- Master Dispatch Calendar enables horizontal touch-panning across the resource timeline.
- Sticky desktop header remains active with optimized link spacing.

---

### 2.3 Desktop & Ultra-Wide (1024px – 1440px+)
- Maximum container width bounded at `1280px` with automatic margin centering to prevent excessive line lengths on ultra-wide monitors.
- Full desktop vertical sidebar active within the Customer Portal.
- Complete 10-row membership matrix and master facility timeline displayed without truncation.

---

## 3. Responsive Quality Validation Matrix

| Component / Screen | Mobile (390px) | Tablet (768px) | Desktop (1440px) | Validation Status |
|---|---|---|---|:---:|
| **Global Luxury Header** | Brand mark + Wallet Pill | Compact Nav + Wallet Pill | Full Nav + Wallet Pill + User Badge | ✅ PASSED |
| **Mobile Bottom Bar** | Visible & Fixed (68px) | Hidden (Header Active) | Hidden (Header Active) | ✅ PASSED |
| **Homepage Hero** | 32px title, stacked CTAs | 44px title, dual CTAs | 56px title, dual CTAs, ticker | ✅ PASSED |
| **6-Pillar Experience Grid**| 1 Column | 2 Columns | 3 Columns | ✅ PASSED |
| **Facility Booking Sidebar**| Stacked below specs | Floating Right (40%) | Sticky Right Column (40%) | ✅ PASSED |
| **10-Min Concurrency Banner**| Compact countdown bar | Full width banner | Full width banner with timer | ✅ PASSED |
| **Digital Wallet Hub** | 1 Column stack | 2 Column metrics | Full ledger table + Presets | ✅ PASSED |
| **QR Check-In Boarding Pass**| Scaled ticket (100% width)| Centered ticket card | Centered ticket card (480px) | ✅ PASSED |

---

## 4. Responsive Design Stage Sign-Off

Upon stakeholder approval of Stage 12 (Responsive Design), the project advances to the final phase, **Stage 13: UX and UI Quality Assurance** (cross-browser audits, accessibility validation, financial reconciliation tests, and production sign-off).

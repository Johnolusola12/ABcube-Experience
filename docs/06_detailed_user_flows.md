# ABcube — Stage 6: Detailed User Flows & Decision Logic

**Product Name:** ABcube  
**Document Stage:** Stage 6 — Detailed User Flows, Task Flows & Decision Logic  
**Document Version:** 1.0  
**Status:** Awaiting Stakeholder Sign-Off  
**Reference Document:** ABcube PRD (Section 8, 9, 10, 11, 12, 13, 18, 23)  

---

## 1. Flow Overview & Architectural Conventions

The user flows below define the end-to-end screen transitions, decision gates, validation logic, system background operations, and error handling across ABcube.

---

## 2. Flow 1: Membership Registration, Tier Selection & Payment Flow

```mermaid
flowchart TD
    Start(["User on /membership"]) --> Browse["Browse Tier Comparison (Essential, Premium, VIP, Family, Corporate)"]
    Browse --> SelectTier["Selects Package (e.g. VIP @ ₦1,200,000/yr)"]
    SelectTier --> AuthCheck{"User Authenticated?"}
    
    AuthCheck -- No --> RegisterForm["Register: Name, Email, Phone, DOB, Password, Accept Terms"]
    RegisterForm --> ValidateForm{"Form Valid & Email Unique?"}
    ValidateForm -- No --> ShowFormError["Display Inline Form Error & Highlight Field"]
    ShowFormError --> RegisterForm
    ValidateForm -- Yes --> CreateAccount["Create Inactive User & Initialize Order"]
    
    AuthCheck -- Yes --> LoadUser["Fetch Current Member Profile"]
    CreateAccount --> ReviewOrder["Review Order Screen (Package Perks, Tax Breakdown, Total ₦)"]
    LoadUser --> ReviewOrder
    
    ReviewOrder --> SelectPayMethod["Select Payment Method"]
    SelectPayMethod --> PayChoice{"Payment Rail"}
    
    PayChoice -- "ABcube Wallet" --> CheckBalance{"Wallet Balance >= Plan Price?"}
    CheckBalance -- No --> PromptFund["Insufficient Balance: Prompt Add Money / Split"]
    PromptFund --> PayChoice
    CheckBalance -- Yes --> DebitWallet["Atomic Ledger Debit: Deduct Plan Price"]
    DebitWallet --> IssueMembership
    
    PayChoice -- "Paystack Gateway" --> LaunchGateway["Launch Paystack 3DS Modal (Card, USSD, Bank Transfer)"]
    LaunchGateway --> UserGatewayAction{"Gateway Result"}
    UserGatewayAction -- "Abandoned / Cancelled" --> ReturnToReview["Return to Review Screen (Order Saved as Pending)"]
    UserGatewayAction -- "Declined / Failed" --> ShowGatewayError["Display Bank Decline Reason & Retry Button"]
    ShowGatewayError --> LaunchGateway
    UserGatewayAction -- "Successful" --> GatewayWebhook["Paystack Webhook -> ABcube Backend Signature Verification"]
    
    GatewayWebhook --> IssueMembership["Provision Membership: Status=ACTIVE, Generate Member ID, Provision Perk Credits"]
    IssueMembership --> IssueReceipt["Generate Digital Tax Receipt & Welcome Email"]
    IssueReceipt --> MemberDash(["Redirect to Customer Dashboard with VIP Badge Active"])
```

---

## 3. Flow 2: Multi-Facility Reservation Engine & Concurrency Lock

```mermaid
flowchart TD
    StartBooking(["User Initiates Reservation"]) --> SelectFacility["Select Facility (Spa, Gym, Dining, Tennis, Football, Lounge)"]
    SelectFacility --> SelectService["Select Specific Service / Court / Room / Table Size"]
    SelectService --> DatePicker["Select Preferred Date"]
    DatePicker --> QuerySlots["Backend Queries Live Availability Engine"]
    
    QuerySlots --> SlotsDisplay["Display Time-Slot Grid (Peak vs Off-Peak Badges)"]
    SlotsDisplay --> PickSlot["User Selects Time Slot"]
    
    PickSlot --> LockAttempt["Backend Attempts 10-Minute Concurrency Lock (Redis SETNX)"]
    LockAttempt --> LockSuccess{"Lock Acquired?"}
    LockSuccess -- No --> SlotConflict["Alert: 'Slot just locked by another guest. Please choose adjacent time.'"]
    SlotConflict --> SlotsDisplay
    
    LockSuccess -- Yes --> TimerStarts["10:00 Countdown Timer Starts on Screen"]
    TimerStarts --> GuestDetails["Enter Guest/Player Count & Special Requests"]
    GuestDetails --> CheckMember{"Logged in as Active Member?"}
    
    CheckMember -- Yes --> CheckPerks{"Facility Eligible for Member Perks?"}
    CheckPerks -- Yes --> ApplyPerks["Auto-Apply Complimentary Session Credit OR Member % Discount"]
    CheckPerks -- No --> StandardRate["Apply Standard Member Rate"]
    CheckMember -- No --> NonMemberRate["Apply Standard Non-Member Rate"]
    
    ApplyPerks --> CalculateTotal["Calculate Final Total (Base - Perks + Addons)"]
    StandardRate --> CalculateTotal
    NonMemberRate --> CalculateTotal
    
    CalculateTotal --> TotalZero{"Total Amount == ₦0 (Complimentary)?"}
    TotalZero -- Yes --> ConfirmFree["Confirm Booking Immediately & Deduct 1 Credit from Quota"]
    ConfirmFree --> IssuePass
    
    TotalZero -- No --> SelectPayment["Select Payment Method: ABcube Wallet | Split Payment | Gateway"]
    SelectPayment --> ProcessPayment["Execute Payment Flow (See Flow 3/5)"]
    
    ProcessPayment --> PaySuccess{"Payment Succeeded?"}
    PaySuccess -- No --> LockTimerCheck{"Has 10-Min Timer Expired?"}
    LockTimerCheck -- Yes --> ReleaseSlot["Release Slot Lock & Return to Facility Page"]
    ReleaseSlot --> StartBooking
    LockTimerCheck -- No --> RetryPay["Prompt Alternative Payment Method"]
    RetryPay --> SelectPayment
    
    PaySuccess -- Yes --> IssuePass["Commit Reservation to DB (Status=CONFIRMED)"]
    IssuePass --> ReleaseLock["Convert Redis Lock to Permanent Booked Slot"]
    ReleaseLock --> GeneratePass["Generate Digital Check-In Pass with Dynamic QR Code"]
    GeneratePass --> SendNotif["Send Instant Confirmation Email, SMS & Calendar .ics"]
    SendNotif --> SuccessScreen(["Display Booking Confirmation & Add-to-Wallet Pass"])
```

---

## 4. Flow 3: Digital Wallet Funding Flow

```mermaid
flowchart TD
    StartWallet(["User on /portal/wallet"]) --> ClickAdd["Clicks 'Add Money' Button"]
    ClickAdd --> OpenFundModal["Opens Funding Modal"]
    OpenFundModal --> EnterAmount["Enter Funding Amount (₦)"]
    EnterAmount --> ValidateAmount{"₦5,000 <= Amount <= ₦2,000,000?"}
    
    ValidateAmount -- No --> ShowAmountError["Display Error: 'Minimum funding ₦5,000; Maximum daily ₦2,000,000'"]
    ShowAmountError --> EnterAmount
    
    ValidateAmount -- Yes --> GenerateRef["Backend Generates Unique Idempotency Reference: WLT-FUND-XXXXX"]
    GenerateRef --> LaunchPaystack["Launch Paystack Modal (Card, Bank Transfer, USSD)"]
    
    LaunchPaystack --> GatewayEvent{"Payment Result"}
    GatewayEvent -- "Closed / Cancelled" --> CancelModal["Close Gateway & Keep Wallet State Unchanged"]
    GatewayEvent -- "Failed" --> ShowPayError["Display Payment Error & Allow Retry"]
    ShowPayError --> LaunchPaystack
    
    GatewayEvent -- "Success" --> WebhookReceive["Backend Receives Verified Paystack Webhook"]
    WebhookReceive --> VerifySignature{"Valid HMAC-SHA512 Signature & Unprocessed Ref?"}
    VerifySignature -- No --> LogSecurityAlert["Log Fraud Alert & Reject Transaction"]
    
    VerifySignature -- Yes --> AtomicCredit["Atomic Transaction: Append to Ledger & Update Available Balance"]
    AtomicCredit --> NotifyUser["Push In-App Toast + Transaction Receipt Email"]
    NotifyUser --> RefreshWallet(["Update Wallet Screen: Available Balance +₦Amount"])
```

---

## 5. Flow 4: Digital Wallet Bank Withdrawal Flow

```mermaid
flowchart TD
    StartWithdraw(["User on /portal/wallet"]) --> ClickWithdraw["Clicks 'Withdraw Money'"]
    ClickWithdraw --> CheckAvailable{"Available Balance >= ₦2,000?"}
    CheckAvailable -- No --> LowBalModal["Alert: 'Minimum withdrawal amount is ₦2,000. Insufficient available balance.'"]
    
    CheckAvailable -- Yes --> ChooseBank{"Saved Verified Bank Account Exists?"}
    ChooseBank -- No --> AddBankFlow["User Selects Commercial Bank & Enters 10-Digit NUBAN"]
    AddBankFlow --> NIBSSLookup["Backend Calls NIBSS Name Inquiry API"]
    NIBSSLookup --> DisplayAcctName["Display Verified Account Name: 'AMINA BELLO'"]
    DisplayAcctName --> ConfirmSaveBank["User Confirms & Saves Bank Account"]
    ConfirmSaveBank --> EnterWithdrawAmount
    
    ChooseBank -- Yes --> SelectSavedBank["User Selects Verified Destination Account"]
    SelectSavedBank --> EnterWithdrawAmount["Enter Withdrawal Amount (₦)"]
    
    EnterWithdrawAmount --> CheckAmountValid{"₦2,000 <= Amount <= Available Balance?"}
    CheckAmountValid -- No --> AmountErr["Display Validation Error (Exceeds Available Funds)"]
    AmountErr --> EnterWithdrawAmount
    
    CheckAmountValid -- Yes --> SecurityChallenge["Prompt User Password or 2FA OTP"]
    SecurityChallenge --> VerifyAuth{"2FA / Password Correct?"}
    VerifyAuth -- No --> AuthFail["Alert: 'Invalid credentials. Withdrawal cancelled.'"]
    
    VerifyAuth -- Yes --> LockFunds["Move Amount from 'Available' to 'Reserved for Payout'"]
    LockFunds --> CheckThreshold{"Amount >= ₦250,000 or Suspicious Activity Flag?"}
    
    CheckThreshold -- Yes --> QueueAdmin["Status: PENDING_ADMIN_REVIEW. Dispatched to Finance Queue"]
    QueueAdmin --> NotifyPending["Notify User: 'Withdrawal under review (SLA: 2 hours)'"]
    NotifyPending --> EndPending(["End"])
    
    CheckThreshold -- No --> DispatchPayout["Dispatch Automated NIP Transfer via Paystack Transfer API"]
    DispatchPayout --> BankResponse{"Bank Transfer Result"}
    
    BankResponse -- "Failed / Reversed" --> UnlockFunds["Atomic Rollback: Return Reserved Funds to Available Balance"]
    UnlockFunds --> AlertFailed["Alert User: 'Transfer failed by receiving bank. Balance restored.'"]
    
    BankResponse -- "Success" --> FinalizeLedger["Atomic Debit: Record 'WITHDRAWAL_SUCCESS', Generate Transfer Receipt"]
    FinalizeLedger --> UpdateWalletUI(["Wallet Screen Displays Updated Balance & SMS Debit Sent"])
```

---

## 6. Flow 5: Split Payment Checkout Flow

```mermaid
flowchart TD
    StartSplit(["Checkout: Service Total = Total_Amount"]) --> ReadBalance["Read Current Available Wallet Balance (B_wallet)"]
    ReadBalance --> BalanceCondition{"Is 0 < B_wallet < Total_Amount?"}
    
    BalanceCondition -- No --> NormalFlow["Direct to Standard Full Wallet OR Full Gateway Checkout"]
    
    BalanceCondition -- Yes --> DisplaySplitPrompt["Display Split Option: 'Use ₦B_wallet from Wallet + Pay ₦Remaining via Card'"]
    DisplaySplitPrompt --> UserToggleSplit{"User Chooses Split Payment?"}
    UserToggleSplit -- No --> ChooseFullGateway["Pays 100% via External Payment Gateway"]
    
    UserToggleSplit -- Yes --> ReserveWalletHold["Backend Places 10-Minute Hold on ₦B_wallet"]
    ReserveWalletHold --> CalculateDelta["Remaining_Gateway_Amount = Total_Amount - B_wallet"]
    CalculateDelta --> LaunchGatewayModal["Open Paystack Modal for Exactly ₦Remaining_Gateway_Amount"]
    
    LaunchGatewayModal --> GatewayOutcome{"Paystack Payment Outcome"}
    
    GatewayOutcome -- "Failed / User Closes Modal" --> ReleaseHold["Release Wallet Hold (₦B_wallet restored to Available)"]
    ReleaseHold --> SplitError["Alert: 'Card payment was not completed. Wallet funds have been released.'"]
    SplitError --> DisplaySplitPrompt
    
    GatewayOutcome -- "Success" --> WebhookSplit["Backend Receives Webhook for ₦Remaining_Gateway_Amount"]
    WebhookSplit --> AtomicSplitCommit["Execute Atomic Database Transaction:
    1. Deduct ₦B_wallet permanently from Wallet Ledger
    2. Record Gateway Payment for ₦Remaining_Gateway_Amount
    3. Update Reservation Status to 'CONFIRMED'
    4. Release Redis Concurrency Lock"]
    
    AtomicSplitCommit --> SplitInvoice["Generate Itemized Split Receipt:
    - Wallet Debit: ₦B_wallet
    - Gateway Card: ₦Remaining_Gateway_Amount
    - Total Paid: ₦Total_Amount"]
    SplitInvoice --> IssueSplitPass(["Display Booking Pass with Check-In QR Code"])
```

---

## 7. Flow 6: Rescheduling & Cancellation Policy Engine

```mermaid
flowchart TD
    StartAction(["User on /portal/reservations/:id"]) --> ActionChoice{"Action Selected"}
    
    ActionChoice -- "Reschedule" --> FetchPolicyR["Fetch Facility Reschedule Policy"]
    FetchPolicyR --> CheckRescheduleWindow{"Time to Slot >= 2 Hours?"}
    CheckRescheduleWindow -- No --> DenyReschedule["Alert: 'Cannot reschedule within 2 hours of booking time.'"]
    
    CheckRescheduleWindow -- Yes --> OpenCalendar["Display Available New Dates & Slots"]
    OpenCalendar --> SelectNewSlot["User Selects New Slot & Confirms Shift"]
    SelectNewSlot --> CalculateDiff{"Price Difference?"}
    CalculateDiff -- "New Slot More Expensive" --> CollectDelta["Prompt Wallet Debit for Difference ₦Delta"]
    CollectDelta --> ShiftConfirmed
    CalculateDiff -- "New Slot Less Expensive" --> RefundDelta["Credit Difference ₦Delta back to ABcube Wallet"]
    RefundDelta --> ShiftConfirmed
    CalculateDiff -- "Same Price" --> ShiftConfirmed["Release Old Slot & Lock New Slot (Status: CONFIRMED)"]
    ShiftConfirmed --> SendShiftNotice(["Send Updated Booking Pass & Notification"])
    
    ActionChoice -- "Cancel Booking" --> FetchPolicyC["Fetch Facility Cancellation Policy"]
    FetchPolicyC --> CheckCancelWindow{"Time to Booking?"}
    
    CheckCancelWindow -- ">= 6 Hours" --> FullRefund["100% Refund: Credit Total to ABcube Wallet"]
    CheckCancelWindow -- "2 to 6 Hours" --> PartialRefund["50% Refund: Credit 50% to ABcube Wallet; 50% Cancellation Fee"]
    CheckCancelWindow -- "< 2 Hours" --> NoRefund["0% Refund: Late cancellation fee 100% (No credit issued)"]
    
    FullRefund --> ExecuteCancel
    PartialRefund --> ExecuteCancel
    NoRefund --> ExecuteCancel
    
    ExecuteCancel["Atomic Cancellation Execution:
    1. Mark Reservation Status = CANCELLED
    2. Release Slot to Public Availability Inventory
    3. If Refund > 0, Credit ABcube Wallet Ledger
    4. Send Cancellation Confirmation Email & SMS"] --> EndCancel(["Cancelled Screen"])
```

---

## 8. Flow 7: Concierge On-Premise Master Dispatch & QR Check-In

```mermaid
flowchart TD
    StartScan(["Concierge at Reception Terminal (iPad)"]) --> ScanQR["Scans Guest Digital Pass QR Code"]
    ScanQR --> QueryPass["Lookup Booking ID & Decrypt Secure Token"]
    QueryPass --> PassStatus{"Pass Validity"}
    
    PassStatus -- "Invalid / Forged Token" --> ShowRedAlert["RED SCREEN: 'Invalid or Unrecognized Pass'"]
    PassStatus -- "Already Used / Completed" --> ShowUsedAlert["YELLOW SCREEN: 'Pass already checked in at 07:15 AM'"]
    PassStatus -- "Slot Time Expired / Future Date" --> ShowTimeAlert["YELLOW SCREEN: 'Booking is scheduled for Tomorrow at 08:00 AM'"]
    
    PassStatus -- "Valid & Ready" --> ShowGreenModal["GREEN SCREEN:
    - Guest: Dr. Amina Bello
    - Tier: VIP Member
    - Facility: Tennis Court 1 (Clay)
    - Slot: 07:00 - 08:00 AM (Floodlights Active)
    - Balance: ₦180,000"]
    
    ShowGreenModal --> TapCheckIn["Concierge Taps 'Confirm Check-In'"]
    TapCheckIn --> UpdateStatus["Backend Updates Status = 'IN_PROGRESS' & Records Timestamp"]
    UpdateStatus --> DispatchNotice["System Pushes Dispatch Notice to Court Attendant / Therapist Room"]
    DispatchNotice --> FinishCheckIn(["Check-In Complete in < 2 Seconds"])
```

---

## 9. User Flows Stage Sign-Off

Upon stakeholder approval of Stage 6 (Detailed User Flows), the project progresses directly to **Stage 7: Low-Fidelity Wireframes** (structural layout schematics and screen hierarchy across all 4 planes).

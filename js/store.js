// ABcube Reactive State Store & Business Logic Engine

class ABcubeStore {
  constructor() {
    this.listeners = [];
    this.init();
  }

  init() {
    const savedPersonaKey = localStorage.getItem('abcube_persona') || 'amina';
    this.currentPersonaKey = savedPersonaKey;
    this.currentUser = { ...window.ABCUBE_DATA.personas[savedPersonaKey] };

    // Initial reservations (Comprehensive real-world statuses)
    this.bookings = [
      {
        id: "ABC-2026-TNN-8941",
        facilityId: "fac_tennis",
        facilityName: "Tennis Courts (Centre Clay)",
        serviceName: "Singles Match (Floodlit)",
        date: "2026-11-28",
        time: "18:00 - 19:00",
        duration: "60 Mins",
        guests: 2,
        amount: 20000,
        amountPaid: 0,
        perkApplied: "VIP Complimentary Hour (100% discount)",
        paymentStatus: "PAID",
        status: "UPCOMING",
        qrToken: "ABC:TNN:8941:VALID",
        customerName: "Dr. Amina Bello",
        tier: "VIP_MEMBER",
        createdAt: "2026-11-24T10:00:00Z"
      },
      {
        id: "ABC-2026-SPA-4412",
        facilityId: "fac_spa",
        facilityName: "Spa & Wellness Sanctuary",
        serviceName: "Holistic Deep Tissue Recovery",
        date: "2026-11-29",
        time: "10:30 - 11:30",
        duration: "60 Mins",
        guests: 1,
        amount: 35000,
        amountPaid: 0,
        perkApplied: "VIP Complimentary Session",
        paymentStatus: "PAID",
        status: "UPCOMING",
        qrToken: "ABC:SPA:4412:VALID",
        customerName: "Dr. Amina Bello",
        tier: "VIP_MEMBER",
        createdAt: "2026-11-24T11:15:00Z"
      },
      {
        id: "ABC-2026-DIN-2104",
        facilityId: "fac_dining",
        facilityName: "Restaurant & Fine Dining",
        serviceName: "Chef's Table Tasting Dinner",
        date: "2026-11-20",
        time: "19:00 - 21:00",
        duration: "120 Mins",
        guests: 4,
        amount: 45000,
        amountPaid: 45000,
        perkApplied: "VIP Instant Priority Reservation",
        paymentStatus: "PAID",
        status: "COMPLETED",
        qrToken: "ABC:DIN:2104:USED",
        customerName: "Dr. Amina Bello",
        tier: "VIP_MEMBER",
        createdAt: "2026-11-18T14:30:00Z"
      },
      {
        id: "ABC-2026-FTB-3108",
        facilityId: "fac_football",
        facilityName: "Football Courts (Pitch 1)",
        serviceName: "Friendly Match 7-a-side",
        date: "2026-12-02",
        time: "17:00 - 18:30",
        duration: "90 Mins",
        guests: 14,
        amount: 60000,
        amountPaid: 0,
        perkApplied: "Corporate Team Hold",
        paymentStatus: "PENDING_CONFIRMATION",
        status: "PENDING",
        qrToken: "ABC:FTB:3108:PENDING",
        customerName: "Dr. Amina Bello",
        tier: "VIP_MEMBER",
        createdAt: "2026-11-25T16:20:00Z"
      },
      {
        id: "ABC-2026-GYM-1980",
        facilityId: "fac_gym",
        facilityName: "Gym & Fitness Suite",
        serviceName: "Reformer Pilates Morning Studio",
        date: "2026-11-15",
        time: "07:30 - 08:30",
        duration: "60 Mins",
        guests: 1,
        amount: 15000,
        amountPaid: 15000,
        perkApplied: "Member Booking",
        paymentStatus: "REFUNDED",
        status: "CANCELLED",
        qrToken: "ABC:GYM:1980:CANCELLED",
        customerName: "Dr. Amina Bello",
        tier: "VIP_MEMBER",
        createdAt: "2026-11-12T09:00:00Z"
      }
    ];

    // Initial User Subscriptions (Facility-specific access)
    this.userSubscriptions = this.currentUser.activeSubscriptions ? [...this.currentUser.activeSubscriptions] : [];

    // Initial Transaction Record (Financial activity)
    this.transactions = [
      {
        id: "WLT-FND-8901",
        type: "FUNDING",
        category: "Wallet Funding",
        description: "Paystack Deposit via Debit Card ending 4012",
        amount: 100000,
        direction: "CREDIT",
        status: "SUCCESSFUL",
        paymentMethod: "Paystack Card",
        timestamp: "2026-11-24T09:30:00Z"
      },
      {
        id: "WLT-SPN-4412",
        type: "SERVICE_PAYMENT",
        category: "Restaurant & Dining",
        description: "Chef's Tasting Table #4 Reservation Deposit",
        amount: 45000,
        direction: "DEBIT",
        status: "SUCCESSFUL",
        paymentMethod: "ABcube Wallet",
        timestamp: "2026-11-21T19:45:00Z"
      },
      {
        id: "WLT-SUB-1082",
        type: "SUBSCRIPTION_PAYMENT",
        category: "Tennis Courts",
        description: "Monthly Tennis Club Subscription (30 Days)",
        amount: 180000,
        direction: "DEBIT",
        status: "SUCCESSFUL",
        paymentMethod: "ABcube Wallet",
        timestamp: "2026-11-01T08:00:00Z"
      },
      {
        id: "WLT-WTH-0092",
        type: "WITHDRAWAL",
        category: "Bank Withdrawal",
        description: "NIP Transfer to GTBank ending 4109",
        amount: 50000,
        direction: "DEBIT",
        status: "SUCCESSFUL",
        paymentMethod: "NIP Bank Rails",
        timestamp: "2026-11-18T14:20:00Z"
      }
    ];

    // Concurrency Slot Hold State
    this.activeSlotHold = null; // { facilityId, time, date, expiresAt, timerInterval }
  }

  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  notify() {
    this.listeners.forEach(cb => cb(this));
  }

  switchPersona(personaKey) {
    if (!window.ABCUBE_DATA.personas[personaKey]) return;
    this.currentPersonaKey = personaKey;
    this.currentUser = { ...window.ABCUBE_DATA.personas[personaKey] };
    this.userSubscriptions = this.currentUser.activeSubscriptions ? [...this.currentUser.activeSubscriptions] : [];
    localStorage.setItem('abcube_persona', personaKey);
    this.notify();
  }

  // 10-Minute Concurrency Slot Locking Engine
  acquireSlotHold(facilityId, slotTime, selectedDate) {
    if (this.activeSlotHold && this.activeSlotHold.timerInterval) {
      clearInterval(this.activeSlotHold.timerInterval);
    }

    const holdSeconds = 600; // 10 minutes
    const expiresAt = Date.now() + (holdSeconds * 1000);

    this.activeSlotHold = {
      facilityId,
      slotTime,
      selectedDate: selectedDate || "2026-11-28",
      expiresAt,
      remainingSeconds: holdSeconds
    };

    const interval = setInterval(() => {
      if (!this.activeSlotHold) {
        clearInterval(interval);
        return;
      }
      const diff = Math.max(0, Math.floor((this.activeSlotHold.expiresAt - Date.now()) / 1000));
      this.activeSlotHold.remainingSeconds = diff;
      this.notify();

      if (diff <= 0) {
        clearInterval(interval);
        this.activeSlotHold = null;
        this.notify();
      }
    }, 1000);

    this.activeSlotHold.timerInterval = interval;
    this.notify();
    return true;
  }

  releaseSlotHold() {
    if (this.activeSlotHold && this.activeSlotHold.timerInterval) {
      clearInterval(this.activeSlotHold.timerInterval);
    }
    this.activeSlotHold = null;
    this.notify();
  }

  // Wallet Funding Action
  fundWallet(amount, method = "Paystack Card / Transfer") {
    amount = parseFloat(amount);
    if (isNaN(amount) || amount < 5000) {
      throw new Error("Minimum wallet funding is ₦5,000.");
    }
    if (amount > 2000000) {
      throw new Error("Maximum daily funding is ₦2,000,000.");
    }

    this.currentUser.walletBalance += amount;
    const trxId = "WLT-FND-" + Math.floor(100000 + Math.random() * 900000);

    this.transactions.unshift({
      id: trxId,
      type: "FUNDING",
      category: "Wallet Funding",
      description: `Instant Deposit via ${method}`,
      amount: amount,
      direction: "CREDIT",
      status: "SUCCESSFUL",
      paymentMethod: method,
      timestamp: new Date().toISOString()
    });

    this.notify();
    return { success: true, trxId, newBalance: this.currentUser.walletBalance };
  }

  // Wallet Bank Withdrawal Action
  withdrawToBank(amount, bankDetails) {
    amount = parseFloat(amount);
    if (isNaN(amount) || amount < 2000) {
      throw new Error("Minimum withdrawal amount is ₦2,000.");
    }
    if (amount > this.currentUser.walletBalance) {
      throw new Error("Insufficient available wallet funds.");
    }

    const fee = 100;
    const netPayout = amount - fee;
    this.currentUser.walletBalance -= amount;

    const trxId = "WLT-WTH-" + Math.floor(100000 + Math.random() * 900000);
    const requiresAdminReview = amount >= 250000;

    this.transactions.unshift({
      id: trxId,
      type: "WITHDRAWAL",
      category: "Bank Withdrawal",
      description: `NIP Transfer to ${bankDetails.bankName} (${bankDetails.accountNumber.slice(-4)})`,
      amount: amount,
      direction: "DEBIT",
      status: requiresAdminReview ? "PENDING_REVIEW" : "SUCCESSFUL",
      paymentMethod: "NIP Bank Rails",
      timestamp: new Date().toISOString()
    });

    this.notify();
    return {
      success: true,
      trxId,
      netPayout,
      status: requiresAdminReview ? "PENDING_REVIEW" : "SUCCESSFUL",
      newBalance: this.currentUser.walletBalance
    };
  }

  // Purchase Daily, Weekly, or Monthly Facility Subscription
  purchaseSubscription(facilitySlug, subType, startDate, paymentChoice, splitWalletAmount = 0) {
    const facility = window.ABCUBE_DATA.facilities.find(f => f.slug === facilitySlug);
    if (!facility) throw new Error("Facility not found.");

    const subPlan = facility.subscriptions && facility.subscriptions[subType];
    if (!subPlan) throw new Error("Subscription package not found.");

    const cost = subPlan.price;

    // Process payment
    if (paymentChoice === "WALLET") {
      if (this.currentUser.walletBalance < cost) {
        throw new Error("Insufficient wallet balance for this subscription.");
      }
      this.currentUser.walletBalance -= cost;
      this.transactions.unshift({
        id: "WLT-SUB-" + Math.floor(100000 + Math.random() * 900000),
        type: "SUBSCRIPTION_PAYMENT",
        category: facility.name,
        description: `${facility.name} — ${subPlan.title} (${subPlan.period})`,
        amount: cost,
        direction: "DEBIT",
        status: "SUCCESSFUL",
        paymentMethod: "ABcube Wallet",
        timestamp: new Date().toISOString()
      });
    } else if (paymentChoice === "SPLIT") {
      splitWalletAmount = parseFloat(splitWalletAmount);
      const cardPortion = cost - splitWalletAmount;
      if (this.currentUser.walletBalance < splitWalletAmount) {
        throw new Error("Insufficient wallet balance for split portion.");
      }
      this.currentUser.walletBalance -= splitWalletAmount;
      this.transactions.unshift({
        id: "WLT-SPLIT-" + Math.floor(100000 + Math.random() * 900000),
        type: "SUBSCRIPTION_PAYMENT",
        category: facility.name,
        description: `Split: ₦${splitWalletAmount.toLocaleString()} Wallet + ₦${cardPortion.toLocaleString()} Card for ${subPlan.title}`,
        amount: splitWalletAmount,
        direction: "DEBIT",
        status: "SUCCESSFUL",
        paymentMethod: "Split Payment",
        timestamp: new Date().toISOString()
      });
    } else {
      // Gateway full payment
      this.transactions.unshift({
        id: "WLT-GTW-" + Math.floor(100000 + Math.random() * 900000),
        type: "SUBSCRIPTION_PAYMENT",
        category: facility.name,
        description: `${facility.name} — ${subPlan.title} via Paystack`,
        amount: cost,
        direction: "DEBIT",
        status: "SUCCESSFUL",
        paymentMethod: "Paystack Gateway",
        timestamp: new Date().toISOString()
      });
    }

    // Calculate expiry date from start date
    const start = new Date(startDate || Date.now());
    const expiry = new Date(start);
    expiry.setDate(expiry.getDate() + subPlan.durationDays);

    const newSub = {
      id: "SUB-ACT-" + Math.floor(1000 + Math.random() * 9000),
      facilityId: facility.id,
      facilityName: facility.name,
      type: subPlan.title,
      period: subPlan.period,
      durationDays: subPlan.durationDays,
      startDate: start.toISOString().split('T')[0],
      expiryDate: expiry.toISOString().split('T')[0],
      status: "ACTIVE",
      benefits: [...subPlan.benefits],
      sessionsRemaining: subType === 'daily' ? 1 : subType === 'weekly' ? 5 : 12
    };

    this.userSubscriptions.unshift(newSub);
    this.notify();
    return newSub;
  }

  // Booking Execution with Auto-Perks, Subscription Benefits & Split-Payment
  createBooking(facilitySlug, slotTime, selectedDate, paymentChoice, splitWalletAmount = 0) {
    const facility = window.ABCUBE_DATA.facilities.find(f => f.slug === facilitySlug);
    if (!facility) throw new Error("Facility not found.");

    const isPeak = slotTime.toLowerCase().includes("peak") || slotTime.includes("17:") || slotTime.includes("18:") || slotTime.includes("19:") || slotTime.includes("20:");
    const baseRate = isPeak ? facility.pricing.nonMemberPeak : facility.pricing.nonMemberStandard;

    let discount = 0;
    let perkText = "Standard Non-Member Rate";
    let isComplimentary = false;

    // 1. Check for Active Facility Subscriptions first
    const activeSub = this.userSubscriptions.find(s => s.facilityId === facility.id && s.status === "ACTIVE" && s.sessionsRemaining > 0);
    if (activeSub) {
      isComplimentary = true;
      activeSub.sessionsRemaining -= 1;
      perkText = `Covered by ${activeSub.type} (${activeSub.sessionsRemaining} sessions remaining)`;
    } 
    // 2. Otherwise check Club Membership Perks
    else if (this.currentUser.role === "VIP_MEMBER") {
      if ((facilitySlug === "tennis" || facilitySlug === "football") && this.currentUser.entitlements.tennisHours > 0) {
        isComplimentary = true;
        this.currentUser.entitlements.tennisHours -= 1;
        perkText = "VIP Complimentary Hour (1 credit applied)";
      } else if (facilitySlug === "spa" && this.currentUser.entitlements.spaCredits > 0) {
        isComplimentary = true;
        this.currentUser.entitlements.spaCredits -= 1;
        perkText = "VIP Complimentary Spa Session";
      } else {
        discount = baseRate * (facility.pricing.vipDiscount || 0.25);
        perkText = "VIP Member 25-30% Discount Applied";
      }
    } else if (this.currentUser.role === "PREMIUM_MEMBER") {
      discount = baseRate * (facility.pricing.premiumDiscount || 0.20);
      perkText = "Premium Member 20% Discount";
    }

    const finalAmount = isComplimentary ? 0 : (baseRate - discount);

    // Payment deduction
    if (finalAmount > 0) {
      if (paymentChoice === "WALLET") {
        if (this.currentUser.walletBalance < finalAmount) {
          throw new Error("Insufficient wallet balance for this booking.");
        }
        this.currentUser.walletBalance -= finalAmount;
        this.transactions.unshift({
          id: "WLT-PAY-" + Math.floor(100000 + Math.random() * 900000),
          type: "SERVICE_PAYMENT",
          category: facility.name,
          description: `${facility.name} (${selectedDate} • ${slotTime})`,
          amount: finalAmount,
          direction: "DEBIT",
          status: "SUCCESSFUL",
          paymentMethod: "ABcube Wallet",
          timestamp: new Date().toISOString()
        });
      } else if (paymentChoice === "SPLIT") {
        splitWalletAmount = parseFloat(splitWalletAmount);
        const cardPortion = finalAmount - splitWalletAmount;
        if (this.currentUser.walletBalance < splitWalletAmount) {
          throw new Error("Insufficient wallet balance for the split portion.");
        }
        this.currentUser.walletBalance -= splitWalletAmount;
        this.transactions.unshift({
          id: "WLT-SPLIT-" + Math.floor(100000 + Math.random() * 900000),
          type: "SPLIT_PAYMENT",
          category: facility.name,
          description: `Split: ₦${splitWalletAmount.toLocaleString()} Wallet + ₦${cardPortion.toLocaleString()} Card for ${facility.name}`,
          amount: splitWalletAmount,
          direction: "DEBIT",
          status: "SUCCESSFUL",
          paymentMethod: "Split Payment",
          timestamp: new Date().toISOString()
        });
      }
    }

    const bookingId = "ABC-2026-" + facilitySlug.slice(0, 3).toUpperCase() + "-" + Math.floor(1000 + Math.random() * 9000);
    const newBooking = {
      id: bookingId,
      facilityId: facility.id,
      facilityName: facility.name,
      serviceName: `${facility.name} Reserved Session`,
      date: selectedDate || "2026-11-28",
      time: slotTime,
      duration: facility.duration || "60 Mins",
      guests: 2,
      amount: baseRate,
      amountPaid: finalAmount,
      paymentStatus: finalAmount === 0 ? "PAID (PERK)" : "PAID",
      perkApplied: perkText,
      status: "UPCOMING",
      qrToken: `ABC:${facilitySlug.toUpperCase()}:${bookingId.split('-').pop()}:VALID`,
      customerName: this.currentUser.name,
      tier: this.currentUser.role,
      createdAt: new Date().toISOString()
    };

    this.bookings.unshift(newBooking);
    this.releaseSlotHold();
    this.notify();
    return newBooking;
  }

  // Reschedule Booking
  rescheduleBooking(bookingId, newDate, newSlotTime) {
    const booking = this.bookings.find(b => b.id === bookingId);
    if (!booking) throw new Error("Reservation not found.");
    booking.date = newDate || booking.date;
    booking.time = newSlotTime || booking.time;
    booking.status = "UPCOMING";
    this.notify();
    return booking;
  }

  // Cancel Booking & Automated Policy Refund
  cancelBooking(bookingId) {
    const booking = this.bookings.find(b => b.id === bookingId);
    if (!booking) throw new Error("Reservation not found.");

    booking.status = "CANCELLED";
    // 100% refund policy if cancelled > 6h
    if (booking.amountPaid > 0) {
      const refundAmount = booking.amountPaid;
      this.currentUser.walletBalance += refundAmount;
      this.transactions.unshift({
        id: "WLT-RFD-" + Math.floor(100000 + Math.random() * 900000),
        type: "REFUND",
        category: "Reservation Refund",
        description: `Automated Refund for Cancelled ${booking.facilityName} (${booking.id})`,
        amount: refundAmount,
        direction: "CREDIT",
        status: "SUCCESSFUL",
        paymentMethod: "Wallet Credit",
        timestamp: new Date().toISOString()
      });
    } else if (booking.perkApplied.includes("Complimentary")) {
      // Restore entitlement
      if (booking.facilityId === "fac_tennis" || booking.facilityId === "fac_football") {
        this.currentUser.entitlements.tennisHours = (this.currentUser.entitlements.tennisHours || 0) + 1;
      } else if (booking.facilityId === "fac_spa") {
        this.currentUser.entitlements.spaCredits = (this.currentUser.entitlements.spaCredits || 0) + 1;
      }
    }

    this.notify();
    return { success: true, booking };
  }

  // Concierge Front-Desk Check-In Pass Verification
  checkInGuest(qrToken) {
    const booking = this.bookings.find(b => b.qrToken === qrToken);
    if (!booking) {
      return { success: false, reason: "INVALID_PASS", message: "Pass not found or forged." };
    }
    if (booking.status === "COMPLETED") {
      return { success: false, reason: "ALREADY_CHECKED_IN", message: "Guest already checked in and completed." };
    }
    if (booking.status === "CANCELLED") {
      return { success: false, reason: "CANCELLED", message: "This reservation was previously cancelled." };
    }

    booking.status = "COMPLETED";
    booking.checkedInAt = new Date().toISOString();
    this.notify();
    return { success: true, booking };
  }
}

window.abcubeStore = new ABcubeStore();

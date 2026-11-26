// ABcube Platform Initial Mock Data & Facility Specifications

window.ABCUBE_DATA = {
  // Flagship Club Building Image for Welcome Landing Page (Temporary Concept Placeholder)
  clubBuildingImage: "assets/images/building-placeholder.svg",
  clubBuildingRemoteImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
  buildingPlaceholderNotice: "Temporary Concept Placeholder: Official ABcube Clubhouse Architecture",

  facilities: [
    {
      id: "fac_tennis",
      slug: "tennis",
      category: "ATHLETICS & SPORTS",
      name: "Tennis Courts",
      heroImage: "assets/images/tennis-court.svg",
      remoteHeroImage: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1530915536485-61bbcead2c58?auto=format&fit=crop&w=800&q=80"
      ],
      shortDesc: "Two championship red clay courts and two hard decoturf courts equipped with 500-lux tournament floodlights.",
      duration: "60 Mins / Session",
      specifications: [
        { label: "Courts", value: "2 Roland Garros Red Clay • 2 Decoturf Hard Courts" },
        { label: "Lighting", value: "500-Lux LED Tournament Match Floodlights" },
        { label: "Coaching", value: "Certified ITF Instructors & High-Performance Drills" },
        { label: "Amenities", value: "Racket Rental, Ball-boy Service & Cold Plunge Baths" }
      ],
      pricing: {
        nonMemberStandard: 15000,
        nonMemberPeak: 20000,
        essentialDiscount: 0.10,
        premiumDiscount: 0.25,
        vipFreeHours: 4,
        vipDiscount: 0.30
      },
      subscriptions: {
        daily: {
          id: "sub_tennis_daily",
          title: "Daily Court Pass",
          price: 15000,
          period: "1 Day",
          durationDays: 1,
          badge: "DROP-IN ACCESS",
          benefits: [
            "Access to 1 confirmed 60-min court session",
            "Complimentary racket rental & tournament balls",
            "Full access to tennis locker room & cold plunge"
          ]
        },
        weekly: {
          id: "sub_tennis_weekly",
          title: "Weekly Tennis Pass",
          price: 65000,
          period: "7 Days",
          durationDays: 7,
          badge: "MOST POPULAR",
          benefits: [
            "Up to 5 court sessions over 7 days",
            "Priority 48-hour advance booking window",
            "1 complimentary ball-boy service session",
            "10% discount at the pro-shop & stringing service"
          ]
        },
        monthly: {
          id: "sub_tennis_monthly",
          title: "Monthly Tennis Club",
          price: 180000,
          period: "30 Days",
          durationDays: 30,
          badge: "UNLIMITED VALUE",
          benefits: [
            "Unlimited off-peak court reservations",
            "8 floodlit evening peak hours included",
            "2 masterclass drill sessions with ITF coach",
            "Guaranteed court reservation hold on weekends"
          ]
        }
      },
      slots: [
        { time: "06:00 - 07:00", isPeak: false, isBooked: false },
        { time: "07:00 - 08:00", isPeak: false, isBooked: true },
        { time: "08:00 - 09:00", isPeak: false, isBooked: false },
        { time: "09:00 - 10:00", isPeak: false, isBooked: false },
        { time: "16:00 - 17:00", isPeak: false, isBooked: false },
        { time: "17:00 - 18:00", isPeak: true,  isBooked: false },
        { time: "18:00 - 19:00", isPeak: true,  isBooked: false },
        { time: "19:00 - 20:00", isPeak: true,  isBooked: true },
        { time: "20:00 - 21:00", isPeak: true,  isBooked: false }
      ]
    },
    {
      id: "fac_spa",
      slug: "spa",
      category: "WELLNESS & RECOVERY",
      name: "Spa & Wellness Sanctuary",
      heroImage: "assets/images/spa-wellness.svg",
      remoteHeroImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1512290900672-1f55b9e0743b?auto=format&fit=crop&w=800&q=80"
      ],
      shortDesc: "Holistic treatments, deep-tissue therapy, hydrotherapy plunge pools, and organic bespoke facial treatments.",
      duration: "60-90 Mins / Treatment",
      specifications: [
        { label: "Suites", value: "6 Private Acoustically-Isolated Therapy Rooms" },
        { label: "Hydrotherapy", value: "Contrast Therapy, Hot Springs & Cold Plunge Pool" },
        { label: "Therapists", value: "Licensed International Holistic Practitioners" },
        { label: "Products", value: "Organic Botanicals, Essential Oils & Sea Minerals" }
      ],
      pricing: {
        nonMemberStandard: 35000,
        nonMemberPeak: 45000,
        essentialDiscount: 0.10,
        premiumFreeSessions: 2,
        vipFreeSessions: 4,
        vipDiscount: 0.25
      },
      subscriptions: {
        daily: {
          id: "sub_spa_daily",
          title: "Day Wellness Pass",
          price: 40000,
          period: "1 Day",
          durationDays: 1,
          badge: "THERMAL RETREAT",
          benefits: [
            "Full day hydrotherapy plunge pool & sauna access",
            "1 signature 45-min neck, back & shoulder massage",
            "Herbal antioxidant infusion tea ceremony"
          ]
        },
        weekly: {
          id: "sub_spa_weekly",
          title: "Weekly Rejuvenation Pass",
          price: 140000,
          period: "7 Days",
          durationDays: 7,
          badge: "HOLISTIC RESTORE",
          benefits: [
            "7-Day unlimited thermal suite & steam bath access",
            "2 full 60-min customized holistic massages of choice",
            "1 bespoke botanical facial hydration treatment",
            "Complimentary wellness consultation & robe set"
          ]
        },
        monthly: {
          id: "sub_spa_monthly",
          title: "Monthly Spa Sanctuary Club",
          price: 350000,
          period: "30 Days",
          durationDays: 30,
          badge: "PREMIUM RECOVERY",
          benefits: [
            "Unlimited hydrotherapy, contrast baths & sauna access",
            "4 full 90-min signature deep-tissue or stone treatments",
            "2 advanced microdermabrasion botanical facials",
            "15% discount on all take-home organic skincare products"
          ]
        }
      },
      slots: [
        { time: "09:00 - 10:00", isPeak: false, isBooked: false },
        { time: "10:30 - 11:30", isPeak: false, isBooked: false },
        { time: "12:00 - 13:00", isPeak: false, isBooked: true },
        { time: "14:00 - 15:00", isPeak: false, isBooked: false },
        { time: "15:30 - 16:30", isPeak: true,  isBooked: false },
        { time: "17:00 - 18:00", isPeak: true,  isBooked: false },
        { time: "18:30 - 19:30", isPeak: true,  isBooked: false }
      ]
    },
    {
      id: "fac_football",
      slug: "football",
      category: "ATHLETICS & SPORTS",
      name: "Football Courts",
      heroImage: "assets/images/football-pitch.svg",
      remoteHeroImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=800&q=80"
      ],
      shortDesc: "Floodlit 5-a-side and 7-a-side astro-turf pitches engineered for corporate squads, friendly leagues, and weekend matches.",
      duration: "90 Mins / Match",
      specifications: [
        { label: "Pitches", value: "Pitch 1 (5-a-side) • Pitch 2 (7-a-side)" },
        { label: "Surface", value: "FIFA-Grade Monofilament Shock-Absorbing Turf" },
        { label: "Floodlights", value: "450-Lux Night Visibility LED Arrays" },
        { label: "Squad Amenities", value: "Referee Assistance, Bibs, Match Balls & Showers" }
      ],
      pricing: {
        nonMemberStandard: 45000,
        nonMemberPeak: 60000,
        essentialDiscount: 0.10,
        premiumDiscount: 0.20,
        vipFreeHours: 4,
        vipDiscount: 0.30
      },
      subscriptions: {
        daily: {
          id: "sub_football_daily",
          title: "Daily Match Slot",
          price: 50000,
          period: "1 Day",
          durationDays: 1,
          badge: "SQUAD PASS",
          benefits: [
            "1 confirmed 90-min pitch slot (up to 14 players)",
            "FIFA-standard match balls and team bibs provided",
            "Access to team locker rooms and shower suites"
          ]
        },
        weekly: {
          id: "sub_football_weekly",
          title: "Weekly Squad Pass",
          price: 180000,
          period: "7 Days",
          durationDays: 7,
          badge: "LEAGUE REPUTATION",
          benefits: [
            "Up to 3 confirmed 90-min pitch slots per week",
            "Certified referee coordination for friendly matches",
            "Dedicated team equipment locker for the week",
            "Cold isotonic hydration cooler per session"
          ]
        },
        monthly: {
          id: "sub_football_monthly",
          title: "Monthly League Residency",
          price: 45000,
          period: "30 Days",
          durationDays: 30,
          badge: "SQUAD MASTERY",
          benefits: [
            "8 prime-time 90-min floodlit pitch reservations",
            "Guaranteed weekend slot reservation hold",
            "Official match stats and automated tournament tracking",
            "Complimentary post-match sports bar table reservation"
          ]
        }
      },
      slots: [
        { time: "07:00 - 08:30", isPeak: false, isBooked: false },
        { time: "08:30 - 10:00", isPeak: false, isBooked: true },
        { time: "17:00 - 18:30", isPeak: true,  isBooked: false },
        { time: "18:30 - 20:00", isPeak: true,  isBooked: false },
        { time: "20:00 - 21:30", isPeak: true,  isBooked: false }
      ]
    },
    {
      id: "fac_gym",
      slug: "gym",
      category: "FITNESS & PERFORMANCE",
      name: "Gym & Fitness Suite",
      heroImage: "assets/images/gym-fitness.svg",
      remoteHeroImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80"
      ],
      shortDesc: "1,200m² training floor featuring biomechanic strength equipment, Olympic lifting platforms, and boutique group fitness studios.",
      duration: "Flexible Floor Access / 60 Min Class",
      specifications: [
        { label: "Equipment", value: "Eleiko Olympic Plates, Technogym Pure Strength, Woodway" },
        { label: "Studios", value: "Reformer Pilates, Boxing Ring, HIIT Studio" },
        { label: "Trainers", value: "Elite Certified Strength & Conditioning Coaches" },
        { label: "Recovery", value: "Infrared Saunas, Cryotherapy & Normatec Boots" }
      ],
      pricing: {
        nonMemberStandard: 12000,
        nonMemberPeak: 15000,
        essentialDiscount: 1.0,
        premiumDiscount: 1.0,
        vipDiscount: 1.0
      },
      subscriptions: {
        daily: {
          id: "sub_gym_daily",
          title: "Daily Fitness Pass",
          price: 10000,
          period: "1 Day",
          durationDays: 1,
          badge: "DAY PASS",
          benefits: [
            "Full-day access to 1,200m² training floor & free weights",
            "Towel, locker service & sauna recovery suite access",
            "Access to post-workout protein shake bar"
          ]
        },
        weekly: {
          id: "sub_gym_weekly",
          title: "Weekly Workout Pass",
          price: 35000,
          period: "7 Days",
          durationDays: 7,
          badge: "DYNAMIC WEEK",
          benefits: [
            "7-Day unlimited access to gym floor and cardio suite",
            "2 boutique group classes included (Pilates, HIIT, or Boxing)",
            "1 InBody 770 biometric body composition scan",
            "Recovery lounge access (Infrared sauna & compression)"
          ]
        },
        monthly: {
          id: "sub_gym_monthly",
          title: "Monthly Athlete Pass",
          price: 95000,
          period: "30 Days",
          durationDays: 30,
          badge: "BEST VALUE",
          benefits: [
            "30-Day unlimited gym floor and bio-recovery floor access",
            "Unlimited boutique studio classes (Reformer Pilates included)",
            "1 private 1-on-1 personal training assessment session",
            "Complimentary gym laundry and dedicated day-locker"
          ]
        }
      },
      slots: [
        { time: "06:00 - 07:30", isPeak: false, isBooked: false },
        { time: "07:30 - 09:00", isPeak: true,  isBooked: false },
        { time: "17:00 - 18:30", isPeak: true,  isBooked: false },
        { time: "18:30 - 20:00", isPeak: true,  isBooked: false }
      ]
    },
    {
      id: "fac_dining",
      slug: "dining",
      category: "CULINARY & GASTRONOMY",
      name: "Restaurant & Fine Dining",
      heroImage: "assets/images/restaurant-dining.svg",
      remoteHeroImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
      ],
      shortDesc: "Exquisite culinary artistry combining contemporary West African flavors with international haute cuisine.",
      duration: "120 Mins / Table Reservation",
      specifications: [
        { label: "Capacity", value: "Main Dining Room (80 seats) • Chef's Table (12 seats)" },
        { label: "Cuisine", value: "Contemporary Afro-Fusion, Dry-Aged Steaks, Seafood" },
        { label: "Wine", value: "Sommelier-Curated International Cellar" },
        { label: "Private Rooms", value: "Executive Boardroom Dining with Dedicated Butler" }
      ],
      pricing: {
        nonMemberStandard: 10000,
        nonMemberPeak: 15000,
        essentialDiscount: 0.10,
        premiumDiscount: 0.15,
        vipDiscount: 0.20
      },
      subscriptions: {
        daily: {
          id: "sub_dining_daily",
          title: "Daily Gourmet Credit Pass",
          price: 15000,
          period: "1 Day",
          durationDays: 1,
          badge: "TABLE PRIORITY",
          benefits: [
            "Guaranteed priority table reservation (zero waiting)",
            "100% of ₦15,000 applied as dining credit to your bill",
            "Complimentary chef's signature amuse-bouche upon arrival"
          ]
        },
        weekly: {
          id: "sub_dining_weekly",
          title: "Weekly Connoisseur Pass",
          price: 60000,
          period: "7 Days",
          durationDays: 7,
          badge: "CULINARY TASTING",
          benefits: [
            "Priority reservations for lunch & dinner all 7 days",
            "₦60,000 credit pre-loaded for dining & beverage spending",
            "Sommelier-selected reserve wine pairing discount (15%)",
            "Executive private dining room access waiver"
          ]
        },
        monthly: {
          id: "sub_dining_monthly",
          title: "Monthly Dining Club",
          price: 200000,
          period: "30 Days",
          durationDays: 30,
          badge: "EPICUREAN CLUB",
          benefits: [
            "Instant priority table bookings for all 30 days",
            "₦200,000 credited to dining ledger balance",
            "VIP invitation to monthly private Chef's Table Tasting Gala",
            "Private wine cellar locker for your personal vintage bottles"
          ]
        }
      },
      slots: [
        { time: "12:30 - 14:30", isPeak: false, isBooked: false },
        { time: "18:00 - 20:00", isPeak: true,  isBooked: false },
        { time: "20:00 - 22:00", isPeak: true,  isBooked: false }
      ]
    },
    {
      id: "fac_lounge",
      slug: "lounge",
      category: "SOCIAL & NIGHTLIFE",
      name: "Bar & Executive Lounge",
      heroImage: "assets/images/bar-lounge.svg",
      remoteHeroImage: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=800&q=80"
      ],
      shortDesc: "Intimate speakeasy atmosphere with bespoke mixology, vintage cognacs, VIP velvet booths, and live acoustic weekend sets.",
      duration: "150 Mins / Seating",
      specifications: [
        { label: "Seating", value: "Mahogany Bar, 8 Private VIP Velvet Booths, Cigar Terrace" },
        { label: "Mixology", value: "Artisanal Botanical Infusions & Rare Single Malts" },
        { label: "Sound", value: "Acoustic Warmth, Vinyl Jazz & Soul Residencies" },
        { label: "Access", value: "Member Priority • Non-Member Guest Minimum Spend" }
      ],
      pricing: {
        nonMemberStandard: 20000,
        nonMemberPeak: 30000,
        essentialDiscount: 0.10,
        premiumDiscount: 0.15,
        vipDiscount: 0.25
      },
      subscriptions: {
        daily: {
          id: "sub_lounge_daily",
          title: "Daily Lounge Tab Pass",
          price: 20000,
          period: "1 Day",
          durationDays: 1,
          badge: "BAR ENTRY",
          benefits: [
            "Guaranteed lounge or bar counter seating reservation",
            "100% of ₦20,000 applied as cocktail/beverage credit",
            "Artisanal botanical bar snack pairing included"
          ]
        },
        weekly: {
          id: "sub_lounge_weekly",
          title: "Weekly VIP Booth Pass",
          price: 80000,
          period: "7 Days",
          durationDays: 7,
          badge: "WEEKEND SOCIAL",
          benefits: [
            "Priority VIP velvet booth reservations (up to 4 guests)",
            "₦80,000 pre-loaded beverage credit for the week",
            "Reserved seating during live Friday & Saturday acoustic sets",
            "Dedicated mixologist table-side service"
          ]
        },
        monthly: {
          id: "sub_lounge_monthly",
          title: "Monthly Spirits & Cigar Circle",
          price: 250000,
          period: "30 Days",
          durationDays: 30,
          badge: "EXCLUSIVE ACCESS",
          benefits: [
            "30-Day unlimited priority VIP booth & terrace reservations",
            "₦250,000 beverage tab credit on your account",
            "Private humidor drawer & personal bottle keep service",
            "Access to monthly private single-malt and vintage cognac tastings"
          ]
        }
      },
      slots: [
        { time: "18:00 - 20:30", isPeak: false, isBooked: false },
        { time: "20:30 - 23:00", isPeak: true,  isBooked: false },
        { time: "23:00 - 02:00", isPeak: true,  isBooked: false }
      ]
    }
  ],

  membershipTiers: [
    {
      id: "tier_essential",
      name: "Essential Membership",
      priceAnnual: 450000,
      priceMonthly: 45000,
      description: "Foundational wellness and fitness access with member-preferred booking privileges across all facilities.",
      features: [
        "Unlimited Gym & High-Performance Floor Access",
        "10% Discount across Tennis, Football & Spa Services",
        "Standard Dining & Lounge Reservations",
        "2% Cash-back into ABcube Digital Wallet on all club spend",
        "2 Complimentary Guest Passes per Quarter",
        "Digital Membership ID Card"
      ]
    },
    {
      id: "tier_premium",
      name: "Premium Membership",
      priceAnnual: 750000,
      priceMonthly: 75000,
      description: "Enhanced holistic lifestyle package with complimentary spa credits and preferred court slots.",
      features: [
        "Unlimited Gym Floor + All Boutique Fitness Classes",
        "2 Complimentary Spa & Recovery Sessions per Month",
        "20% Discount on Tennis & Football Court Bookings",
        "24-Hour Advance Priority Table Reservations",
        "5% Cash-back into ABcube Digital Wallet on all spend",
        "6 Complimentary Guest Passes per Quarter",
        "Priority Valet & Concierge Messaging"
      ]
    },
    {
      id: "tier_vip",
      name: "VIP Membership",
      priceAnnual: 1200000,
      priceMonthly: 120000,
      popular: true,
      description: "Our hallmark all-inclusive luxury privilege tier designed for discerning executives and lifestyle leaders.",
      features: [
        "All-Inclusive Gym, Bio-Recovery & Reformer Pilates",
        "4 Complimentary Spa Sessions per Month",
        "4 Complimentary Tennis / Football Hours per Month",
        "Instant VIP Table Reservation in Restaurant & Lounge",
        "8% Cash-back into ABcube Digital Wallet on all club spend",
        "12 Complimentary Guest Passes per Quarter",
        "24/7 Dedicated Butler Concierge & Valet Access",
        "Access to Private Wine Cellar & VIP Booths"
      ]
    },
    {
      id: "tier_family",
      name: "Family Membership",
      priceAnnual: 2200000,
      priceMonthly: 220000,
      description: "Comprehensive recreation and wellness coverage for primary member, spouse, and up to 3 children under 18.",
      features: [
        "Full Facility Access for 2 Adults & Up to 3 Dependents",
        "4 Family Spa Treatments per Month",
        "6 Free Tennis or Football Pitch Hours per Month",
        "Junior Academy Clinics & Coaching Discounts (25%)",
        "Shared Family Digital Wallet with Sub-Account Limits",
        "16 Guest Passes per Quarter",
        "Reserved Family Dining Tables on Weekends"
      ]
    },
    {
      id: "tier_corporate",
      name: "Corporate Executive",
      priceAnnual: 5000000,
      priceMonthly: 500000,
      description: "Tailored executive health, athletic and entertainment packages for corporate leadership teams.",
      features: [
        "Passports for 10 Corporate Executives",
        "Corporate Wellness Days & Dedicated Pitch Tournaments",
        "Itemized Monthly Tax Invoicing & NDPR Compliance",
        "Corporate Entertainment Tab with Custom Float Limits",
        "Executive Boardroom Private Dining Reservations",
        "Dedicated Corporate Account Manager"
      ]
    }
  ],

  personas: {
    amina: {
      id: "usr_amina",
      name: "Dr. Amina Bello",
      email: "amina.bello@lagosmed.ng",
      phone: "+234 803 555 4109",
      role: "VIP_MEMBER",
      roleTitle: "VIP Active Member",
      memberNumber: "ABC-VIP-0042",
      validUntil: "15 Nov 2027",
      walletBalance: 180000,
      pendingBalance: 0,
      entitlements: {
        spaCredits: 2,       // out of 4
        tennisHours: 3,      // out of 4
        guestPasses: 8
      },
      activeSubscriptions: [
        {
          id: "SUB-ACT-001",
          facilityId: "fac_tennis",
          facilityName: "Tennis Courts",
          type: "Monthly Tennis Club",
          startDate: "2026-11-01",
          expiryDate: "2026-12-01",
          status: "ACTIVE",
          sessionsRemaining: 6
        }
      ],
      savedBanks: [
        { bankName: "Guaranty Trust Bank (GTBank)", accountNumber: "0128844109", accountName: "AMINA BELLO", isDefault: true },
        { bankName: "Zenith Bank Plc", accountNumber: "2009188812", accountName: "AMINA BELLO", isDefault: false }
      ]
    },
    emeka: {
      id: "usr_emeka",
      name: "Emeka Okafor",
      email: "emeka.okafor@fintech.ng",
      phone: "+234 812 777 9921",
      role: "GUEST",
      roleTitle: "Non-Member Guest",
      memberNumber: "NON-MEMBER",
      validUntil: "N/A",
      walletBalance: 35000,
      pendingBalance: 0,
      entitlements: {
        spaCredits: 0,
        tennisHours: 0,
        guestPasses: 0
      },
      activeSubscriptions: [],
      savedBanks: [
        { bankName: "Access Bank Plc", accountNumber: "0019283741", accountName: "EMEKA OKAFOR", isDefault: true }
      ]
    },
    segun: {
      id: "usr_segun",
      name: "Segun Adeleke",
      email: "segun.adeleke@abcube.club",
      phone: "+234 802 111 8844",
      role: "CONCIERGE_ADMIN",
      roleTitle: "Concierge & Operations Lead",
      memberNumber: "STAFF-OPS-007",
      walletBalance: 0,
      pendingBalance: 0,
      entitlements: {},
      activeSubscriptions: []
    },
    chidi: {
      id: "usr_chidi",
      name: "Chidi Nnamdi",
      email: "chidi.nnamdi@abcube.club",
      phone: "+234 809 333 7711",
      role: "FINANCE_ADMIN",
      roleTitle: "Head of Finance & Wallet Admin",
      memberNumber: "STAFF-FIN-002",
      walletBalance: 0,
      pendingBalance: 0,
      entitlements: {},
      activeSubscriptions: []
    }
  }
};

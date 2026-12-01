// ABcube Application Controller & Interactive UI Router

document.addEventListener('DOMContentLoaded', () => {
  const store = window.abcubeStore;
  
  // Safe Storage Helper
  const safeStorage = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
    remove: (k) => { try { localStorage.removeItem(k); } catch {} }
  };

  // Authentication State: Welcome page is first screen unless already signed in
  let isAuthenticated = safeStorage.get('abcube_auth') === 'true';
  let currentView = isAuthenticated ? 'home' : 'welcome';
  let currentDashboardTab = 'overview'; // 'overview', 'wallet', 'transactions', 'reservations', 'profile', 'support'
  let mobileDashMenuOpen = true;
  let selectedFacilitySlug = 'tennis';
  let activeBookingContext = null;
  let activeSubContext = null;

  // Calendar State for Booking & Subscriptions
  let calendarCurrentDate = new Date(2026, 10, 28); // Nov 2026 default
  let selectedReservationDate = "2026-11-28";
  let selectedSubStartDate = "2026-11-28";

  // Cache DOM Elements
  const appContainer = document.getElementById('app-root');
  const personaSelect = document.getElementById('persona-select');
  const navLinks = document.querySelectorAll('[data-route]');
  const userWalletPill = document.getElementById('user-wallet-pill');
  const userRoleBadge = document.getElementById('user-role-badge');
  const userNameDisplay = document.getElementById('user-name-display');
  const headerActions = document.getElementById('header-actions');
  const mainNav = document.getElementById('main-nav');

  // Modal Container Elements
  const bookingModal = document.getElementById('booking-modal');
  const subModal = document.getElementById('subscription-modal');
  const fundModal = document.getElementById('fund-modal');
  const withdrawModal = document.getElementById('withdraw-modal');
  const passModal = document.getElementById('pass-modal');
  const scannerModal = document.getElementById('scanner-modal');
  const loginModal = document.getElementById('login-modal');
  const signupModal = document.getElementById('signup-modal');

  // ==========================================
  // Router & View Rendering
  // ==========================================
  function navigate(view, params = {}) {
    // Protect account and private views from unauthenticated visitors
    if (!isAuthenticated && view !== 'welcome' && view !== 'experiences') {
      currentView = 'welcome';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
      showToast('Please sign in or create an account to access this area.');
      openLoginModal();
      return;
    }

    // Direct mapping into Central Dashboard Tabs for account features
    if (view === 'portal-wallet') {
      currentView = 'portal-dashboard';
      currentDashboardTab = 'wallet';
    } else if (view === 'portal-transactions') {
      currentView = 'portal-dashboard';
      currentDashboardTab = 'transactions';
    } else if (view === 'portal-bookings') {
      currentView = 'portal-dashboard';
      currentDashboardTab = 'reservations';
    } else {
      currentView = view;
      if (view === 'portal-dashboard' && !params.keepTab) {
        currentDashboardTab = params.tab || 'overview';
      }
    }

    if (params.facilitySlug) {
      selectedFacilitySlug = params.facilitySlug;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  }

  window.navigate = navigate;

  window.setDashboardTab = function(tabName) {
    currentDashboardTab = tabName;
    renderPortalDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.toggleMobileDashMenu = function() {
    mobileDashMenuOpen = !mobileDashMenuOpen;
    const tabsEl = document.getElementById('portal-mobile-tabs');
    const toggleLabel = document.getElementById('portal-menu-toggle-label');
    if (tabsEl) tabsEl.classList.toggle('collapsed', !mobileDashMenuOpen);
    if (toggleLabel) toggleLabel.textContent = mobileDashMenuOpen ? '✕ Hide Menu' : '☰ Menu';
  };

  function render() {
    updateHeader();

    switch (currentView) {
      case 'welcome':
        renderWelcome();
        break;
      case 'home':
        renderHome();
        break;
      case 'experiences':
        renderExperiences();
        break;
      case 'facility':
        renderFacility(selectedFacilitySlug);
        break;
      case 'membership':
        renderMembership();
        break;
      case 'portal-dashboard':
        renderPortalDashboard();
        break;
      case 'admin-grid':
        renderAdminGrid();
        break;
      case 'admin-finance':
        renderAdminFinance();
        break;
      default:
        renderHome();
    }
  }

  let paramsFilter = 'ALL';
  window.setReservationFilter = function(filter) {
    paramsFilter = filter;
    renderPortalDashboard();
  };

  function updateHeader() {
    const user = store.currentUser;
    if (userNameDisplay) userNameDisplay.textContent = user.name;
    if (userRoleBadge) {
      userRoleBadge.textContent = user.role === 'VIP_MEMBER' ? 'VIP MEMBER' : 
                                  user.role === 'GUEST' ? 'GUEST' : 'ADMIN';
    }
    if (userWalletPill) {
      userWalletPill.querySelector('.amount').textContent = `₦${user.walletBalance.toLocaleString()}`;
    }

    // Dynamic Header Actions based on Auth status
    if (headerActions) {
      if (isAuthenticated) {
        headerActions.innerHTML = `
          <button class="btn btn-gold btn-sm header-account-btn" id="header-account-btn" onclick="navigate('portal-dashboard')">
            <span id="user-name-display" class="header-user-name">${user.name}</span>
            <span class="header-role-badge" id="user-role-badge">${user.role === 'VIP_MEMBER' ? 'VIP' : 'MEMBER'}</span>
          </button>
        `;
      } else {
        headerActions.innerHTML = `
          <div style="display: flex; gap: 6px; flex-wrap: nowrap;">
            <button class="btn btn-outline btn-sm" onclick="openLoginModal()">Log In</button>
            <button class="btn btn-gold btn-sm" onclick="openSignupModal()">Sign Up</button>
          </div>
        `;
      }
    }

    // Active state for top 4 navigation items
    navLinks.forEach(link => {
      const route = link.getAttribute('data-route');
      link.classList.toggle('active', route === currentView);
    });

    // Mobile bottom app bar active items
    document.querySelectorAll('.mobile-nav-item').forEach(mLink => {
      const mRoute = mLink.getAttribute('data-mroute');
      mLink.classList.toggle('active', mRoute === currentView);
    });
  }

  // ==========================================
  // VIEW: 1. Welcome / Authentication Landing Page
  // ==========================================
  function renderWelcome() {
    const buildingImg = window.ABCUBE_DATA.clubBuildingImage;

    appContainer.innerHTML = `
      <section class="welcome-hero" style="background-image: url('${buildingImg}');">
        <div class="welcome-overlay"></div>
        <div class="welcome-content">
          <div class="welcome-cube-monogram"></div>
          
          <!-- Identified Temporary Architecture Concept Placeholder Banner (Requirement 3) -->
          <div class="building-placeholder-badge">
            ✦ TEMPORARY CONCEPT PLACEHOLDER: OFFICIAL ABCUBE CLUBHOUSE ARCHITECTURE ✦
          </div>

          <h1 class="welcome-title">Welcome to ABcube</h1>
          <p class="welcome-subtitle">
            Discover a world of wellness, fitness, sports, dining and unforgettable experiences, all in one destination.
          </p>

          <div class="welcome-cta-group">
            <button class="btn btn-gold btn-lg" onclick="openLoginModal()">
              Log In
            </button>
            <button class="btn btn-outline btn-lg" onclick="openSignupModal()">
              Create an Account
            </button>
            <button class="btn btn-primary btn-lg" onclick="navigate('experiences')">
              Explore Experiences
            </button>
          </div>

          <div style="margin-top: 60px; display: flex; justify-content: center; gap: 32px; font-size: 13px; color: var(--color-ivory-200); flex-wrap: wrap;">
            <span>✦ Spa &amp; Wellness Sanctuary</span>
            <span>✦ Gym &amp; Fitness Floor</span>
            <span>✦ Contemporary Fine Dining</span>
            <span>✦ Roland Garros Clay Tennis</span>
            <span>✦ Floodlit Astro-Turf Pitches</span>
            <span>✦ Executive Speakeasy Lounge</span>
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================
  // VIEW: 2. Public Homepage
  // ==========================================
  function renderHome() {
    const facilities = window.ABCUBE_DATA.facilities;
    const tiers = window.ABCUBE_DATA.membershipTiers;

    appContainer.innerHTML = `
      <!-- Hero Section with Distinct Luxury Background -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-pill">✦ Premier Recreational & Lifestyle Destination • Lagos</div>
          <h1 class="hero-title">One Destination. Multiple Experiences. A Better Way to Enjoy Life.</h1>
          <p class="hero-subtitle">
            Six world-class facilities united under one seamless digital membership. Discover uncompromised wellness, athletics, dining, and social prestige.
          </p>
          <div class="hero-actions">
            <button class="btn btn-gold btn-lg" onclick="navigate('experiences')">
              Explore All Experiences
            </button>
            <button class="btn btn-outline btn-lg" onclick="navigate('membership')">
              Compare Memberships (Save 15%)
            </button>
          </div>
          <div class="hero-ticker">
            <span>✦ 2 Red Clay & 2 Hard Courts</span>
            <span>✦ 5 & 7 Astro-Turf Pitches</span>
            <span>✦ 6 Spa Suites & Hydrotherapy</span>
            <span>✦ Fine Dining & Sommelier Cellar</span>
            <span>✦ 1,200m² Gym Floor</span>
            <span>✦ VIP Speakeasy Lounge</span>
          </div>
        </div>
      </section>

      <!-- The Six Experiences Showcase with Authentic Facility Photography -->
      <section class="page-section-pad">
        <div class="container">
          <div style="text-align: center; max-width: 680px; margin: 0 auto 36px;">
            <span style="color: var(--color-gold-500); font-weight: 600; font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase;">
              Six Connected Facilities
            </span>
            <h2 class="heading-serif section-heading-lg" style="margin-top: 8px;">Explore Our Curated Worlds</h2>
            <p style="color: var(--color-stone-500); font-size: 16px; margin-top: 12px;">
              Both club members and non-member guests can explore, reserve slots, and purchase daily, weekly, or monthly facility passes.
            </p>
          </div>

          <div class="experience-grid">
            ${facilities.map(fac => `
              <div class="facility-card">
                <div class="card-media">
                  <img src="${fac.heroImage}" alt="${fac.name}" onerror="this.onerror=null; this.src='assets/images/${fac.slug === 'spa' ? 'spa-wellness' : fac.slug === 'gym' ? 'gym-fitness' : fac.slug === 'dining' ? 'restaurant-dining' : fac.slug === 'lounge' ? 'bar-lounge' : fac.slug === 'football' ? 'football-pitch' : 'tennis-court'}.svg'">
                  <span class="card-badge">${fac.category}</span>
                </div>
                <div class="card-content">
                  <h3 class="card-title">${fac.name}</h3>
                  <p class="card-desc">${fac.shortDesc}</p>
                  <div class="card-tags">
                    ${fac.specifications.slice(0, 2).map(s => `<span class="tag-pill">${s.label}: ${s.value.split('•')[0]}</span>`).join('')}
                  </div>
                  <div class="card-footer">
                    <div>
                      <span class="price-note">Non-Member Rate from</span>
                      <span class="price-val">₦${fac.pricing.nonMemberStandard.toLocaleString()}</span>
                    </div>
                    <div class="card-footer-actions">
                      <button class="btn btn-outline-dark btn-sm" onclick="navigate('facility', { facilitySlug: '${fac.slug}' })">
                        Explore
                      </button>
                      <button class="btn btn-primary btn-sm" onclick="navigate('facility', { facilitySlug: '${fac.slug}' })">
                        Book Slot
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Digital Wallet Spotlight Banner -->
      <section class="container">
        <div class="wallet-spotlight">
          <div>
            <span style="color: var(--color-gold-400); font-weight: 600; font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase;">
              Proprietary Financial Ecosystem
            </span>
            <h2 class="heading-serif section-heading-lg" style="color: #FFFFFF; margin: 12px 0 20px;">
              The ABcube Digital Wallet
            </h2>
            <p style="color: var(--color-ivory-200); font-size: 16px; margin-bottom: 28px; line-height: 1.7;">
              Enjoy complete financial freedom inside the club. Fund your wallet instantly with cards or bank transfer, pay across all facilities with zero friction, and withdraw unspent funds back to any verified Nigerian bank account in under 60 seconds.
            </p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              <button class="btn btn-gold" onclick="openFundModal()">
                + Add Money to Wallet
              </button>
              <button class="btn btn-outline" onclick="navigate('portal-wallet')">
                View Wallet Dashboard
              </button>
            </div>
          </div>

          <!-- Digital Card Preview Graphic -->
          <div class="digital-card-preview" style="padding: clamp(20px, 4vw, 32px);">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 24px;">
              <span style="font-family: var(--font-serif); font-size: clamp(20px, 4vw, 24px); font-weight: 700; color: #FFFFFF; letter-spacing: 0.05em;">ABCUBE</span>
              <span style="background: rgba(185, 154, 98, 0.2); border: 1px solid var(--color-gold-500); color: var(--color-gold-300); padding: 4px 10px; border-radius: var(--radius-full); font-size: 11px;">
                STORED VALUE
              </span>
            </div>
            <div style="font-size: 12px; color: var(--color-stone-400); text-transform: uppercase; letter-spacing: 0.1em;">Available Balance</div>
            <div style="font-family: var(--font-mono); font-size: clamp(24px, 5vw, 34px); font-weight: 700; color: var(--color-gold-300); margin: 6px 0 20px; word-break: break-word;">
              ₦${store.currentUser.walletBalance.toLocaleString()}.00
            </div>
            <div style="display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-size: 13px; color: var(--color-ivory-200);">
              <div>
                <span style="display: block; font-size: 10px; text-transform: uppercase; color: var(--color-stone-400);">Card Holder</span>
                <span>${store.currentUser.name}</span>
              </div>
              <div style="text-align: right;">
                <span style="display: block; font-size: 10px; text-transform: uppercase; color: var(--color-stone-400);">Account Rail</span>
                <span>Paystack / NIP Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Membership Tier Preview -->
      <section class="page-section-pad">
        <div class="container">
          <div style="text-align: center; max-width: 680px; margin: 0 auto 40px;">
            <span style="color: var(--color-gold-500); font-weight: 600; font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase;">
              Privilege & Prestige
            </span>
            <h2 class="heading-serif section-heading-lg" style="margin-top: 8px;">Membership Packages</h2>
            <p style="color: var(--color-stone-500); font-size: 16px;">
              Choose the package that aligns with your lifestyle. Enjoy complimentary sessions, priority bookings, and cashback into your wallet.
            </p>
          </div>

          <div class="tier-preview-grid">
            ${tiers.slice(0, 3).map(tier => `
              <div style="background: #FFFFFF; border-radius: var(--radius-xl); padding: clamp(22px, 4vw, 36px); border: ${tier.popular ? '2px solid var(--color-gold-500)' : '1px solid var(--color-stone-300)'}; position: relative; display: flex; flex-direction: column;">
                ${tier.popular ? '<span style="position: absolute; top: -14px; right: 24px; background: var(--color-gold-500); color: var(--color-forest-900); font-size: 11px; font-weight: 700; padding: 4px 12px; border-radius: var(--radius-full); text-transform: uppercase;">Most Popular</span>' : ''}
                <h3 style="font-family: var(--font-serif); font-size: 26px; color: var(--color-forest-900);">${tier.name}</h3>
                <p style="font-size: 13px; color: var(--color-stone-500); margin: 8px 0 20px;">${tier.description}</p>
                <div style="font-family: var(--font-mono); font-size: clamp(24px, 4vw, 32px); font-weight: 700; color: var(--color-forest-800); margin-bottom: 24px;">
                  ₦${(tier.priceAnnual).toLocaleString()} <span style="font-size: 14px; font-weight: 400; color: var(--color-stone-500);">/ year</span>
                </div>
                <div style="flex: 1; margin-bottom: 28px;">
                  ${tier.features.slice(0, 4).map(f => `
                    <div style="display: flex; gap: 10px; font-size: 13px; margin-bottom: 12px; align-items: flex-start;">
                      <span style="color: var(--color-gold-500); font-weight: bold;">✓</span>
                      <span>${f}</span>
                    </div>
                  `).join('')}
                </div>
                <button class="btn ${tier.popular ? 'btn-gold' : 'btn-primary'}" onclick="navigate('membership')">
                  View Full Privileges & Compare
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================
  // VIEW: 3. Central Experiences Discovery Hub
  // ==========================================
  function renderExperiences() {
    const facilities = window.ABCUBE_DATA.facilities;

    appContainer.innerHTML = `
      <div style="background: var(--color-forest-900); color: #FFFFFF; padding: clamp(40px, 6vw, 64px) 0 clamp(32px, 5vw, 48px); text-align: center;">
        <div class="container">
          <span style="color: var(--color-gold-400); font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; font-weight: 600;">
            Central Discovery Hub
          </span>
          <h1 class="heading-serif section-heading-lg" style="color: #FFFFFF; margin: 12px 0 16px;">
            Explore All ABcube Experiences
          </h1>
          <p style="color: var(--color-ivory-200); max-width: 720px; margin: 0 auto; font-size: clamp(14px, 2vw, 17px); line-height: 1.6;">
            Discover six distinct worlds under one luxury roof. Reserve daily court sessions, spa rituals, chef tastings, or purchase flexible daily, weekly, and monthly facility passes.
          </p>
        </div>
      </div>

      <div class="page-section-pad">
        <div class="container">
        <div class="experience-grid" style="margin-top: 0;">
          ${facilities.map(fac => `
            <div class="facility-card">
              <div class="card-media">
                <img src="${fac.heroImage}" alt="${fac.name}" onerror="this.onerror=null; this.src='assets/images/${fac.slug === 'spa' ? 'spa-wellness' : fac.slug === 'gym' ? 'gym-fitness' : fac.slug === 'dining' ? 'restaurant-dining' : fac.slug === 'lounge' ? 'bar-lounge' : fac.slug === 'football' ? 'football-pitch' : 'tennis-court'}.svg'">
                <span class="card-badge">${fac.category}</span>
              </div>
              <div class="card-content">
                <h3 class="card-title">${fac.name}</h3>
                <p class="card-desc">${fac.shortDesc}</p>
                
                <div style="background: var(--color-ivory-100); border-radius: var(--radius-md); padding: 12px; margin-bottom: 16px; font-size: 12px;">
                  <div style="color: var(--color-forest-900); font-weight: 600; margin-bottom: 4px;">Access & Subscription Options:</div>
                  <div style="display: flex; gap: 6px 10px; flex-wrap: wrap; color: var(--color-stone-500);">
                    <span>• Daily: ₦${fac.subscriptions.daily.price.toLocaleString()}</span>
                    <span>• Weekly: ₦${fac.subscriptions.weekly.price.toLocaleString()}</span>
                    <span>• Monthly: ₦${fac.subscriptions.monthly.price.toLocaleString()}</span>
                  </div>
                </div>

                <div class="card-footer">
                  <div>
                    <span class="price-note">Single Session from</span>
                    <span class="price-val">₦${fac.pricing.nonMemberStandard.toLocaleString()}</span>
                  </div>
                  <div class="card-footer-actions">
                    <button class="btn btn-outline-dark btn-sm" onclick="navigate('facility', { facilitySlug: '${fac.slug}' })">
                      Facility Details
                    </button>
                    <button class="btn btn-gold btn-sm" onclick="navigate('facility', { facilitySlug: '${fac.slug}' })">
                      Book & Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        </div>
      </div>
    `;
  }

  // ==========================================
  // VIEW: 4. Facility Detail with Interactive Calendar & Subscriptions
  // ==========================================
  function renderFacility(slug) {
    const fac = window.ABCUBE_DATA.facilities.find(f => f.slug === slug) || window.ABCUBE_DATA.facilities[0];
    const hold = store.activeSlotHold;

    appContainer.innerHTML = `
      <div style="background: var(--color-forest-900); color: #FFFFFF; padding: clamp(32px, 5vw, 48px) 0 clamp(24px, 4vw, 36px); border-bottom: 1px solid rgba(185, 154, 98, 0.2);">
        <div class="container">
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 13px; color: var(--color-gold-400); margin-bottom: 12px;">
            <a href="#" onclick="navigate('home'); return false;" style="color: inherit; text-decoration: none;">Home</a> /
            <a href="#" onclick="navigate('experiences'); return false;" style="color: inherit; text-decoration: none;">Experiences</a> /
            <span style="color: #FFFFFF;">${fac.name}</span>
          </div>
          <h1 class="heading-serif section-heading-lg" style="color: #FFFFFF;">${fac.name}</h1>
          <p style="color: var(--color-ivory-200); max-width: 680px; font-size: clamp(14px, 2vw, 16px); margin-top: 8px;">
            ${fac.shortDesc}
          </p>
          <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px;">
            <span style="background: rgba(185, 154, 98, 0.2); border: 1px solid var(--color-gold-500); color: var(--color-gold-300); padding: 4px 12px; border-radius: var(--radius-full); font-size: 12px; font-weight: 600;">
              ⏱️ Duration: ${fac.duration || '60 Mins'}
            </span>
            <span style="background: rgba(255,255,255,0.1); color: var(--color-ivory-100); padding: 4px 12px; border-radius: var(--radius-full); font-size: 12px;">
              Category: ${fac.category}
            </span>
          </div>
        </div>
      </div>

      <div class="page-section-pad">
        <div class="container">
        <!-- Concurrency Alert Banner if slot held -->
        ${hold ? `
          <div style="background: #FFFBEB; border: 1.5px solid var(--color-amber); border-radius: var(--radius-lg); padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 28px;">
            <div style="display: flex; align-items: center; gap: 12px;">
              <span style="font-size: 20px;">⏱️</span>
              <div>
                <strong style="color: var(--color-amber-dark); font-size: 14px;">10-Minute Temporary Slot Hold Active</strong>
                <p style="font-size: 13px; color: #78350F;">Your slot for <strong>${hold.selectedDate} at ${hold.slotTime}</strong> is reserved. Time remaining: <span style="font-family: var(--font-mono); font-weight: 700;">${Math.floor(hold.remainingSeconds / 60)}:${('0' + (hold.remainingSeconds % 60)).slice(-2)}</span></p>
              </div>
            </div>
            <button class="btn btn-gold btn-sm" onclick="openBookingCheckoutModal('${fac.slug}', '${hold.slotTime}', '${hold.selectedDate}')">
              Complete Payment
            </button>
          </div>
        ` : ''}

        <div class="facility-detail-grid">
          <!-- Left Column: Hero, Photo Gallery, Specs & Subscriptions -->
          <div>
            <div class="facility-hero-media">
              <img src="${fac.heroImage}" alt="${fac.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>

            <!-- Supporting High-Quality Photo Gallery -->
            <div class="facility-gallery-section">
              <h3 class="heading-serif" style="font-size: 24px; margin-bottom: 8px;">Facility Gallery</h3>
              <p style="font-size: 13px; color: var(--color-stone-500); margin-bottom: 12px;">Visual tour of ${fac.name} environments and services.</p>
              <div class="facility-gallery-grid">
                ${fac.gallery.map((imgUrl, idx) => `
                  <div class="facility-gallery-item">
                    <img src="${imgUrl}" alt="${fac.name} photo ${idx + 1}">
                    <span class="facility-gallery-caption">View #${idx + 1}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Daily, Weekly, and Monthly Subscription Access Options -->
            <div class="facility-sub-section">
              <span style="color: var(--color-gold-400); font-weight: 700; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase;">
                Flexible Access Packages
              </span>
              <h3 class="heading-serif section-heading-md" style="color: #FFFFFF; margin: 8px 0 12px;">
                ${fac.name} Subscriptions
              </h3>
              <p style="color: var(--color-ivory-200); font-size: 14px; max-width: 600px; line-height: 1.6;">
                Choose a dedicated daily, weekly, or monthly pass tailored for ${fac.name}. Select a start date and enjoy included session credits with no recurring contract lock-in.
              </p>

              <div class="sub-cards-grid">
                <!-- Daily -->
                <div class="sub-pricing-card">
                  <span class="sub-badge">${fac.subscriptions.daily.badge}</span>
                  <h4 class="sub-title">${fac.subscriptions.daily.title}</h4>
                  <div class="sub-price">₦${fac.subscriptions.daily.price.toLocaleString()} <span>/ ${fac.subscriptions.daily.period}</span></div>
                  <ul class="sub-benefits-list">
                    ${fac.subscriptions.daily.benefits.map(b => `<li>${b}</li>`).join('')}
                  </ul>
                  <button class="btn btn-primary btn-sm" onclick="openSubscriptionModal('${fac.slug}', 'daily')">
                    Select Daily Pass
                  </button>
                </div>

                <!-- Weekly -->
                <div class="sub-pricing-card" style="border: 2px solid var(--color-gold-500);">
                  <span class="sub-badge" style="background: var(--color-gold-500); color: var(--color-forest-900); font-weight: 800;">${fac.subscriptions.weekly.badge}</span>
                  <h4 class="sub-title">${fac.subscriptions.weekly.title}</h4>
                  <div class="sub-price">₦${fac.subscriptions.weekly.price.toLocaleString()} <span>/ ${fac.subscriptions.weekly.period}</span></div>
                  <ul class="sub-benefits-list">
                    ${fac.subscriptions.weekly.benefits.map(b => `<li>${b}</li>`).join('')}
                  </ul>
                  <button class="btn btn-gold btn-sm" onclick="openSubscriptionModal('${fac.slug}', 'weekly')">
                    Select Weekly Pass
                  </button>
                </div>

                <!-- Monthly -->
                <div class="sub-pricing-card">
                  <span class="sub-badge">${fac.subscriptions.monthly.badge}</span>
                  <h4 class="sub-title">${fac.subscriptions.monthly.title}</h4>
                  <div class="sub-price">₦${fac.subscriptions.monthly.price.toLocaleString()} <span>/ ${fac.subscriptions.monthly.period}</span></div>
                  <ul class="sub-benefits-list">
                    ${fac.subscriptions.monthly.benefits.map(b => `<li>${b}</li>`).join('')}
                  </ul>
                  <button class="btn btn-primary btn-sm" onclick="openSubscriptionModal('${fac.slug}', 'monthly')">
                    Select Monthly Pass
                  </button>
                </div>
              </div>
            </div>

            <!-- Specifications -->
            <h3 class="heading-serif" style="font-size: 26px; margin-bottom: 16px;">Facility Specifications &amp; Standards</h3>
            <div class="facility-specs-grid">
              ${fac.specifications.map(s => `
                <div style="background: #FFFFFF; padding: 18px; border-radius: var(--radius-md); border: 1px solid var(--color-stone-300);">
                  <span style="font-size: 11px; text-transform: uppercase; color: var(--color-stone-500); font-weight: 600; display: block; margin-bottom: 4px;">${s.label}</span>
                  <strong style="font-size: 14px; color: var(--color-forest-900);">${s.value}</strong>
                </div>
              `).join('')}
            </div>

            <!-- Transparent Rate Card (Responsive Table + Mobile Cards) -->
            <h3 class="heading-serif" style="font-size: 26px; margin-bottom: 16px;">Transparent Rate Card</h3>
            <div class="desktop-table-wrap" style="margin-bottom: 32px;">
              <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 14px;">
                <tr style="background: var(--color-ivory-100); border-bottom: 1px solid var(--color-stone-300);">
                  <th style="padding: 14px 18px;">Customer Eligibility</th>
                  <th style="padding: 14px 18px;">Standard Slot</th>
                  <th style="padding: 14px 18px;">Peak / Floodlit Slot</th>
                </tr>
                <tr style="border-bottom: 1px solid var(--color-stone-300);">
                  <td style="padding: 14px 18px;"><strong>Non-Member Guest</strong></td>
                  <td style="padding: 14px 18px; font-family: var(--font-mono);">₦${fac.pricing.nonMemberStandard.toLocaleString()}</td>
                  <td style="padding: 14px 18px; font-family: var(--font-mono);">₦${fac.pricing.nonMemberPeak.toLocaleString()}</td>
                </tr>
                <tr style="border-bottom: 1px solid var(--color-stone-300);">
                  <td style="padding: 14px 18px;"><strong>Essential Member</strong></td>
                  <td style="padding: 14px 18px; font-family: var(--font-mono);">₦${(fac.pricing.nonMemberStandard * 0.9).toLocaleString()} (10% off)</td>
                  <td style="padding: 14px 18px; font-family: var(--font-mono);">₦${(fac.pricing.nonMemberPeak * 0.9).toLocaleString()} (10% off)</td>
                </tr>
                <tr>
                  <td style="padding: 14px 18px; background: rgba(185, 154, 98, 0.1);"><strong>VIP Member</strong></td>
                  <td style="padding: 14px 18px; background: rgba(185, 154, 98, 0.1); font-family: var(--font-mono); color: var(--color-forest-800); font-weight: bold;">
                    4 Free Sessions / mo (Then 30% off)
                  </td>
                  <td style="padding: 14px 18px; background: rgba(185, 154, 98, 0.1); font-family: var(--font-mono); color: var(--color-forest-800); font-weight: bold;">
                    4 Free Sessions / mo (Then 30% off)
                  </td>
                </tr>
              </table>
            </div>
            <div class="mobile-cards-list" style="margin-bottom: 24px;">
              <div class="mobile-ledger-card">
                <strong style="color: var(--color-forest-900); font-size: 14px;">Non-Member Guest</strong>
                <div style="display: flex; justify-content: space-between; font-size: 13px;">
                  <span style="color: var(--color-stone-500);">Standard Slot</span>
                  <span style="font-family: var(--font-mono); font-weight: 600;">₦${fac.pricing.nonMemberStandard.toLocaleString()}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 13px;">
                  <span style="color: var(--color-stone-500);">Peak / Floodlit Slot</span>
                  <span style="font-family: var(--font-mono); font-weight: 600;">₦${fac.pricing.nonMemberPeak.toLocaleString()}</span>
                </div>
              </div>
              <div class="mobile-ledger-card">
                <strong style="color: var(--color-forest-900); font-size: 14px;">Essential Member (10% Off)</strong>
                <div style="display: flex; justify-content: space-between; font-size: 13px;">
                  <span style="color: var(--color-stone-500);">Standard Slot</span>
                  <span style="font-family: var(--font-mono); font-weight: 600;">₦${(fac.pricing.nonMemberStandard * 0.9).toLocaleString()}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 13px;">
                  <span style="color: var(--color-stone-500);">Peak / Floodlit Slot</span>
                  <span style="font-family: var(--font-mono); font-weight: 600;">₦${(fac.pricing.nonMemberPeak * 0.9).toLocaleString()}</span>
                </div>
              </div>
              <div class="mobile-ledger-card" style="background: rgba(185, 154, 98, 0.12); border-color: var(--color-gold-500);">
                <strong style="color: var(--color-forest-900); font-size: 14px;">VIP Member Privilege</strong>
                <div style="font-size: 13px; color: var(--color-forest-800); font-weight: 600;">
                  4 Free Sessions / mo across Standard &amp; Peak slots (Then 30% off)
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Interactive Real-Time Calendar & Booking Sidebar -->
          <div class="facility-booking-sidebar">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
              <h3 class="heading-serif" style="font-size: 24px;">Reserve Your Slot</h3>
              <span style="font-size: 11px; background: rgba(185, 154, 98, 0.15); color: var(--color-gold-600); padding: 3px 10px; border-radius: var(--radius-full); font-weight: 600;">
                LIVE CALENDAR
              </span>
            </div>

            <div style="font-size: 12px; color: var(--color-stone-500); margin-bottom: 16px;">
              Booking Duration: <strong style="color: var(--color-forest-900);">${fac.duration || '60 Mins'}</strong>
            </div>

            <!-- Interactive Calendar Container -->
            <label style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: var(--color-stone-500); display: block; margin-bottom: 8px;">
              1. Select Date (Interactive Calendar)
            </label>
            <div id="booking-calendar-mount"></div>

            <!-- Selected Date Time Slots -->
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin: 20px 0 8px;">
              <label style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: var(--color-stone-500);">
                2. Select Available Time Slot
              </label>
              <span style="font-size: 12px; font-family: var(--font-mono); color: var(--color-forest-800); font-weight: 700;" id="active-date-label">
                ${selectedReservationDate}
              </span>
            </div>

            <div class="slot-grid" id="slot-grid-mount">
              ${fac.slots.map(s => `
                <div class="slot-pill ${s.isBooked ? 'booked' : ''} ${s.isPeak ? 'peak' : ''}" 
                     onclick="${!s.isBooked ? `onSelectSlot('${fac.slug}', '${s.time}', '${selectedReservationDate}')` : ''}">
                  ${s.time}
                </div>
              `).join('')}
            </div>

            <!-- Member / Subscription Benefit Calculation Box -->
            <div style="background: var(--color-ivory-100); border: 1px dashed var(--color-stone-400); border-radius: var(--radius-md); padding: 14px; margin: 20px 0;">
              <div style="display: flex; justify-content: space-between; gap: 8px; font-size: 13px; margin-bottom: 6px;">
                <span>User:</span>
                <strong>${store.currentUser.name}</strong>
              </div>
              <div style="display: flex; justify-content: space-between; gap: 8px; font-size: 13px; margin-bottom: 6px;">
                <span>Tier:</span>
                <span style="color: var(--color-forest-800); font-weight: 600; text-align: right;">${store.currentUser.roleTitle}</span>
              </div>
              <div style="display: flex; justify-content: space-between; gap: 8px; font-size: 13px; color: var(--color-emerald); font-weight: 600;">
                <span>Benefit Applied:</span>
                <span style="text-align: right;">${store.currentUser.role === 'VIP_MEMBER' ? 'Complimentary Allowance Eligible' : 'Standard Rate'}</span>
              </div>
            </div>

            <p style="font-size: 11px; color: var(--color-stone-500); text-align: center; margin-bottom: 16px;">
              🔒 Selecting a slot initiates an exclusive 10-minute inventory lock to prevent double-bookings.
            </p>

            <button class="btn btn-gold btn-lg" style="width: 100%;" onclick="onSelectSlot('${fac.slug}', '18:00 - 19:00', '${selectedReservationDate}')">
              Select 18:00 - 19:00 &amp; Lock Slot
            </button>
          </div>
        </div>
        </div>
      </div>
    `;

    // Mount Interactive Calendar
    renderInteractiveCalendar('booking-calendar-mount', selectedReservationDate, (newDate) => {
      selectedReservationDate = newDate;
      const dateLbl = document.getElementById('active-date-label');
      if (dateLbl) dateLbl.textContent = newDate;
      showToast(`Calendar date selected: ${newDate}. Available slots loaded.`);
    });
  }

  // ==========================================
  // REUSABLE INTERACTIVE CALENDAR ENGINE
  // ==========================================
  function renderInteractiveCalendar(mountId, activeDateStr, onSelectCallback) {
    const mountEl = document.getElementById(mountId);
    if (!mountEl) return;

    const activeDate = new Date(activeDateStr || Date.now());
    const year = calendarCurrentDate.getFullYear();
    const month = calendarCurrentDate.getMonth();

    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    // First day of month & total days
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Today comparison
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${('0' + (today.getMonth()+1)).slice(-2)}-${('0' + today.getDate()).slice(-2)}`;

    let html = `
      <div class="calendar-widget">
        <div class="calendar-header">
          <button class="calendar-nav-btn" onclick="prevCalendarMonth('${mountId}', '${activeDateStr}')">&lt;</button>
          <div class="calendar-month-title">${monthNames[month]} ${year}</div>
          <button class="calendar-nav-btn" onclick="nextCalendarMonth('${mountId}', '${activeDateStr}')">&gt;</button>
        </div>

        <div class="calendar-weekdays">
          <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
        </div>

        <div class="calendar-grid">
    `;

    // Empty lead cells
    for (let i = 0; i < firstDayIndex; i++) {
      html += `<div class="calendar-day empty"></div>`;
    }

    // Days in month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayDateStr = `${year}-${('0' + (month + 1)).slice(-2)}-${('0' + day).slice(-2)}`;
      const isSelected = dayDateStr === activeDateStr;
      const isPast = new Date(year, month, day, 23, 59, 59) < today;

      html += `
        <div class="calendar-day ${isSelected ? 'selected' : ''} ${isPast ? 'disabled' : 'available'}" 
             ${!isPast ? `onclick="window.selectCalendarDate('${dayDateStr}', '${mountId}')"` : ''}>
          ${day}
        </div>
      `;
    }

    html += `
        </div>
      </div>
    `;

    mountEl.innerHTML = html;

    window.calendarSelectCallback = onSelectCallback;
  }

  window.selectCalendarDate = function(dateStr, mountId) {
    if (window.calendarSelectCallback) {
      window.calendarSelectCallback(dateStr);
    }
    renderInteractiveCalendar(mountId, dateStr, window.calendarSelectCallback);
  };

  window.prevCalendarMonth = function(mountId, activeDateStr) {
    calendarCurrentDate.setMonth(calendarCurrentDate.getMonth() - 1);
    renderInteractiveCalendar(mountId, activeDateStr, window.calendarSelectCallback);
  };

  window.nextCalendarMonth = function(mountId, activeDateStr) {
    calendarCurrentDate.setMonth(calendarCurrentDate.getMonth() + 1);
    renderInteractiveCalendar(mountId, activeDateStr, window.calendarSelectCallback);
  };

  // ==========================================
  // VIEW: 5. Membership Comparison Matrix
  // ==========================================
  function renderMembership() {
    const tiers = window.ABCUBE_DATA.membershipTiers;

    appContainer.innerHTML = `
      <div style="background: var(--color-forest-900); color: #FFFFFF; padding: clamp(40px, 6vw, 64px) 0 clamp(32px, 5vw, 48px); text-align: center;">
        <div class="container">
          <span style="color: var(--color-gold-400); font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; font-weight: 600;">
            Unified Club Privileges
          </span>
          <h1 class="heading-serif section-heading-lg" style="color: #FFFFFF; margin: 12px 0 16px;">
            Compare Membership Packages
          </h1>
          <p style="color: var(--color-ivory-200); max-width: 720px; margin: 0 auto 24px; font-size: clamp(14px, 2vw, 17px);">
            One membership covers all six facilities. Enjoy transparent benefits, complimentary credits, and instant cashback directly into your ABcube Digital Wallet.
          </p>
        </div>
      </div>

      <div class="page-section-pad">
        <div class="container">
        <div class="matrix-container matrix-desktop-wrap">
          <table class="matrix-table">
            <thead>
              <tr>
                <th style="width: 25%;">Privileges &amp; Facilities</th>
                <th>Essential</th>
                <th>Premium</th>
                <th class="tier-header-vip">VIP (Most Popular)</th>
                <th>Family Plan</th>
                <th>Corporate</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Annual Subscription</strong></td>
                <td style="font-family: var(--font-mono); font-weight: 600;">₦450,000 / yr</td>
                <td style="font-family: var(--font-mono); font-weight: 600;">₦750,000 / yr</td>
                <td class="tier-header-vip" style="font-family: var(--font-mono); font-weight: 700; color: var(--color-forest-800);">₦1,200,000 / yr</td>
                <td style="font-family: var(--font-mono); font-weight: 600;">₦2,200,000 / yr</td>
                <td style="font-family: var(--font-mono);">₦5,000,000 / yr</td>
              </tr>
              <tr>
                <td><strong>Gym &amp; Fitness Floor</strong></td>
                <td>Unlimited</td>
                <td>Unlimited + Boutique Classes</td>
                <td class="tier-header-vip">All-Inclusive + Pilates</td>
                <td>2 Adults + 3 Kids</td>
                <td>10 Exec Passports</td>
              </tr>
              <tr>
                <td><strong>Spa &amp; Wellness Credits</strong></td>
                <td>10% Discount</td>
                <td>2 Free Sessions / mo</td>
                <td class="tier-header-vip">4 Free Sessions / mo</td>
                <td>4 Free Sessions / mo</td>
                <td>15% Corporate Disc</td>
              </tr>
              <tr>
                <td><strong>Tennis &amp; Football Courts</strong></td>
                <td>10% Discount</td>
                <td>20% Discount</td>
                <td class="tier-header-vip">4 Free Hours / mo</td>
                <td>6 Free Hours / mo</td>
                <td>Preferred Booking</td>
              </tr>
              <tr>
                <td><strong>Dining Table Reservations</strong></td>
                <td>Standard</td>
                <td>24h Priority Notice</td>
                <td class="tier-header-vip">Instant VIP Priority</td>
                <td>Reserved Family Tables</td>
                <td>Private Dining Room</td>
              </tr>
              <tr>
                <td><strong>Wallet Cashback on Spend</strong></td>
                <td>2% Cashback</td>
                <td>5% Cashback</td>
                <td class="tier-header-vip">8% Cashback</td>
                <td>5% Cashback</td>
                <td>Monthly Statement</td>
              </tr>
              <tr>
                <td><strong>Complimentary Guest Passes</strong></td>
                <td>2 / quarter</td>
                <td>6 / quarter</td>
                <td class="tier-header-vip">12 / quarter</td>
                <td>16 / quarter</td>
                <td>Bespoke</td>
              </tr>
              <tr>
                <td><strong>Action</strong></td>
                <td><button class="btn btn-outline-dark btn-sm" onclick="showToast('Essential package application initiated.')">Apply Now</button></td>
                <td><button class="btn btn-outline-dark btn-sm" onclick="showToast('Premium package application initiated.')">Apply Now</button></td>
                <td class="tier-header-vip"><button class="btn btn-gold btn-sm" onclick="showToast('VIP application initiated for Dr. Bello.')">Join VIP Tier</button></td>
                <td><button class="btn btn-outline-dark btn-sm" onclick="showToast('Family application initiated.')">Apply Now</button></td>
                <td><button class="btn btn-outline-dark btn-sm" onclick="showToast('Corporate concierge inquiry dispatched.')">Contact Desk</button></td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Mobile Stacked Tier Cards (< 768px) -->
        <div class="matrix-mobile-cards" style="flex-direction: column; gap: 20px;">
          ${tiers.map(t => `
            <div style="background: #FFFFFF; border-radius: var(--radius-xl); padding: 20px; border: ${t.popular ? '2px solid var(--color-gold-500)' : '1px solid var(--color-stone-300)'}; position: relative;">
              ${t.popular ? '<span style="display: inline-block; background: var(--color-gold-500); color: var(--color-forest-900); font-size: 10px; font-weight: 700; padding: 3px 10px; border-radius: var(--radius-full); text-transform: uppercase; margin-bottom: 8px;">Most Popular</span>' : ''}
              <h3 style="font-family: var(--font-serif); font-size: 24px; color: var(--color-forest-900);">${t.name}</h3>
              <p style="font-size: 13px; color: var(--color-stone-500); margin: 4px 0 12px;">${t.description}</p>
              <div style="font-family: var(--font-mono); font-size: 24px; font-weight: 700; color: var(--color-forest-800); margin-bottom: 16px;">
                ₦${t.priceAnnual.toLocaleString()} <span style="font-size: 12px; font-weight: 400; color: var(--color-stone-500);">/ year</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 18px; border-top: 1px solid var(--color-stone-300); padding-top: 12px;">
                ${t.features.map(f => `
                  <div style="display: flex; gap: 8px; font-size: 13px; align-items: flex-start;">
                    <span style="color: var(--color-gold-500); font-weight: bold;">✓</span>
                    <span>${f}</span>
                  </div>
                `).join('')}
              </div>
              <button class="btn ${t.popular ? 'btn-gold' : 'btn-primary'}" style="width: 100%;" onclick="showToast('${t.name} application initiated.')">
                ${t.popular ? 'Join VIP Tier' : 'Apply for ' + t.name}
              </button>
            </div>
          `).join('')}
        </div>
        </div>
      </div>
    `;
  }

  // ==========================================
  // VIEW: 6. Customer Account Central Dashboard
  // Houses all 6 requested account options:
  // 1. Wallet  2. Transaction Record  3. Reservations
  // 4. Profile Settings  5. Help & Support  6. Logout
  // ==========================================
  function renderPortalDashboard() {
    const user = store.currentUser;
    const allBookings = store.bookings;
    const activeBookings = allBookings.filter(b => b.status === 'UPCOMING');
    const subs = store.userSubscriptions;
    const transactions = store.transactions;

    // Filter bookings if reservations tab is active
    let filteredBookings = allBookings;
    if (paramsFilter === 'UPCOMING') {
      filteredBookings = allBookings.filter(b => b.status === 'UPCOMING');
    } else if (paramsFilter === 'COMPLETED') {
      filteredBookings = allBookings.filter(b => b.status === 'COMPLETED');
    } else if (paramsFilter === 'CANCELLED') {
      filteredBookings = allBookings.filter(b => b.status === 'CANCELLED');
    } else if (paramsFilter === 'PENDING') {
      filteredBookings = allBookings.filter(b => b.status === 'PENDING');
    }

    appContainer.innerHTML = `
      <div class="container portal-layout">
        <!-- Central Dashboard Account Sidebar (Strictly 6 Dedicated Options + Overview) -->
        <aside class="portal-sidebar">
          <div class="portal-user-summary">
            <div class="user-avatar-circle">
              ${user.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </div>
            <div>
              <div style="font-family: var(--font-serif); font-size: 18px; font-weight: 700; color: var(--color-forest-900);">${user.name}</div>
              <span class="user-badge-pill">${user.roleTitle}</span>
            </div>
          </div>

          <nav class="portal-nav-menu">
            <div class="portal-nav-item ${currentDashboardTab === 'overview' ? 'active' : ''}" onclick="setDashboardTab('overview')">
              <span>📊</span> Overview
            </div>
            <div class="portal-nav-item ${currentDashboardTab === 'wallet' ? 'active' : ''}" onclick="setDashboardTab('wallet')">
              <span>💳</span> Wallet
            </div>
            <div class="portal-nav-item ${currentDashboardTab === 'transactions' ? 'active' : ''}" onclick="setDashboardTab('transactions')">
              <span>📑</span> Transaction Record
            </div>
            <div class="portal-nav-item ${currentDashboardTab === 'reservations' ? 'active' : ''}" onclick="setDashboardTab('reservations')">
              <span>📅</span> Reservations
            </div>
            <div class="portal-nav-item ${currentDashboardTab === 'profile' ? 'active' : ''}" onclick="setDashboardTab('profile')">
              <span>⚙️</span> Profile Settings
            </div>
            <div class="portal-nav-item ${currentDashboardTab === 'support' ? 'active' : ''}" onclick="setDashboardTab('support')">
              <span>💬</span> Help &amp; Support
            </div>
            <div class="portal-nav-item portal-nav-logout" onclick="onLogout()">
              <span>🚪</span> Logout
            </div>
            
            ${user.role.includes('ADMIN') ? `
              <div style="margin-top: 20px; padding-top: 14px; border-top: 1px solid var(--color-stone-300);">
                <span style="font-size: 10px; text-transform: uppercase; color: var(--color-stone-500); font-weight: 700; letter-spacing: 0.1em; display: block; margin-bottom: 8px;">ADMIN TOOLS</span>
                <div class="portal-nav-item" onclick="navigate('admin-grid')">🖥️ Master Dispatch Grid</div>
                <div class="portal-nav-item" onclick="navigate('admin-finance')">📈 Wallet Audit & Payouts</div>
              </div>
            ` : ''}
          </nav>
        </aside>

        <!-- Main Dashboard Viewport -->
        <main style="min-width: 0;">
          <!-- Mobile / Tablet Responsive Dashboard Menu (Full-Label Accessible Navigation) -->
          <div class="portal-mobile-nav-box">
            <div class="portal-mobile-nav-header">
              <div class="portal-mobile-nav-title">Dashboard Menu • ${user.name.split(' ').slice(-1)[0]}</div>
              <button type="button" class="portal-mobile-menu-toggle" onclick="toggleMobileDashMenu()">
                <span id="portal-menu-toggle-label">${mobileDashMenuOpen ? '✕ Hide Menu' : '☰ Menu'}</span>
              </button>
            </div>
            <div class="portal-mobile-tabs ${mobileDashMenuOpen ? '' : 'collapsed'}" id="portal-mobile-tabs">
              <button class="portal-mobile-tab-btn ${currentDashboardTab === 'overview' ? 'active' : ''}" onclick="setDashboardTab('overview')">📊 Overview</button>
              <button class="portal-mobile-tab-btn ${currentDashboardTab === 'wallet' ? 'active' : ''}" onclick="setDashboardTab('wallet')">💳 Wallet</button>
              <button class="portal-mobile-tab-btn ${currentDashboardTab === 'transactions' ? 'active' : ''}" onclick="setDashboardTab('transactions')">📑 Transaction Record</button>
              <button class="portal-mobile-tab-btn ${currentDashboardTab === 'reservations' ? 'active' : ''}" onclick="setDashboardTab('reservations')">📅 Reservations</button>
              <button class="portal-mobile-tab-btn ${currentDashboardTab === 'profile' ? 'active' : ''}" onclick="setDashboardTab('profile')">⚙️ Profile Settings</button>
              <button class="portal-mobile-tab-btn ${currentDashboardTab === 'support' ? 'active' : ''}" onclick="setDashboardTab('support')">💬 Help &amp; Support</button>
              <button class="portal-mobile-tab-btn" style="color: var(--color-crimson);" onclick="onLogout()">🚪 Logout</button>
              ${user.role.includes('ADMIN') ? `
                <button class="portal-mobile-tab-btn" onclick="navigate('admin-grid')">🖥️ Dispatch Grid</button>
                <button class="portal-mobile-tab-btn" onclick="navigate('admin-finance')">📈 Finance Audit</button>
              ` : ''}
            </div>
          </div>

          <!-- TAB 1: OVERVIEW DASHBOARD SUMMARY -->
          ${currentDashboardTab === 'overview' ? `
            <div class="metrics-row">
              <div class="kpi-card forest-card">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
                  <span style="font-size: 11px; text-transform: uppercase; color: var(--color-gold-300); letter-spacing: 0.1em;">ABcube Digital Wallet</span>
                  <span style="font-size: 10px; background: rgba(255,255,255,0.15); padding: 2px 8px; border-radius: var(--radius-full);">AVAILABLE</span>
                </div>
                <div style="font-family: var(--font-mono); font-size: clamp(24px, 5vw, 32px); font-weight: 700; color: #FFFFFF; margin-bottom: 16px; word-break: break-word;">
                  ₦${user.walletBalance.toLocaleString()}.00
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button class="btn btn-gold btn-sm" onclick="openFundModal()">+ Add Money</button>
                  <button class="btn btn-outline btn-sm" onclick="openWithdrawModal()">Withdraw</button>
                </div>
              </div>

              <div class="kpi-card">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; flex-wrap: wrap; margin-bottom: 10px;">
                  <span style="font-size: 12px; text-transform: uppercase; color: var(--color-stone-500); font-weight: 600;">Monthly Entitlements</span>
                  <span style="color: var(--color-gold-600); font-weight: bold; font-size: 12px;">VIP STATUS</span>
                </div>
                <div style="margin-bottom: 10px;">
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 3px;">
                    <span>Spa Treatments</span>
                    <strong>${user.entitlements.spaCredits || 0} of 4 remaining</strong>
                  </div>
                  <div style="width: 100%; height: 6px; background: var(--color-ivory-200); border-radius: var(--radius-full); overflow: hidden;">
                    <div style="width: ${((user.entitlements.spaCredits || 0)/4)*100}%; height: 100%; background: var(--color-emerald);"></div>
                  </div>
                </div>
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 3px;">
                    <span>Tennis &amp; Football Hours</span>
                    <strong>${user.entitlements.tennisHours || 0} of 4 remaining</strong>
                  </div>
                  <div style="width: 100%; height: 6px; background: var(--color-ivory-200); border-radius: var(--radius-full); overflow: hidden;">
                    <div style="width: ${((user.entitlements.tennisHours || 0)/4)*100}%; height: 100%; background: var(--color-emerald);"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Active Facility Subscriptions -->
            <div style="margin-bottom: 36px;">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 16px;">
                <h3 class="heading-serif" style="font-size: clamp(20px, 3.5vw, 24px);">Active Facility Subscriptions</h3>
                <button class="btn btn-outline-dark btn-sm" onclick="navigate('experiences')">+ New Subscription</button>
              </div>

              ${subs.length === 0 ? `
                <div style="background: #FFFFFF; border-radius: var(--radius-xl); padding: 24px; text-align: center; border: 1px dashed var(--color-stone-400);">
                  <p style="font-size: 13px; color: var(--color-stone-500);">No active daily, weekly or monthly facility subscriptions yet.</p>
                  <button class="btn btn-primary btn-sm" style="margin-top: 10px;" onclick="navigate('facility', { facilitySlug: 'tennis' })">Explore Facility Passes</button>
                </div>
              ` : `
                <div class="portal-cards-grid">
                  ${subs.map(s => `
                    <div style="background: #FFFFFF; border-radius: var(--radius-lg); border: 1.5px solid var(--color-gold-500); padding: 18px;">
                      <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; flex-wrap: wrap; margin-bottom: 8px;">
                        <span style="font-size: 10px; font-weight: 700; background: rgba(185, 154, 98, 0.2); color: var(--color-gold-700); padding: 2px 8px; border-radius: var(--radius-full);">
                          ${s.status}
                        </span>
                        <span style="font-size: 12px; color: var(--color-stone-500);">Valid: ${s.startDate} to ${s.expiryDate}</span>
                      </div>
                      <h4 style="font-family: var(--font-serif); font-size: 20px; color: var(--color-forest-900); margin-bottom: 6px;">${s.type}</h4>
                      <div style="font-size: 13px; color: var(--color-forest-800); font-weight: 600; margin-bottom: 12px;">
                        Remaining Sessions: ${s.sessionsRemaining}
                      </div>
                      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                        <button class="btn btn-primary btn-sm" onclick="navigate('facility', { facilitySlug: '${s.facilityId.replace('fac_', '')}' })">Book with Subscription</button>
                        <button class="btn btn-outline-dark btn-sm" onclick="showToast('Subscription renewed successfully for 30 days.')">Renew</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>

            <!-- Upcoming Reservations Preview -->
            <div style="margin-bottom: 36px;">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 16px;">
                <h3 class="heading-serif" style="font-size: clamp(20px, 3.5vw, 24px);">Upcoming Reservations</h3>
                <button class="btn btn-outline-dark btn-sm" onclick="setDashboardTab('reservations')">View All (${allBookings.length})</button>
              </div>

              ${activeBookings.length === 0 ? `
                <div style="background: #FFFFFF; border-radius: var(--radius-xl); padding: 36px; text-align: center; border: 1px dashed var(--color-stone-400);">
                  <p style="color: var(--color-stone-500);">No upcoming reservations.</p>
                  <button class="btn btn-gold btn-sm" style="margin-top: 10px;" onclick="navigate('experiences')">Book an Experience</button>
                </div>
              ` : `
                <div class="portal-cards-grid">
                  ${activeBookings.slice(0, 2).map(b => `
                    <div class="ticket-pass">
                      <div class="ticket-header" style="gap: 8px; flex-wrap: wrap;">
                        <div>
                          <span style="font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.8;">RESERVATION PASS</span>
                          <h4 style="font-family: var(--font-serif); font-size: 18px; color: #FFFFFF;">${b.facilityName}</h4>
                        </div>
                        <span style="font-size: 11px; background: var(--color-gold-500); color: var(--color-forest-900); font-weight: 700; padding: 2px 8px; border-radius: var(--radius-full);">
                          ${b.status}
                        </span>
                      </div>
                      <div class="ticket-body" style="padding: 18px;">
                        <div style="font-size: 13px; margin-bottom: 6px;">📅 <strong>${b.date}</strong> at <strong>${b.time}</strong></div>
                        <div style="font-size: 12px; color: var(--color-stone-500); margin-bottom: 12px;">Ref: ${b.id} • ${b.serviceName}</div>
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
                          <button class="btn btn-outline-dark btn-sm" onclick="openPassModal('${b.id}')">📱 View QR Pass</button>
                          <button class="btn btn-outline-dark btn-sm" onclick="setDashboardTab('reservations')">Manage</button>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>

            <!-- Recent Transaction Record Preview -->
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 16px;">
                <h3 class="heading-serif" style="font-size: clamp(20px, 3.5vw, 24px);">Recent Transaction Record</h3>
                <button class="btn btn-outline-dark btn-sm" onclick="setDashboardTab('transactions')">View Full Record</button>
              </div>
              <div class="desktop-table-wrap">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                  <tr style="background: var(--color-ivory-100); border-bottom: 1px solid var(--color-stone-300); text-align: left;">
                    <th style="padding: 12px 18px;">Date</th>
                    <th style="padding: 12px 18px;">Reference</th>
                    <th style="padding: 12px 18px;">Description</th>
                    <th style="padding: 12px 18px; text-align: right;">Amount</th>
                  </tr>
                  ${transactions.slice(0, 4).map(t => `
                    <tr style="border-bottom: 1px solid var(--color-stone-300);">
                      <td style="padding: 12px 18px; color: var(--color-stone-500);">${t.timestamp.split('T')[0]}</td>
                      <td style="padding: 12px 18px; font-family: var(--font-mono);">${t.id}</td>
                      <td style="padding: 12px 18px;"><strong>${t.description}</strong></td>
                      <td style="padding: 12px 18px; text-align: right; font-family: var(--font-mono); font-weight: 600; color: ${t.direction === 'CREDIT' ? 'var(--color-emerald)' : 'var(--color-charcoal)'};">
                        ${t.direction === 'CREDIT' ? '+' : '-'}₦${t.amount.toLocaleString()}
                      </td>
                    </tr>
                  `).join('')}
                </table>
              </div>
              <div class="mobile-cards-list">
                ${transactions.slice(0, 4).map(t => `
                  <div class="mobile-ledger-card">
                    <div class="mobile-ledger-top">
                      <span style="font-size: 11px; color: var(--color-stone-500);">${t.timestamp.split('T')[0]}</span>
                      <span style="font-family: var(--font-mono); font-size: 11px; color: var(--color-stone-500);">${t.id}</span>
                    </div>
                    <strong style="font-size: 14px; color: var(--color-forest-900);">${t.description}</strong>
                    <div class="mobile-ledger-bottom">
                      <span style="font-size: 11px; color: var(--color-stone-500);">${t.paymentMethod || 'ABcube Ledger'}</span>
                      <span style="font-family: var(--font-mono); font-weight: 700; font-size: 15px; color: ${t.direction === 'CREDIT' ? 'var(--color-emerald)' : 'var(--color-charcoal)'};">
                        ${t.direction === 'CREDIT' ? '+' : '-'}₦${t.amount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- TAB 2: WALLET (OPTION 1) -->
          ${currentDashboardTab === 'wallet' ? `
            <div>
              <div style="background: var(--color-forest-850); color: #FFFFFF; border-radius: var(--radius-2xl); padding: clamp(20px, 4vw, 36px); margin-bottom: 32px; border: 1.5px solid var(--color-gold-500);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 12px; margin-bottom: 24px;">
                  <div>
                    <span style="font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-gold-400);">Available Stored Funds</span>
                    <div style="font-family: var(--font-mono); font-size: clamp(26px, 6vw, 42px); font-weight: 700; color: #FFFFFF; margin-top: 4px; word-break: break-word;">
                      ₦${user.walletBalance.toLocaleString()}.00
                    </div>
                  </div>
                  <div>
                    <span style="font-size: 12px; color: var(--color-stone-400);">Rail:</span>
                    <div style="font-size: 13px; color: var(--color-emerald); font-weight: 600;">Paystack &amp; NIP Verified</div>
                  </div>
                </div>

                <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                  <button class="btn btn-gold btn-lg" onclick="openFundModal()">
                    + Add Money to Wallet
                  </button>
                  <button class="btn btn-outline btn-lg" onclick="openWithdrawModal()">
                    Withdraw to Verified Bank
                  </button>
                </div>
              </div>

              <!-- Stored Value Card Graphic -->
              <div style="margin-bottom: 32px;">
                <h3 class="heading-serif" style="font-size: 22px; margin-bottom: 14px;">ABcube Stored Value Card</h3>
                <div class="digital-card-preview" style="max-width: 480px; padding: clamp(20px, 4vw, 32px);">
                  <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 20px;">
                    <span style="font-family: var(--font-serif); font-size: clamp(18px, 4vw, 22px); font-weight: 700; color: #FFFFFF; letter-spacing: 0.05em;">ABCUBE</span>
                    <span style="background: rgba(185, 154, 98, 0.2); border: 1px solid var(--color-gold-500); color: var(--color-gold-300); padding: 3px 8px; border-radius: var(--radius-full); font-size: 10px;">
                      DIGITAL PASS
                    </span>
                  </div>
                  <div style="font-size: 11px; color: var(--color-stone-400); text-transform: uppercase; letter-spacing: 0.1em;">Balance Available</div>
                  <div style="font-family: var(--font-mono); font-size: clamp(22px, 5vw, 30px); font-weight: 700; color: var(--color-gold-300); margin: 4px 0 18px; word-break: break-word;">
                    ₦${user.walletBalance.toLocaleString()}.00
                  </div>
                  <div style="display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; font-size: 12px; color: var(--color-ivory-200);">
                    <div>
                      <span style="display: block; font-size: 10px; text-transform: uppercase; color: var(--color-stone-400);">Card Holder</span>
                      <span>${user.name}</span>
                    </div>
                    <div style="text-align: right;">
                      <span style="display: block; font-size: 10px; text-transform: uppercase; color: var(--color-stone-400);">Status</span>
                      <span style="color: var(--color-emerald);">Active &amp; Insured</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Wallet Transaction Activity -->
              <div>
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 16px;">
                  <h3 class="heading-serif" style="font-size: 22px;">Recent Wallet Activity</h3>
                  <button class="btn btn-outline-dark btn-sm" onclick="setDashboardTab('transactions')">View Full Transaction Record</button>
                </div>
                <div class="desktop-table-wrap">
                  <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                    <tr style="background: var(--color-ivory-100); border-bottom: 1px solid var(--color-stone-300); text-align: left;">
                      <th style="padding: 12px 16px;">Date</th>
                      <th style="padding: 12px 16px;">Description</th>
                      <th style="padding: 12px 16px;">Method</th>
                      <th style="padding: 12px 16px; text-align: right;">Amount</th>
                    </tr>
                    ${transactions.slice(0, 5).map(t => `
                      <tr style="border-bottom: 1px solid var(--color-stone-300);">
                        <td style="padding: 12px 16px; color: var(--color-stone-500);">${t.timestamp.split('T')[0]}</td>
                        <td style="padding: 12px 16px;"><strong>${t.description}</strong></td>
                        <td style="padding: 12px 16px; color: var(--color-stone-500);">${t.paymentMethod || 'ABcube Wallet'}</td>
                        <td style="padding: 12px 16px; text-align: right; font-family: var(--font-mono); font-weight: 700; color: ${t.direction === 'CREDIT' ? 'var(--color-emerald)' : 'var(--color-charcoal)'};">
                          ${t.direction === 'CREDIT' ? '+' : '-'}₦${t.amount.toLocaleString()}
                        </td>
                      </tr>
                    `).join('')}
                  </table>
                </div>
                <div class="mobile-cards-list">
                  ${transactions.slice(0, 5).map(t => `
                    <div class="mobile-ledger-card">
                      <div class="mobile-ledger-top">
                        <span style="font-size: 11px; color: var(--color-stone-500);">${t.timestamp.split('T')[0]}</span>
                        <span style="font-size: 11px; background: var(--color-ivory-200); padding: 2px 8px; border-radius: var(--radius-full);">${t.paymentMethod || 'ABcube Wallet'}</span>
                      </div>
                      <strong style="font-size: 14px; color: var(--color-forest-900);">${t.description}</strong>
                      <div class="mobile-ledger-bottom">
                        <span style="font-family: var(--font-mono); font-size: 11px; color: var(--color-stone-500);">${t.id}</span>
                        <span style="font-family: var(--font-mono); font-weight: 700; font-size: 15px; color: ${t.direction === 'CREDIT' ? 'var(--color-emerald)' : 'var(--color-charcoal)'};">
                          ${t.direction === 'CREDIT' ? '+' : '-'}₦${t.amount.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          ` : ''}

          <!-- TAB 3: TRANSACTION RECORD (OPTION 2) -->
          ${currentDashboardTab === 'transactions' ? `
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 12px;">
                <div>
                  <h2 class="heading-serif section-heading-md">Transaction Record</h2>
                  <p style="font-size: 13px; color: var(--color-stone-500);">Complete audit ledger of wallet funding, service payments, subscriptions, and withdrawals.</p>
                </div>
                <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap; width: 100%; max-width: 440px;">
                  <select onchange="window.filterTransactions(this.value)" style="padding: 8px 12px; border-radius: var(--radius-md); border: 1px solid var(--color-stone-400); font-size: 13px; background: #fff; flex: 1 1 180px; max-width: 100%;">
                    <option value="ALL">All Transaction Types</option>
                    <option value="FUNDING">Wallet Funding</option>
                    <option value="SERVICE_PAYMENT">Service Payments</option>
                    <option value="SUBSCRIPTION_PAYMENT">Subscriptions</option>
                    <option value="WITHDRAWAL">Bank Withdrawals</option>
                    <option value="REFUND">Refunds</option>
                  </select>
                  <button class="btn btn-outline-dark btn-sm" onclick="showToast('Official Transaction Statement PDF generated.')">
                    Download PDF
                  </button>
                </div>
              </div>

              <!-- Desktop Full Audit Table (>= 768px) -->
              <div class="desktop-table-wrap">
                <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                  <tr style="background: var(--color-ivory-100); border-bottom: 1px solid var(--color-stone-300); text-align: left;">
                    <th style="padding: 14px 18px;">Date</th>
                    <th style="padding: 14px 18px;">Reference</th>
                    <th style="padding: 14px 18px;">Category</th>
                    <th style="padding: 14px 18px;">Description</th>
                    <th style="padding: 14px 18px;">Payment Method</th>
                    <th style="padding: 14px 18px; text-align: right;">Amount</th>
                    <th style="padding: 14px 18px; text-align: center;">Status</th>
                  </tr>
                  ${transactions.map(t => `
                    <tr style="border-bottom: 1px solid var(--color-stone-300);">
                      <td style="padding: 14px 18px; color: var(--color-stone-500);">${t.timestamp.replace('T', ' ').slice(0, 16)}</td>
                      <td style="padding: 14px 18px; font-family: var(--font-mono); font-weight: 600;">${t.id}</td>
                      <td style="padding: 14px 18px;"><span style="background: var(--color-ivory-200); padding: 2px 8px; border-radius: var(--radius-full); font-size: 11px;">${t.category}</span></td>
                      <td style="padding: 14px 18px;"><strong>${t.description}</strong></td>
                      <td style="padding: 14px 18px; color: var(--color-stone-500);">${t.paymentMethod || 'ABcube Ledger'}</td>
                      <td style="padding: 14px 18px; text-align: right; font-family: var(--font-mono); font-weight: 700; color: ${t.direction === 'CREDIT' ? 'var(--color-emerald)' : 'var(--color-charcoal)'};">
                        ${t.direction === 'CREDIT' ? '+' : '-'}₦${t.amount.toLocaleString()}
                      </td>
                      <td style="padding: 14px 18px; text-align: center;">
                        <span style="font-size: 10px; background: rgba(16, 185, 129, 0.15); color: var(--color-emerald-dark); padding: 2px 8px; border-radius: var(--radius-full); font-weight: 700;">
                          ${t.status}
                        </span>
                      </td>
                    </tr>
                  `).join('')}
                </table>
              </div>

              <!-- Mobile Responsive Transaction Cards (< 768px) -->
              <div class="mobile-cards-list">
                ${transactions.map(t => `
                  <div class="mobile-ledger-card">
                    <div class="mobile-ledger-top">
                      <span style="background: var(--color-ivory-200); color: var(--color-forest-800); padding: 3px 9px; border-radius: var(--radius-full); font-size: 10.5px; font-weight: 700;">
                        ${t.category}
                      </span>
                      <span style="font-size: 10px; background: rgba(16, 185, 129, 0.15); color: var(--color-emerald-dark); padding: 3px 8px; border-radius: var(--radius-full); font-weight: 700;">
                        ${t.status}
                      </span>
                    </div>
                    <div>
                      <div style="font-weight: 700; font-size: 15px; color: var(--color-forest-900); margin-bottom: 4px;">${t.description}</div>
                      <div style="font-size: 12px; color: var(--color-stone-500);">
                        <span>${t.timestamp.replace('T', ' ').slice(0, 16)}</span>
                        <span> • </span>
                        <span style="font-family: var(--font-mono); font-weight: 600;">${t.id}</span>
                      </div>
                    </div>
                    <div class="mobile-ledger-bottom">
                      <div style="font-size: 12px; color: var(--color-stone-500);">
                        Method: <strong style="color: var(--color-charcoal);">${t.paymentMethod || 'ABcube Ledger'}</strong>
                      </div>
                      <div style="font-family: var(--font-mono); font-size: 17px; font-weight: 700; color: ${t.direction === 'CREDIT' ? 'var(--color-emerald)' : 'var(--color-charcoal)'};">
                        ${t.direction === 'CREDIT' ? '+' : '-'}₦${t.amount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- TAB 4: RESERVATIONS (OPTION 3) -->
          ${currentDashboardTab === 'reservations' ? `
            <div>
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 20px;">
                <div>
                  <h2 class="heading-serif section-heading-md">Reservations</h2>
                  <p style="font-size: 13px; color: var(--color-stone-500);">Review and manage upcoming, completed, cancelled, and pending reservations.</p>
                </div>
                <button class="btn btn-gold btn-sm" onclick="navigate('experiences')">+ New Reservation</button>
              </div>

              <!-- Filter Tabs: All, Upcoming, Completed, Cancelled, Pending -->
              <div class="filter-tabs-container">
                <button class="filter-tab ${paramsFilter === 'ALL' ? 'active' : ''}" onclick="setReservationFilter('ALL')">All (${allBookings.length})</button>
                <button class="filter-tab ${paramsFilter === 'UPCOMING' ? 'active' : ''}" onclick="setReservationFilter('UPCOMING')">Upcoming (${allBookings.filter(b => b.status === 'UPCOMING').length})</button>
                <button class="filter-tab ${paramsFilter === 'COMPLETED' ? 'active' : ''}" onclick="setReservationFilter('COMPLETED')">Completed (${allBookings.filter(b => b.status === 'COMPLETED').length})</button>
                <button class="filter-tab ${paramsFilter === 'CANCELLED' ? 'active' : ''}" onclick="setReservationFilter('CANCELLED')">Cancelled (${allBookings.filter(b => b.status === 'CANCELLED').length})</button>
                <button class="filter-tab ${paramsFilter === 'PENDING' ? 'active' : ''}" onclick="setReservationFilter('PENDING')">Pending (${allBookings.filter(b => b.status === 'PENDING').length})</button>
              </div>

              <div style="display: flex; flex-direction: column; gap: 20px;">
                ${filteredBookings.length === 0 ? `
                  <div style="background: #FFFFFF; border-radius: var(--radius-xl); padding: 36px 20px; text-align: center; border: 1px dashed var(--color-stone-400);">
                    <p style="color: var(--color-stone-500);">No reservations found in this view.</p>
                    <button class="btn btn-gold btn-sm" style="margin-top: 12px;" onclick="navigate('experiences')">Explore Facilities &amp; Book</button>
                  </div>
                ` : filteredBookings.map(b => `
                  <div style="background: #FFFFFF; border-radius: var(--radius-xl); border: 1px solid var(--color-stone-300); padding: clamp(16px, 3vw, 24px); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
                    <div style="min-width: 0; flex: 1 1 240px;">
                      <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 6px;">
                        <span style="font-size: 11px; font-family: var(--font-mono); background: rgba(23,60,50,0.1); color: var(--color-forest-800); font-weight: 700; padding: 2px 8px; border-radius: var(--radius-full);">
                          ${b.id}
                        </span>
                        <span style="font-size: 11px; background: ${b.status === 'COMPLETED' ? 'rgba(16, 185, 129, 0.15)' : b.status === 'UPCOMING' ? 'rgba(185, 154, 98, 0.2)' : b.status === 'PENDING' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.1)'}; color: ${b.status === 'COMPLETED' ? 'var(--color-emerald-dark)' : b.status === 'UPCOMING' ? 'var(--color-gold-700)' : b.status === 'PENDING' ? 'var(--color-amber-dark)' : 'var(--color-crimson)'}; font-weight: 700; padding: 2px 8px; border-radius: var(--radius-full);">
                          ${b.status}
                        </span>
                        <span style="font-size: 11px; color: var(--color-stone-500);">• Paid: ₦${b.amountPaid.toLocaleString()}</span>
                      </div>

                      <h4 style="font-family: var(--font-serif); font-size: 22px; margin: 4px 0;">${b.facilityName}</h4>
                      <div style="font-size: 13px; color: var(--color-stone-500);">
                        Service: <strong>${b.serviceName}</strong> • Duration: <strong>${b.duration || '60 Mins'}</strong>
                      </div>
                      <div style="font-size: 13px; color: var(--color-charcoal); margin-top: 4px;">
                        📅 <strong>${b.date}</strong> at <strong>${b.time}</strong> • Guests: <strong>${b.guests}</strong>
                      </div>
                    </div>

                    <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                      <button class="btn btn-primary btn-sm" onclick="openPassModal('${b.id}')">
                        📱 View QR Pass
                      </button>
                      ${b.status === 'UPCOMING' ? `
                        <button class="btn btn-outline-dark btn-sm" onclick="onReschedule('${b.id}')">Reschedule</button>
                        <button class="btn btn-outline-dark btn-sm" style="color: var(--color-crimson);" onclick="onCancelBooking('${b.id}')">Cancel</button>
                      ` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- TAB 5: PROFILE SETTINGS (OPTION 4) -->
          ${currentDashboardTab === 'profile' ? `
            <div>
              <div style="margin-bottom: 24px;">
                <h2 class="heading-serif" style="font-size: 32px;">Profile Settings</h2>
                <p style="font-size: 13px; color: var(--color-stone-500);">View and manage your personal membership details, contact preferences, and destination bank.</p>
              </div>

              <div class="profile-card">
                <h3 class="heading-serif" style="font-size: 20px; margin-bottom: 20px;">Personal &amp; Contact Information</h3>
                
                <div class="profile-form-grid">
                  <div class="form-group-luxury">
                    <label>Full Name</label>
                    <input type="text" id="prof-name" class="luxury-input" value="${user.name}">
                  </div>
                  <div class="form-group-luxury">
                    <label>Membership Tier</label>
                    <input type="text" class="luxury-input" value="${user.roleTitle}" disabled style="background: var(--color-ivory-100); color: var(--color-forest-900); font-weight: 600;">
                  </div>
                  <div class="form-group-luxury">
                    <label>Email Address</label>
                    <input type="email" id="prof-email" class="luxury-input" value="${user.email || 'amina.bello@lagosmed.ng'}">
                  </div>
                  <div class="form-group-luxury">
                    <label>Phone Number (Nigeria)</label>
                    <input type="tel" id="prof-phone" class="luxury-input" value="${user.phone || '+234 803 555 0192'}">
                  </div>
                </div>

                <div class="form-group-luxury" style="margin-bottom: 24px;">
                  <label>Residential / Flagship Corridor Address</label>
                  <input type="text" id="prof-address" class="luxury-input" value="Bourdillon Road, Ikoyi, Lagos, Nigeria">
                </div>

                <h3 class="heading-serif" style="font-size: 20px; margin-bottom: 16px; padding-top: 16px; border-top: 1px solid var(--color-stone-300);">
                  Verified NIP Destination Bank (For Instant Wallet Withdrawals)
                </h3>

                <div class="profile-form-grid">
                  <div class="form-group-luxury">
                    <label>Bank Name</label>
                    <input type="text" class="luxury-input" value="Guaranty Trust Bank (GTBank)" disabled style="background: var(--color-ivory-100);">
                  </div>
                  <div class="form-group-luxury">
                    <label>Account Number</label>
                    <input type="text" class="luxury-input" value="0128844109" disabled style="background: var(--color-ivory-100); font-family: var(--font-mono);">
                  </div>
                </div>
                <div style="font-size: 12px; color: var(--color-emerald); font-weight: 600; margin-bottom: 24px;">
                  ✓ NIBSS Verification Active • Verified Name: AMINA BELLO
                </div>

                <div style="display: flex; justify-content: flex-end;">
                  <button class="btn btn-gold btn-lg" onclick="saveProfileSettings()">
                    Save Profile Changes
                  </button>
                </div>
              </div>
            </div>
          ` : ''}

          <!-- TAB 6: HELP & SUPPORT (OPTION 5) -->
          ${currentDashboardTab === 'support' ? `
            <div>
              <div style="margin-bottom: 24px;">
                <h2 class="heading-serif" style="font-size: 32px;">Help &amp; Support</h2>
                <p style="font-size: 13px; color: var(--color-stone-500);">24/7 dedicated concierge desk, facility hours, and member inquiries.</p>
              </div>

              <!-- Support Channels Grid -->
              <div class="support-grid">
                <div class="support-contact-card">
                  <span class="support-icon">📞</span>
                  <strong style="font-size: 16px; color: var(--color-forest-900);">VIP Concierge Phone</strong>
                  <p style="font-size: 13px; color: var(--color-stone-500);">Direct line for instant table reservations, court bookings, and spa appointments.</p>
                  <a href="tel:+234800222823" style="font-family: var(--font-mono); font-weight: 700; color: var(--color-gold-600); text-decoration: none;">+234 800 ABCUBE VIP</a>
                </div>

                <div class="support-contact-card">
                  <span class="support-icon">💬</span>
                  <strong style="font-size: 16px; color: var(--color-forest-900);">WhatsApp Concierge</strong>
                  <p style="font-size: 13px; color: var(--color-stone-500);">Fast assistance for guest passes, lost items, and private event bookings.</p>
                  <a href="#" onclick="showToast('WhatsApp concierge chat opened.')" style="font-weight: 600; color: var(--color-emerald); text-decoration: none;">+234 812 345 6789 (Live)</a>
                </div>

                <div class="support-contact-card">
                  <span class="support-icon">📍</span>
                  <strong style="font-size: 16px; color: var(--color-forest-900);">Clubhouse Desk</strong>
                  <p style="font-size: 13px; color: var(--color-stone-500);">Main Reception, Victoria Island / Ikoyi Flagship Corridor, Lagos.</p>
                  <span style="font-size: 12px; color: var(--color-forest-800); font-weight: 600;">Daily: 06:00 – 02:00</span>
                </div>
              </div>

              <!-- Interactive Support Inquiry Dispatch Form -->
              <div class="profile-card" style="margin-bottom: 32px;">
                <h3 class="heading-serif" style="font-size: 20px; margin-bottom: 16px;">Send Message to Member Services</h3>
                <div class="form-group-luxury" style="margin-bottom: 16px;">
                  <label>Inquiry Category</label>
                  <select id="support-topic" class="luxury-input">
                    <option value="Booking">Reservation / Rescheduling Assistance</option>
                    <option value="Wallet">Digital Wallet &amp; Bank Withdrawal Question</option>
                    <option value="Membership">Membership Privileges &amp; Tiers</option>
                    <option value="Facility">Facility Equipment &amp; Dietary Requirements</option>
                  </select>
                </div>
                <div class="form-group-luxury" style="margin-bottom: 20px;">
                  <label>Message / Details</label>
                  <textarea id="support-msg" class="luxury-input" rows="4" placeholder="How can the concierge team assist you today?"></textarea>
                </div>
                <button class="btn btn-gold btn-lg" onclick="submitSupportInquiry()">
                  Submit Inquiry to Concierge Desk
                </button>
              </div>

              <!-- FAQs -->
              <h3 class="heading-serif" style="font-size: 22px; margin-bottom: 16px;">Frequently Asked Questions</h3>
              <div class="faq-card">
                <div class="faq-q">Can non-members make reservations at ABcube?</div>
                <div class="faq-a">Yes. While club members enjoy preferential booking windows, complimentary credits, and discounts, non-member guests can reserve sessions and purchase daily or weekly passes directly on the platform.</div>
              </div>
              <div class="faq-card">
                <div class="faq-q">Do my digital wallet funds expire?</div>
                <div class="faq-a">No. Stored value deposited into your ABcube Wallet never expires, can be spent across all six facilities, and can be withdrawn back to your verified bank account at any time.</div>
              </div>
              <div class="faq-card">
                <div class="faq-q">What is the reservation cancellation SLA?</div>
                <div class="faq-a">Cancellations made at least 4 hours prior to your scheduled slot are 100% refunded instantaneously back into your ABcube Digital Wallet.</div>
              </div>
            </div>
          ` : ''}
        </main>
      </div>
    `;
  }

  // Profile Settings Saver
  window.saveProfileSettings = function() {
    const newName = document.getElementById('prof-name')?.value;
    const newEmail = document.getElementById('prof-email')?.value;
    const newPhone = document.getElementById('prof-phone')?.value;
    if (newName) store.currentUser.name = newName;
    if (newEmail) store.currentUser.email = newEmail;
    if (newPhone) store.currentUser.phone = newPhone;
    showToast('Profile settings saved successfully!');
    render();
  };

  // Support Inquiry Dispatcher
  window.submitSupportInquiry = function() {
    const topic = document.getElementById('support-topic')?.value || 'General';
    const msg = document.getElementById('support-msg')?.value;
    if (!msg || msg.trim().length === 0) {
      alert('Please enter a brief message for the concierge team.');
      return;
    }
    showToast(`Inquiry regarding ${topic} dispatched to VIP Concierge. SLA response: < 15 mins.`);
    document.getElementById('support-msg').value = '';
  };

  // ==========================================
  // VIEW: 10. Admin Master Dispatch Grid
  // ==========================================
  function renderAdminGrid() {
    const dispatchRows = [
      { resource: 'Tennis Court 1 (Clay)', slots: [
        { time: '07:00', text: 'A. Bello (Checked In)', state: 'checked' },
        { time: '09:00', text: 'M. Cole (#8942)', state: 'booked' },
        { time: '18:00', text: 'Dr. Amina Bello (#8941)', state: 'booked' }
      ]},
      { resource: 'Tennis Court 2 (Hard)', slots: [
        { time: '08:00', text: 'K. Adams (#8945)', state: 'booked' },
        { time: '17:00 - 19:00', text: 'Youth Clinic', state: 'clinic' }
      ]},
      { resource: 'Football Pitch 2 (7-a-side)', slots: [
        { time: '19:00', text: 'Emeka Okafor (Squad)', state: 'booked' }
      ]},
      { resource: 'Spa Suite 1 (Therapy)', slots: [
        { time: '08:00', text: 'Dr. Amina Bello', state: 'checked' }
      ]}
    ];

    appContainer.innerHTML = `
      <div class="page-section-pad">
        <div class="container">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-bottom: 28px;">
            <div>
              <span style="font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-gold-600); font-weight: bold;">Concierge Terminal</span>
              <h1 class="heading-serif section-heading-md">Master Facility Dispatch Calendar</h1>
            </div>
            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
              <button class="btn btn-gold btn-sm" onclick="openScannerModal()">
                📷 Launch QR Pass Scanner (&lt; 2s Check-In)
              </button>
              <button class="btn btn-outline-dark btn-sm" onclick="navigate('portal-dashboard')">Back to Portal</button>
            </div>
          </div>

          <div class="desktop-table-wrap" style="padding: 24px;">
            <h3 style="font-size: 18px; margin-bottom: 16px;">Today's Timeline Grid — Saturday, 28 Nov 2026</h3>
            <table style="width: 100%; border-collapse: collapse; font-size: 12px; text-align: center;">
              <tr style="background: var(--color-ivory-100); border-bottom: 2px solid var(--color-stone-300);">
                <th style="padding: 12px; text-align: left; width: 180px;">Resource</th>
                <th style="padding: 12px;">07:00</th>
                <th style="padding: 12px;">08:00</th>
                <th style="padding: 12px;">09:00</th>
                <th style="padding: 12px;">17:00</th>
                <th style="padding: 12px;">18:00</th>
                <th style="padding: 12px;">19:00</th>
              </tr>
              <tr style="border-bottom: 1px solid var(--color-stone-300);">
                <td style="padding: 14px; text-align: left; font-weight: 600;">Tennis Court 1 (Clay)</td>
                <td style="background: rgba(16, 185, 129, 0.15); color: var(--color-emerald-dark); font-weight: bold;">A. Bello (Checked In)</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="background: rgba(23,60,50,0.1);">M. Cole (#8942)</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="background: rgba(23,60,50,0.2); font-weight: bold;">Dr. Amina Bello (#8941)</td>
                <td style="color: var(--color-stone-400);">Available</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--color-stone-300);">
                <td style="padding: 14px; text-align: left; font-weight: 600;">Tennis Court 2 (Hard)</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="background: rgba(23,60,50,0.1);">K. Adams (#8945)</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="background: rgba(245, 158, 11, 0.2);">Youth Clinic</td>
                <td style="background: rgba(245, 158, 11, 0.2);">Youth Clinic</td>
                <td style="color: var(--color-stone-400);">Available</td>
              </tr>
              <tr style="border-bottom: 1px solid var(--color-stone-300);">
                <td style="padding: 14px; text-align: left; font-weight: 600;">Football Pitch 2 (7-a-side)</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="background: rgba(23,60,50,0.2); font-weight: bold;">Emeka Okafor (Squad)</td>
              </tr>
              <tr>
                <td style="padding: 14px; text-align: left; font-weight: 600;">Spa Suite 1 (Therapy)</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="background: rgba(16, 185, 129, 0.15); color: var(--color-emerald-dark); font-weight: bold;">Dr. Amina Bello</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="color: var(--color-stone-400);">Available</td>
                <td style="color: var(--color-stone-400);">Available</td>
              </tr>
            </table>
          </div>

          <div class="mobile-cards-list">
            ${dispatchRows.map(row => `
              <div class="mobile-ledger-card">
                <strong style="font-family: var(--font-serif); font-size: 18px; color: var(--color-forest-900);">${row.resource}</strong>
                <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 6px;">
                  ${row.slots.map(s => `
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; background: var(--color-ivory-100); padding: 8px 12px; border-radius: var(--radius-md); font-size: 12px;">
                      <span style="font-family: var(--font-mono); font-weight: 700;">${s.time}</span>
                      <span style="font-weight: 600; color: ${s.state === 'checked' ? 'var(--color-emerald-dark)' : 'var(--color-forest-800)'};">${s.text}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================
  // VIEW: 11. Admin Finance & Wallet Audit
  // ==========================================
  function renderAdminFinance() {
    appContainer.innerHTML = `
      <div class="page-section-pad">
        <div class="container">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-bottom: 28px;">
            <div>
              <span style="font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-gold-600); font-weight: bold;">Financial Operations</span>
              <h1 class="heading-serif section-heading-md">Wallet Ledger &amp; Gateway Float Audit</h1>
            </div>
            <button class="btn btn-outline-dark btn-sm" onclick="navigate('portal-dashboard')">Back to Portal</button>
          </div>

          <div class="metrics-row">
            <div class="kpi-card forest-card">
              <span style="font-size: 12px; color: var(--color-gold-300);">Total Customer Float Held</span>
              <div style="font-family: var(--font-mono); font-size: clamp(22px, 5vw, 30px); font-weight: 700; margin: 8px 0; word-break: break-word;">₦48,250,000.00</div>
              <span style="font-size: 12px; color: var(--color-ivory-200);">Across 412 customer wallets</span>
            </div>
            <div class="kpi-card">
              <span style="font-size: 12px; color: var(--color-stone-500);">Today's Gateway Deposits</span>
              <div style="font-family: var(--font-mono); font-size: clamp(22px, 5vw, 30px); font-weight: 700; color: var(--color-emerald); margin: 8px 0; word-break: break-word;">+₦3,450,000.00</div>
              <span style="font-size: 12px; color: var(--color-stone-500);">100% Reconciled via Paystack</span>
            </div>
            <div class="kpi-card">
              <span style="font-size: 12px; color: var(--color-stone-500);">Pending Withdrawals (&gt; ₦250k)</span>
              <div style="font-family: var(--font-mono); font-size: clamp(22px, 5vw, 30px); font-weight: 700; color: var(--color-amber); margin: 8px 0;">1 Request</div>
              <span style="font-size: 12px; color: var(--color-stone-500);">SLA: Under 2 Hours</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================
  // MODAL HANDLERS
  // ==========================================

  // Slot Reservation Modal
  window.onSelectSlot = function(facilitySlug, slotTime, selectedDate) {
    selectedDate = selectedDate || selectedReservationDate;
    store.acquireSlotHold(facilitySlug, slotTime, selectedDate);
    openBookingCheckoutModal(facilitySlug, slotTime, selectedDate);
  };

  function openBookingCheckoutModal(facilitySlug, slotTime, selectedDate) {
    const fac = window.ABCUBE_DATA.facilities.find(f => f.slug === facilitySlug);
    const user = store.currentUser;
    const isPeak = slotTime.includes('17:') || slotTime.includes('18:') || slotTime.includes('19:') || slotTime.includes('20:');
    const baseRate = isPeak ? fac.pricing.nonMemberPeak : fac.pricing.nonMemberStandard;

    let perkDiscount = 0;
    let isFree = false;
    let perkLabel = "Standard Non-Member Rate";

    // Check facility active subscription first
    const activeSub = store.userSubscriptions.find(s => s.facilityId === fac.id && s.status === 'ACTIVE' && s.sessionsRemaining > 0);
    if (activeSub) {
      isFree = true;
      perkLabel = `Covered by ${activeSub.type} (${activeSub.sessionsRemaining} sessions left)`;
    } else if (user.role === 'VIP_MEMBER') {
      if ((facilitySlug === 'tennis' || facilitySlug === 'football') && user.entitlements.tennisHours > 0) {
        isFree = true;
        perkLabel = `VIP Complimentary Hour (${user.entitlements.tennisHours} credits remaining)`;
      } else if (facilitySlug === 'spa' && user.entitlements.spaCredits > 0) {
        isFree = true;
        perkLabel = `VIP Complimentary Spa Session (${user.entitlements.spaCredits} credits remaining)`;
      } else {
        perkDiscount = baseRate * (fac.pricing.vipDiscount || 0.25);
        perkLabel = "VIP Member 25-30% Discount";
      }
    }

    const netDue = isFree ? 0 : (baseRate - perkDiscount);
    const canSplit = !isFree && user.walletBalance > 0 && user.walletBalance < netDue;

    activeBookingContext = { facilitySlug, slotTime, selectedDate, netDue, canSplit };

    const body = document.getElementById('booking-modal-body');
    body.innerHTML = `
      <div style="background: #FFFBEB; border: 1px solid var(--color-amber); border-radius: var(--radius-md); padding: 12px; margin-bottom: 20px; font-size: 13px; color: #78350F; display: flex; align-items: center; justify-content: space-between;">
        <span>⏱️ Temporary Slot Hold: <strong id="modal-timer">10:00</strong> remaining</span>
        <span style="font-size: 11px; background: var(--color-amber); color: #fff; padding: 1px 6px; border-radius: var(--radius-sm);">LOCKED</span>
      </div>

      <div style="margin-bottom: 20px;">
        <h4 style="font-family: var(--font-serif); font-size: 20px; margin-bottom: 4px;">${fac.name}</h4>
        <div style="font-size: 13px; color: var(--color-stone-500);">
          Date: <strong>${selectedDate}</strong> • Slot: <strong>${slotTime}</strong> • Duration: <strong>${fac.duration || '60 Mins'}</strong>
        </div>
      </div>

      <div style="background: var(--color-ivory-100); border-radius: var(--radius-md); padding: 16px; margin-bottom: 20px; font-size: 13px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
          <span>Standard Base Rate:</span>
          <span style="font-family: var(--font-mono);">₦${baseRate.toLocaleString()}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px; color: var(--color-emerald);">
          <span>Privilege Applied:</span>
          <span>${perkLabel}</span>
        </div>
        <div style="border-top: 1px solid var(--color-stone-300); padding-top: 8px; margin-top: 8px; display: flex; justify-content: space-between; font-weight: 700; font-size: 16px;">
          <span>Total Net Due:</span>
          <span style="font-family: var(--font-mono); color: var(--color-forest-900);">₦${netDue.toLocaleString()}</span>
        </div>
      </div>

      ${netDue === 0 ? `
        <button class="btn btn-gold btn-lg" style="width: 100%;" onclick="confirmBookingAction('FREE')">
          Confirm Reservation with Privilege & Issue Pass
        </button>
      ` : `
        <label style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: var(--color-stone-500); display: block; margin-bottom: 8px;">Select Payment Method</label>
        
        <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
          ${user.walletBalance >= netDue ? `
            <label style="display: flex; align-items: center; gap: 10px; padding: 12px; border: 1.5px solid var(--color-gold-500); border-radius: var(--radius-md); cursor: pointer; background: var(--color-ivory-50);">
              <input type="radio" name="pay_choice" value="WALLET" checked>
              <div>
                <strong>Pay with ABcube Wallet</strong>
                <div style="font-size: 12px; color: var(--color-stone-500);">Available Balance: ₦${user.walletBalance.toLocaleString()}</div>
              </div>
            </label>
          ` : `
            <label style="display: flex; align-items: center; gap: 10px; padding: 12px; border: 1px solid var(--color-stone-300); border-radius: var(--radius-md); opacity: 0.6;">
              <input type="radio" name="pay_choice" disabled>
              <div>
                <strong>ABcube Wallet (Insufficient: ₦${user.walletBalance.toLocaleString()})</strong>
              </div>
            </label>
          `}

          ${canSplit ? `
            <label style="display: flex; align-items: center; gap: 10px; padding: 12px; border: 1.5px solid var(--color-emerald); border-radius: var(--radius-md); cursor: pointer; background: rgba(16, 185, 129, 0.05);">
              <input type="radio" name="pay_choice" value="SPLIT" checked>
              <div>
                <strong style="color: var(--color-emerald-dark);">Split Payment (Recommended)</strong>
                <div style="font-size: 12px; color: var(--color-stone-500);">Use ₦${user.walletBalance.toLocaleString()} from Wallet + pay ₦${(netDue - user.walletBalance).toLocaleString()} via Card</div>
              </div>
            </label>
          ` : ''}

          <label style="display: flex; align-items: center; gap: 10px; padding: 12px; border: 1px solid var(--color-stone-300); border-radius: var(--radius-md); cursor: pointer;">
            <input type="radio" name="pay_choice" value="GATEWAY" ${!canSplit && user.walletBalance < netDue ? 'checked' : ''}>
            <div>
              <strong>Paystack Gateway</strong>
              <div style="font-size: 12px; color: var(--color-stone-500);">Card, USSD, or direct NGN Bank Transfer</div>
            </div>
          </label>
        </div>

        <button class="btn btn-gold btn-lg" style="width: 100%;" onclick="confirmBookingAction()">
          Authorize Payment & Confirm Reservation
        </button>
      `}
    `;

    bookingModal.classList.add('active');
  }

  window.confirmBookingAction = function(type) {
    if (!activeBookingContext) return;
    const choice = type === 'FREE' ? 'FREE' : document.querySelector('input[name="pay_choice"]:checked')?.value || 'WALLET';
    
    try {
      const splitAmount = choice === 'SPLIT' ? store.currentUser.walletBalance : 0;
      const booking = store.createBooking(
        activeBookingContext.facilitySlug,
        activeBookingContext.slotTime,
        activeBookingContext.selectedDate,
        choice,
        splitAmount
      );
      bookingModal.classList.remove('active');
      showToast(`Reservation confirmed for ${booking.facilityName} on ${booking.date}! Ref: ${booking.id}`);
      navigate('portal-bookings');
      setTimeout(() => openPassModal(booking.id), 400);
    } catch (e) {
      alert(e.message);
    }
  };

  // Facility Subscription Modal (Daily, Weekly, Monthly)
  window.openSubscriptionModal = function(facilitySlug, subType) {
    const fac = window.ABCUBE_DATA.facilities.find(f => f.slug === facilitySlug);
    const sub = fac.subscriptions[subType];
    const user = store.currentUser;

    activeSubContext = { facilitySlug, subType, price: sub.price };

    const body = document.getElementById('subscription-modal-body');
    body.innerHTML = `
      <div style="margin-bottom: 20px;">
        <span class="sub-badge">${sub.badge}</span>
        <h4 style="font-family: var(--font-serif); font-size: 24px; color: var(--color-forest-900); margin: 6px 0;">${fac.name} — ${sub.title}</h4>
        <div style="font-family: var(--font-mono); font-size: 26px; font-weight: 700; color: var(--color-forest-800);">
          ₦${sub.price.toLocaleString()} <span style="font-size: 13px; color: var(--color-stone-500);">/ ${sub.period}</span>
        </div>
      </div>

      <!-- Select Subscription Start Date via Interactive Calendar -->
      <label style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: var(--color-stone-500); display: block; margin-bottom: 8px;">
        Select Subscription Start Date
      </label>
      <div id="sub-calendar-mount"></div>
      <div style="font-size: 12px; color: var(--color-forest-800); margin-bottom: 16px;">
        Start Date Selected: <strong id="sub-date-display">${selectedSubStartDate}</strong>
      </div>

      <div style="background: var(--color-ivory-100); border-radius: var(--radius-md); padding: 14px; margin-bottom: 20px; font-size: 13px;">
        <div style="font-weight: 600; margin-bottom: 6px; color: var(--color-forest-900);">Included Package Entitlements:</div>
        <ul style="padding-left: 18px; margin: 0; line-height: 1.6; color: var(--color-charcoal);">
          ${sub.benefits.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>

      <label style="font-size: 12px; font-weight: 600; text-transform: uppercase; color: var(--color-stone-500); display: block; margin-bottom: 8px;">Payment Rail</label>
      <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px;">
        ${user.walletBalance >= sub.price ? `
          <label style="display: flex; align-items: center; gap: 10px; padding: 12px; border: 1.5px solid var(--color-gold-500); border-radius: var(--radius-md); cursor: pointer; background: var(--color-ivory-50);">
            <input type="radio" name="sub_pay_choice" value="WALLET" checked>
            <div>
              <strong>Pay with ABcube Wallet</strong>
              <div style="font-size: 12px; color: var(--color-stone-500);">Available Balance: ₦${user.walletBalance.toLocaleString()}</div>
            </div>
          </label>
        ` : `
          <label style="display: flex; align-items: center; gap: 10px; padding: 12px; border: 1px solid var(--color-stone-300); border-radius: var(--radius-md); opacity: 0.6;">
            <input type="radio" name="sub_pay_choice" disabled>
            <div>
              <strong>ABcube Wallet (Insufficient: ₦${user.walletBalance.toLocaleString()})</strong>
            </div>
          </label>
        `}

        <label style="display: flex; align-items: center; gap: 10px; padding: 12px; border: 1px solid var(--color-stone-300); border-radius: var(--radius-md); cursor: pointer;">
          <input type="radio" name="sub_pay_choice" value="GATEWAY" ${user.walletBalance < sub.price ? 'checked' : ''}>
          <div>
            <strong>Paystack Gateway</strong>
            <div style="font-size: 12px; color: var(--color-stone-500);">Pay with Debit Card / Bank Transfer</div>
          </div>
        </label>
      </div>

      <button class="btn btn-gold btn-lg" style="width: 100%;" onclick="confirmSubscriptionAction()">
        Activate ${sub.period} Subscription Now
      </button>
    `;

    subModal.classList.add('active');

    renderInteractiveCalendar('sub-calendar-mount', selectedSubStartDate, (dateStr) => {
      selectedSubStartDate = dateStr;
      const display = document.getElementById('sub-date-display');
      if (display) display.textContent = dateStr;
    });
  };

  window.confirmSubscriptionAction = function() {
    if (!activeSubContext) return;
    const choice = document.querySelector('input[name="sub_pay_choice"]:checked')?.value || 'WALLET';

    try {
      const newSub = store.purchaseSubscription(
        activeSubContext.facilitySlug,
        activeSubContext.subType,
        selectedSubStartDate,
        choice
      );
      subModal.classList.remove('active');
      showToast(`🎉 Subscription activated! ${newSub.type} is now active until ${newSub.expiryDate}.`);
      navigate('portal-dashboard');
    } catch (e) {
      alert(e.message);
    }
  };

  // Fund Wallet Modal
  window.openFundModal = function() {
    fundModal.classList.add('active');
  };

  window.submitFund = function(amount) {
    try {
      const res = store.fundWallet(amount);
      fundModal.classList.remove('active');
      showToast(`Wallet credited with ₦${amount.toLocaleString()}! New Balance: ₦${res.newBalance.toLocaleString()}`);
    } catch (e) {
      alert(e.message);
    }
  };

  // Withdraw Modal
  window.openWithdrawModal = function() {
    withdrawModal.classList.add('active');
  };

  window.submitWithdraw = function(amount) {
    try {
      const bank = store.currentUser.savedBanks[0] || { bankName: "GTBank", accountNumber: "0128844109" };
      const res = store.withdrawToBank(amount, bank);
      withdrawModal.classList.remove('active');
      showToast(`Withdrawal of ₦${amount.toLocaleString()} processed! Payout SLA: Instant (< 2 mins)`);
    } catch (e) {
      alert(e.message);
    }
  };

  // QR Pass Modal
  window.openPassModal = function(bookingId) {
    const booking = store.bookings.find(b => b.id === bookingId);
    if (!booking) return;

    const passContent = document.getElementById('pass-modal-content');
    passContent.innerHTML = `
      <div class="ticket-pass" style="box-shadow: none;">
        <div class="ticket-header">
          <div>
            <span style="font-size: 10px; letter-spacing: 0.1em; text-transform: uppercase;">RESERVATION PASS</span>
            <h3 style="font-family: var(--font-serif); font-size: 24px; color: #fff;">${booking.facilityName}</h3>
          </div>
          <span style="font-size: 11px; background: var(--color-gold-500); color: var(--color-forest-900); font-weight: 700; padding: 3px 10px; border-radius: var(--radius-full);">
            ${booking.status}
          </span>
        </div>
        <div class="ticket-body" style="text-align: center;">
          <div style="margin-bottom: 16px;">
            <strong style="font-size: 16px; display: block;">${booking.customerName}</strong>
            <span style="font-size: 12px; color: var(--color-stone-500);">${booking.tier}</span>
          </div>

          <div style="display: flex; justify-content: space-around; flex-wrap: wrap; gap: 12px; font-size: 13px; background: var(--color-ivory-100); padding: 12px; border-radius: var(--radius-md); margin-bottom: 20px;">
            <div>
              <span style="font-size: 11px; color: var(--color-stone-500); display: block;">DATE</span>
              <strong>${booking.date}</strong>
            </div>
            <div>
              <span style="font-size: 11px; color: var(--color-stone-500); display: block;">TIME & DURATION</span>
              <strong>${booking.time}</strong>
            </div>
            <div>
              <span style="font-size: 11px; color: var(--color-stone-500); display: block;">REF</span>
              <strong style="font-family: var(--font-mono);">${booking.id.split('-').pop()}</strong>
            </div>
          </div>

          <!-- Dynamic SVG QR Code Simulation -->
          <div style="background: #FFFFFF; border: 2px dashed var(--color-gold-500); border-radius: var(--radius-lg); padding: 20px; display: inline-block; margin-bottom: 20px;">
            <svg width="180" height="180" viewBox="0 0 100 100" style="display: block;">
              <rect width="100" height="100" fill="#FFFFFF"/>
              <rect x="10" y="10" width="25" height="25" fill="#173C32"/>
              <rect x="15" y="15" width="15" height="15" fill="#FFFFFF"/>
              <rect x="18" y="18" width="9" height="9" fill="#173C32"/>

              <rect x="65" y="10" width="25" height="25" fill="#173C32"/>
              <rect x="70" y="15" width="15" height="15" fill="#FFFFFF"/>
              <rect x="73" y="18" width="9" height="9" fill="#173C32"/>

              <rect x="10" y="65" width="25" height="25" fill="#173C32"/>
              <rect x="15" y="70" width="15" height="15" fill="#FFFFFF"/>
              <rect x="18" y="73" width="9" height="9" fill="#173C32"/>

              <rect x="42" y="12" width="6" height="6" fill="#173C32"/>
              <rect x="52" y="18" width="6" height="6" fill="#173C32"/>
              <rect x="42" y="32" width="16" height="6" fill="#173C32"/>
              <rect x="12" y="44" width="8" height="6" fill="#173C32"/>
              <rect x="28" y="44" width="6" height="12" fill="#173C32"/>
              <rect x="44" y="48" width="12" height="12" fill="#173C32"/>
              <rect x="65" y="44" width="20" height="6" fill="#173C32"/>
              <rect x="75" y="60" width="15" height="6" fill="#173C32"/>
              <rect x="65" y="75" width="25" height="15" fill="#173C32"/>
              <rect x="44" y="75" width="8" height="15" fill="#173C32"/>
            </svg>
            <span style="font-size: 11px; font-family: var(--font-mono); color: var(--color-stone-500); display: block; margin-top: 8px;">
              ${booking.qrToken}
            </span>
          </div>

          <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;">
            <button class="btn btn-outline-dark btn-sm" onclick="showToast('Pass added to Apple Wallet!')">
               Add to Apple Wallet
            </button>
            <button class="btn btn-outline-dark btn-sm" onclick="showToast('Pass saved to Google Wallet!')">
              Save to Google Wallet
            </button>
          </div>
        </div>
      </div>
    `;

    passModal.classList.add('active');
  };

  // Auth Modals
  window.openLoginModal = function() {
    loginModal.classList.add('active');
  };

  window.openSignupModal = function() {
    loginModal.classList.remove('active');
    signupModal.classList.add('active');
  };

  window.onLoginSubmit = function() {
    loginModal.classList.remove('active');
    isAuthenticated = true;
    safeStorage.set('abcube_auth', 'true');
    showToast(`Welcome back, ${store.currentUser.name}!`);
    navigate('home');
  };

  window.onSignupSubmit = function() {
    const name = document.getElementById('signup-name')?.value || "Tunde Adeleke";
    signupModal.classList.remove('active');
    store.currentUser.name = name;
    isAuthenticated = true;
    safeStorage.set('abcube_auth', 'true');
    showToast(`Welcome to ABcube, ${name}! Your account is active.`);
    navigate('home');
  };

  window.onLogout = function() {
    isAuthenticated = false;
    safeStorage.remove('abcube_auth');
    showToast('You have been securely signed out. Returning to Welcome screen.');
    navigate('welcome');
  };

  // QR Scanner Modal for Admin
  window.openScannerModal = function() {
    scannerModal.classList.add('active');
  };

  window.simulateScanPass = function(qrToken) {
    const res = store.checkInGuest(qrToken || 'ABC:TNN:8941:VALID');
    scannerModal.classList.remove('active');
    if (res.success) {
      showToast(`✅ Verified: ${res.booking.customerName} checked in for ${res.booking.facilityName}!`);
      render();
    } else {
      alert(`Check-in Alert: ${res.message}`);
    }
  };

  // Reschedule & Cancellation Handlers
  window.onReschedule = function(bookingId) {
    const newDate = prompt("Enter new preferred date (YYYY-MM-DD):", "2026-11-30");
    const newSlot = prompt("Enter new preferred slot (e.g. '19:00 - 20:00'):", "19:00 - 20:00");
    if (newSlot) {
      store.rescheduleBooking(bookingId, newDate, newSlot);
      showToast("Reservation rescheduled successfully to " + newDate + " at " + newSlot);
      render();
    }
  };

  window.onCancelBooking = function(bookingId) {
    if (confirm("Are you sure you want to cancel? Refund will be credited automatically to your ABcube Wallet.")) {
      const res = store.cancelBooking(bookingId);
      showToast(`Reservation cancelled. Refund credited to your wallet.`);
      render();
    }
  };

  // Toast System
  window.showToast = function(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✦</span> <div>${msg}</div>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 4000);
  };

  // Persona Switcher
  if (personaSelect) {
    personaSelect.value = store.currentPersonaKey;
    personaSelect.addEventListener('change', (e) => {
      store.switchPersona(e.target.value);
      showToast(`Switched active profile to ${store.currentUser.name} (${store.currentUser.roleTitle})`);
      render();
    });
  }

  // Subscribe Store Changes
  store.subscribe(() => {
    updateHeader();
  });

  // Modal Closers
  document.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
      }
    });
  });

  // Initial Boot
  render();
});

/* ============================================================
   [BRAND NAME] — App JavaScript
   SPA router + all page renderers + interactivity
   ============================================================ */

'use strict';

// ── State ──────────────────────────────────────────────────
const State = {
  currentRoute: '/',
  user: { name: 'Priya Sharma', email: 'priya@example.com', plan: 'Standard Plan', address: '304, Green Valley Apts, Andheri West, Mumbai' },
  pickup: { wasteType: null, quantity: null, date: null, time: null },
  requestStep: 1,
  collectorRadiusKm: 10,
  dailySubscriptionTasks: [
    { id: 'dst-001', name: 'Priya Sharma', phone: '+91 98765 43210', addr: '304, Green Valley Apts, Andheri West', dist: 1.2, plan: 'Standard Daily Plan', slot: '6:00 AM – 10:00 AM', waste: 'Mixed Waste', status: 'PENDING', completedAt: null, completedBy: null },
    { id: 'dst-002', name: 'Rahul Khanna', phone: '+91 87654 32109', addr: '102, Lokhandwala Complex, Andheri W', dist: 2.8, plan: 'Standard Daily Plan', slot: '6:00 AM – 10:00 AM', waste: 'Dry Waste', status: 'PENDING', completedAt: null, completedBy: null },
    { id: 'dst-003', name: 'Ananya Mehta', phone: '+91 76543 21098', addr: '501, Juhu Tara Road, Juhu', dist: 4.5, plan: 'Family Daily Plan', slot: '7:00 AM – 11:00 AM', waste: 'Mixed Waste', status: 'PENDING', completedAt: null, completedBy: null },
    { id: 'dst-004', name: 'Suresh Bose', phone: '+91 65432 10987', addr: '12, Link Heights, Versova', dist: 7.1, plan: 'Standard Daily Plan', slot: '8:00 AM – 12:00 PM', waste: 'Plastic Waste', status: 'PENDING', completedAt: null, completedBy: null },
    { id: 'dst-005', name: 'Kavitha Rao', phone: '+91 54321 09876', addr: '402, Seven Bungalows, Versova', dist: 9.4, plan: 'Essential Daily Plan', slot: '8:00 AM – 12:00 PM', waste: 'Mixed Waste', status: 'PENDING', completedAt: null, completedBy: null },
    { id: 'dst-006', name: 'Arjun Tiwari', phone: '+91 43210 98765', addr: '204, Vile Parle West', dist: 13.5, plan: 'Standard Daily Plan', slot: '9:00 AM – 1:00 PM', waste: 'Mixed Waste', status: 'PENDING', completedAt: null, completedBy: null },
  ]
};

// ── Router ─────────────────────────────────────────────────
const routes = {
  '/':               renderMarketing,
  '/about':          renderAbout,
  '/how-it-works':   renderHowItWorks,
  '/services':       renderServices,
  '/daily-collection': renderDailyCollection,
  '/on-demand':      renderOnDemand,
  '/recycling-page': renderRecyclingPage,
  '/pricing':        renderPricing,
  '/business':       renderBusiness,
  '/collectors':     renderCollectors,
  '/faq':            renderFAQ,
  '/contact':        renderContact,
  '/login':          renderLogin,
  '/register':       renderRegister,
  // Customer app
  '/app':            renderCustomerApp,
  '/app/pickups':    renderCustomerApp,
  '/app/daily':      renderCustomerApp,
  '/app/recycle':    renderCustomerApp,
  '/app/payments':   renderCustomerApp,
  '/app/profile':    renderCustomerApp,
  '/request-pickup': renderRequestPickup,
  '/tracking':       renderTracking,
  // Collector
  '/collector':      renderCollectorApp,
  // Admin
  '/admin':          renderAdminApp,
};

function getRoute() {
  return window.location.hash.replace('#', '') || '/';
}

function navigate(path) {
  window.location.hash = path;
}

function router() {
  const path = getRoute();
  State.currentRoute = path;
  updateNav(path);

  const appRoot  = document.getElementById('appRoot');
  const footer   = document.getElementById('siteFooter');
  const nav      = document.getElementById('mainNav');

  const isApp    = path.startsWith('/app') || path === '/request-pickup' || path === '/tracking';
  const isCollector = path.startsWith('/collector');
  const isAdmin  = path.startsWith('/admin');
  const isHidden = isApp || isCollector || isAdmin;

  footer.style.display = isHidden ? 'none' : '';
  nav.style.display    = isHidden ? 'none' : '';

  const renderFn = routes[path] || routes['/'];
  appRoot.innerHTML = '';
  const page = renderFn(path);
  if (page) {
    appRoot.appendChild(page);
    appRoot.firstElementChild?.classList.add('page-enter');
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
  initPageInteractions();
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);

function completeSpaDailyTask(id) {
  const task = State.dailySubscriptionTasks.find(t => t.id === id);
  if (task) {
    task.status = 'COMPLETED';
    task.completedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    task.completedBy = 'Ramesh Kumar';
    showToast(`✓ Marked daily pickup for ${task.name} as completed!`, 'success');
    renderCollectorSection('dashboard');
  }
}

let spaSelectedRole = 'CUSTOMER';

function toggleSpaRegRole(role) {
  spaSelectedRole = role;
  const custBtn = document.getElementById('roleBtnCustomer');
  const collBtn = document.getElementById('roleBtnCollector');
  const radioCust = document.getElementById('radioCustomer');
  const radioColl = document.getElementById('radioCollector');
  const collFields = document.getElementById('collectorSpecificFields');
  const locTitle = document.getElementById('locationSectionTitle');

  if (role === 'COLLECTOR') {
    if (radioColl) radioColl.checked = true;
    if (custBtn) { custBtn.style.border = '2px solid var(--clr-gray-200)'; custBtn.style.background = 'white'; }
    if (collBtn) { collBtn.style.border = '2px solid var(--clr-primary)'; collBtn.style.background = 'var(--clr-primary-50)'; }
    if (collFields) collFields.style.display = 'block';
    if (locTitle) locTitle.innerText = '📍 Fleet Operating Hub & GPS Location';
  } else {
    if (radioCust) radioCust.checked = true;
    if (custBtn) { custBtn.style.border = '2px solid var(--clr-primary)'; custBtn.style.background = 'var(--clr-primary-50)'; }
    if (collBtn) { collBtn.style.border = '2px solid var(--clr-gray-200)'; collBtn.style.background = 'white'; }
    if (collFields) collFields.style.display = 'none';
    if (locTitle) locTitle.innerText = '📍 Doorstep Address & GPS Location';
  }
}

function detectSpaGpsLocation() {
  const preview = document.getElementById('gpsPreviewText');
  if (preview) preview.innerText = '⏳ Locating live GPS device coordinates...';
  setTimeout(() => {
    if (preview) preview.innerText = '📍 GPS Pin Detected: 19.1180° N, 72.8470° E (Accuracy: High)';
    showToast('✓ GPS Location Detected & Validated!', 'success');
  }, 800);
}

function submitSpaRegistration() {
  const name = document.getElementById('regName')?.value || (spaSelectedRole === 'COLLECTOR' ? 'Ramesh Kumar' : 'Priya Sharma');
  const radius = document.getElementById('regRadius')?.value || '10';

  if (spaSelectedRole === 'COLLECTOR') {
    State.collectorRadiusKm = parseInt(radius) || 10;
    showToast(`Welcome Ramesh! Collector profile & ${radius}km fleet location hub registered successfully.`, 'success');
    navigate('/collector');
  } else {
    State.user.name = name;
    showToast(`Welcome ${name}! Customer account & doorstep location registered successfully.`, 'success');
    navigate('/app');
  }
}

// ── Nav helpers ────────────────────────────────────────────
function updateNav(path) {
  document.querySelectorAll('.nav-link').forEach(l => {
    const href = l.getAttribute('href')?.replace('#', '');
    l.classList.toggle('active', href === path);
  });
}

// Scroll shadow
window.addEventListener('scroll', () => {
  document.getElementById('mainNav')?.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile hamburger
document.getElementById('navHamburger')?.addEventListener('click', () => {
  const btn  = document.getElementById('navHamburger');
  const menu = document.getElementById('navMobileMenu');
  const open = menu.classList.toggle('open');
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-hidden', !open);
});

// Close mobile menu on link click
document.getElementById('navMobileMenu')?.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    document.getElementById('navMobileMenu').classList.remove('open');
    document.getElementById('navHamburger').classList.remove('open');
  }
});

// ── Toast ──────────────────────────────────────────────────
function showToast(message, type = 'success', duration = 3500) {
  const icons = { success: '✓', error: '✕', warning: '⚠' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || '✓'}</span><span>${message}</span>`;
  document.getElementById('toastContainer').appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}

// ── Utility ────────────────────────────────────────────────
function el(tag, cls, html = '') {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

function div(cls, html = '') { return el('div', cls, html); }

// ── initPageInteractions ───────────────────────────────────
function initPageInteractions() {
  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      q.setAttribute('aria-expanded', isOpen);
    });
  });

  // Pricing toggle
  document.querySelectorAll('.pricing-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pricing-toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Waste type cards
  document.querySelectorAll('.waste-type-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.waste-type-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      State.pickup.wasteType = card.dataset.type;
    });
  });

  // Quantity options
  document.querySelectorAll('.quantity-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.quantity-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      State.pickup.quantity = opt.dataset.qty;
    });
  });

  // Material cards
  document.querySelectorAll('.material-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('selected');
    });
  });

let spaWeeklyOffDay = 'Wednesday';

function setSpaWeeklyOffDay(day) {
  spaWeeklyOffDay = day;
  showToast(`✓ Weekly Off-Day set to ${day} for all household daily plans!`, 'success');
  if (typeof renderAdminSection === 'function') {
    renderAdminSection('subscriptions');
  }
}

  // Navigation buttons in request flow
  const nextBtn = document.getElementById('flowNextBtn');
  const backBtn = document.getElementById('flowBackBtn');

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (State.requestStep < 6) {
        State.requestStep++;
        renderRequestStep();
      }
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      if (State.requestStep > 1) {
        State.requestStep--;
        renderRequestStep();
      } else {
        navigate('/app');
      }
    });
  }

  // Admin nav items
  document.querySelectorAll('.admin-nav-item[data-section]').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.admin-nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const section = item.dataset.section;
      renderAdminSection(section);
    });
  });

  // Sidebar nav items (customer app)
  document.querySelectorAll('.sidebar-nav-item[data-section]').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-nav-item').forEach(i => i.classList.remove('active'));
      document.querySelectorAll('.bottom-nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const section = item.dataset.section;
      renderCustomerSection(section);
    });
  });

  // Bottom nav items
  document.querySelectorAll('.bottom-nav-item[data-section]').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-nav-item').forEach(i => i.classList.remove('active'));
      document.querySelectorAll('.bottom-nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const all = document.querySelectorAll(`.sidebar-nav-item[data-section="${item.dataset.section}"]`);
      all.forEach(i => i.classList.add('active'));
      renderCustomerSection(item.dataset.section);
    });
  });

  // Collector nav
  document.querySelectorAll('.collector-nav-item[data-section]').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-nav-item, .collector-nav-item, .bottom-nav-item')
        .forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      renderCollectorSection(item.dataset.section);
    });
  });
}

// ══════════════════════════════════════════════════════════════
//   MARKETING WEBSITE
// ══════════════════════════════════════════════════════════════

function renderMarketing() {
  const wrap = div('');
  wrap.innerHTML = `
    <!-- HERO -->
    <section class="hero" id="hero-section">
      <div class="container">
        <div class="hero-inner">
          <div class="hero-content">
            <div class="hero-badge">
              <span class="hero-badge-dot"></span>
              Now available in Mumbai · Pune · Bangalore
            </div>
            <h1 class="hero-title">
              Your Waste.<br>Picked Up.<br><span>Made Simple.</span>
            </h1>
            <p class="hero-subtitle">
              Reliable doorstep waste collection, flexible pickups and responsible recycling — all from one simple platform.
            </p>
            <div class="hero-actions">
              <a href="#/request-pickup" class="btn btn-primary btn-xl" id="hero-request-btn">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                Request a Pickup
              </a>
              <a href="#/pricing" class="btn btn-outline btn-xl" id="hero-plans-btn">View Plans</a>
            </div>
            <div class="hero-trust">
              <div class="hero-trust-avatars">
                <span>PS</span><span>RK</span><span>AM</span><span>SB</span><span>+</span>
              </div>
              <div class="hero-trust-text">
                <strong>12,000+ happy customers</strong>
                ⭐⭐⭐⭐⭐ 4.9 average rating
              </div>
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-img-wrap">
              <div style="width:100%;height:100%;background:linear-gradient(160deg,#bbf7d0 0%,#86efac 40%,#4ade80 100%);display:flex;align-items:center;justify-content:center;">
                <div style="text-align:center;">
                  <div style="font-size:96px;margin-bottom:16px;">🏡</div>
                  <div style="font-size:48px;">♻️</div>
                  <p style="color:#15803d;font-weight:700;font-size:1.1rem;margin-top:12px;">Clean Home. Clean City.</p>
                </div>
              </div>
            </div>
            <div class="hero-float-card hero-float-card-1">
              <div class="hero-float-icon" style="background:#dcfce7;">✅</div>
              <div>
                <span class="hero-float-label">Today's Pickup</span>
                <span class="hero-float-value">Completed!</span>
              </div>
            </div>
            <div class="hero-float-card hero-float-card-2">
              <div class="hero-float-icon" style="background:#dcfce7;">♻️</div>
              <div>
                <span class="hero-float-label">Recycled</span>
                <span class="hero-float-value">2.4 kg saved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TRUST BAR -->
    <section class="trust-bar">
      <div class="container">
        <div class="trust-bar-inner">
          <div class="trust-item">
            <div class="trust-item-icon">⚡</div>
            <div class="trust-item-text"><strong>Same-day pickup</strong>Available 7 days a week</div>
          </div>
          <div class="trust-item">
            <div class="trust-item-icon">🔒</div>
            <div class="trust-item-text"><strong>Verified collectors</strong>Background checked</div>
          </div>
          <div class="trust-item">
            <div class="trust-item-icon">🌱</div>
            <div class="trust-item-text"><strong>Eco-responsible</strong>Zero landfill goal</div>
          </div>
          <div class="trust-item">
            <div class="trust-item-icon">💳</div>
            <div class="trust-item-text"><strong>Easy payments</strong>UPI, Cards, Wallets</div>
          </div>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="section how-section" id="how-it-works-section">
      <div class="container">
        <div class="how-header">
          <div class="section-eyebrow">📋 Simple Process</div>
          <h2 class="section-title">How It Works</h2>
          <p class="section-subtitle" style="margin: 1rem auto 0;">Four simple steps to a cleaner home</p>
        </div>
        <div class="how-steps">
          <div class="how-step">
            <div class="how-step-num">01</div>
            <div class="how-step-icon">🎯</div>
            <h3>Choose your service</h3>
            <p>Daily subscription, on-demand pickup, or recyclable collection — pick what works for you.</p>
          </div>
          <div class="how-step">
            <div class="how-step-num">02</div>
            <div class="how-step-icon">📅</div>
            <h3>Schedule your pickup</h3>
            <p>Select your preferred date, time, and address. It takes less than 2 minutes.</p>
          </div>
          <div class="how-step">
            <div class="how-step-num">03</div>
            <div class="how-step-icon">🚛</div>
            <h3>We collect your waste</h3>
            <p>A verified collector arrives at your door at the scheduled time.</p>
          </div>
          <div class="how-step">
            <div class="how-step-num">04</div>
            <div class="how-step-icon">🌍</div>
            <h3>Responsibly handled</h3>
            <p>Your waste is segregated, recycled, and disposed of responsibly. Track everything.</p>
          </div>
        </div>
        <div style="text-align:center;margin-top:3rem;">
          <a href="#/request-pickup" class="btn btn-primary btn-lg">Start Now — It's Simple</a>
        </div>
      </div>
    </section>

    <!-- SERVICES -->
    <section class="section" id="services-section">
      <div class="container">
        <div style="text-align:center;margin-bottom:3rem;">
          <div class="section-eyebrow">🧹 What We Offer</div>
          <h2 class="section-title">Services built for<br>every household</h2>
        </div>
        <div class="services-grid">
          <div class="service-card featured" onclick="navigate('/app/daily')">
            <div class="service-icon-wrap">📅</div>
            <div class="service-title">Daily Collection</div>
            <div class="service-desc">Never think about garbage again. Subscribe to daily door-step pickup starting at ₹199/month.</div>
            <a class="service-link" href="#/daily-collection">Explore plans →</a>
          </div>
          <div class="service-card" onclick="navigate('/request-pickup')">
            <div class="service-icon-wrap">⚡</div>
            <div class="service-title">On-Demand Pickup</div>
            <div class="service-desc">Need a one-time pickup? Request it in 30 seconds. Collector arrives within 2 hours.</div>
            <a class="service-link" href="#/on-demand">Request now →</a>
          </div>
          <div class="service-card" onclick="navigate('/recycling-page')">
            <div class="service-icon-wrap">♻️</div>
            <div class="service-title">Recycling Collection</div>
            <div class="service-desc">Turn your plastic, paper, metal and glass into value. We collect and pay you fairly.</div>
            <a class="service-link" href="#/recycling-page">Sell recyclables →</a>
          </div>
          <div class="service-card">
            <div class="service-icon-wrap">🏢</div>
            <div class="service-title">Business Waste</div>
            <div class="service-desc">Custom waste management solutions for offices, restaurants, shops, and housing societies.</div>
            <a class="service-link" href="#/business">For businesses →</a>
          </div>
          <div class="service-card">
            <div class="service-icon-wrap">🗑️</div>
            <div class="service-title">Scrap Collection</div>
            <div class="service-desc">Heavy items, old appliances, furniture — we handle bulk pickups with special rates.</div>
            <a class="service-link" href="#/services">Learn more →</a>
          </div>
          <div class="service-card" style="border-style:dashed;background:var(--clr-gray-50);cursor:default;">
            <div class="service-icon-wrap" style="background:var(--clr-gray-100);">🔮</div>
            <div class="service-title" style="color:var(--clr-gray-400);">Coming Soon</div>
            <div class="service-desc" style="color:var(--clr-gray-400);">Home cleaning, deep cleaning, and eco-friendly cleaning products. Growing into a complete home care platform.</div>
            <span class="badge badge-gray">2025</span>
          </div>
        </div>
      </div>
    </section>

    <!-- DAILY PLAN HIGHLIGHT -->
    <section class="section daily-section" id="daily-section">
      <div class="container">
        <div class="daily-inner">
          <div class="daily-content">
            <div class="section-eyebrow">📅 Most Popular</div>
            <h2 class="section-title">Your daily waste,<br>taken care of.</h2>
            <p class="section-subtitle">Subscribe once. We show up every morning. No reminders, no stress — just a cleaner home every day.</p>
            <div class="daily-features">
              <div class="daily-feature">
                <div class="daily-feature-icon">⏰</div>
                <div>
                  <h4>Choose your pickup time</h4>
                  <p>Morning 6–9 AM, Afternoon 12–3 PM, or Evening 5–8 PM windows available.</p>
                </div>
              </div>
              <div class="daily-feature">
                <div class="daily-feature-icon">📊</div>
                <div>
                  <h4>Track every pickup</h4>
                  <p>See your monthly completion rate, missed pickups, and environmental impact.</p>
                </div>
              </div>
              <div class="daily-feature">
                <div class="daily-feature-icon">⏸️</div>
                <div>
                  <h4>Pause anytime</h4>
                  <p>Going on vacation? Pause your subscription with one tap. Resume when you're back.</p>
                </div>
              </div>
            </div>
            <a href="#/pricing" class="btn btn-white btn-lg">Start Daily Collection — ₹199/mo</a>
          </div>
          <div class="daily-visual">
            <div class="calendar-card">
              <div class="calendar-header">
                <span class="calendar-month">August 2024</span>
                <span class="calendar-badge">ACTIVE</span>
              </div>
              <div class="calendar-days-header">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>
              <div class="calendar-grid" id="calGrid"></div>
              <div class="calendar-stats">
                <div class="cal-stat"><span class="cal-stat-value">24</span><span class="cal-stat-label">Completed</span></div>
                <div class="cal-stat"><span class="cal-stat-value">1</span><span class="cal-stat-label">Missed</span></div>
                <div class="cal-stat"><span class="cal-stat-value">96%</span><span class="cal-stat-label">Rate</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PRICING PREVIEW -->
    <section class="section" id="pricing-preview-section">
      <div class="container">
        <div class="pricing-header">
          <div class="section-eyebrow">💳 Pricing</div>
          <h2 class="section-title">Simple, transparent pricing</h2>
          <p class="section-subtitle" style="margin:1rem auto 0;">No hidden charges. Cancel anytime.</p>
          <div class="pricing-toggle" style="margin-top:1.5rem;">
            <div class="pricing-toggle-btn active" id="monthlyToggle">Monthly</div>
            <div class="pricing-toggle-btn" id="yearlyToggle">Yearly <span class="badge badge-green" style="margin-left:4px;">Save 20%</span></div>
          </div>
        </div>
        <div class="pricing-grid">
          ${pricingCard('Essential','199','6 pickups/week · Mixed waste · Email support · 1 address · Standard window',['6 pickups per week','Mixed household waste','Email support','1 saved address','Standard 3-hr window'],false)}
          ${pricingCard('Standard','299','Daily pickups · Mixed + Dry · Priority support · 2 addresses · Preferred window',['Daily pickups (Mon–Sat)','Mixed & dry waste','Priority support','2 saved addresses','Preferred 2-hr window','Pickup history'],true)}
          ${pricingCard('Family','399','Daily pickups · All waste types · 24/7 support · 3 addresses · Fixed slot',['Daily pickups (Mon–Sun)','All waste types','24/7 phone support','3 saved addresses','Fixed 1-hr slot','Recycling collection','Monthly report'],false)}
        </div>
        <p style="text-align:center;font-size:.8rem;color:var(--clr-gray-400);margin-top:2rem;">* Design placeholders only. Pricing subject to change. GST applicable.</p>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section testimonials-section" id="testimonials-section">
      <div class="container">
        <div class="testimonials-header">
          <div class="section-eyebrow">💬 Reviews</div>
          <h2 class="section-title">What our customers say</h2>
        </div>
        <div class="testimonials-grid">
          ${testimonialCard('Priya S.','Mumbai, Andheri West','PS','The daily collection has been life-changing! I never have to think about garbage anymore. The collector is always on time and so professional.')}
          ${testimonialCard('Rahul K.','Pune, Kothrud','RK','Signed up for the recycling service and got paid ₹340 for old newspapers and plastic. Super easy process, very happy with the transparency.')}
          ${testimonialCard('Ananya M.','Bangalore, Koramangala','AM','Finally a service that treats waste collectors with respect too. The app is beautiful and incredibly easy to use. Highly recommended!')}
          ${testimonialCard('Suresh B.','Mumbai, Powai','SB','Our housing society of 120 families now uses the business plan. Pickups are punctual and the monthly reports are very helpful for our RWA.')}
          ${testimonialCard('Kavitha R.','Chennai, Anna Nagar','KR','The missed pickup reporting feature is excellent. When there was an issue once, the support team resolved it same day.')}
          ${testimonialCard('Arjun T.','Hyderabad, Banjara Hills','AT','I use the on-demand pickup for bulky items. The price is very fair and the collector handles everything carefully.')}
        </div>
      </div>
    </section>

    <!-- IMPACT -->
    <section class="section impact-section" id="impact-section">
      <div class="container">
        <div class="impact-header">
          <div class="section-eyebrow">🌍 Environmental Impact</div>
          <h2 class="section-title">Together, we're making<br>a real difference</h2>
        </div>
        <div class="impact-stats">
          <div class="impact-stat"><span class="impact-icon">🗑️</span><span class="impact-value">1.2M+</span><span class="impact-label">kg waste collected</span></div>
          <div class="impact-stat"><span class="impact-icon">♻️</span><span class="impact-value">340T</span><span class="impact-label">recycled materials</span></div>
          <div class="impact-stat"><span class="impact-icon">🌱</span><span class="impact-value">12K+</span><span class="impact-label">trees worth saved</span></div>
          <div class="impact-stat"><span class="impact-icon">🏘️</span><span class="impact-value">500+</span><span class="impact-label">communities served</span></div>
        </div>
      </div>
    </section>

    <!-- COLLECTOR CTA -->
    <section class="section collector-cta-section" id="collector-cta-section">
      <div class="container">
        <div class="collector-cta-inner">
          <div>
            <div class="section-eyebrow">🚛 Join Our Team</div>
            <h2 class="section-title" style="font-size:clamp(1.875rem,3vw,2.5rem);">Become a verified collector</h2>
            <p class="section-subtitle">Join our growing network of professional waste collectors. Flexible hours, guaranteed earnings, and full support.</p>
            <div class="collector-perks">
              <div class="collector-perk"><div class="collector-perk-icon">💰</div><p>Earn ₹800–₹2000+ per day</p></div>
              <div class="collector-perk"><div class="collector-perk-icon">🕐</div><p>Set your own working hours</p></div>
              <div class="collector-perk"><div class="collector-perk-icon">📱</div><p>Easy-to-use collector app</p></div>
              <div class="collector-perk"><div class="collector-perk-icon">🛡️</div><p>Platform support & insurance</p></div>
            </div>
            <a href="#/collectors" class="btn btn-dark btn-lg">Apply to Join</a>
          </div>
          <div class="collector-visual">
            <div class="collector-stat-card"><span class="collector-stat-val">₹1,400</span><span class="collector-stat-lbl">Avg. daily earnings</span></div>
            <div class="collector-stat-card"><span class="collector-stat-val">2,400+</span><span class="collector-stat-lbl">Active collectors</span></div>
            <div class="collector-stat-card"><span class="collector-stat-val">4.8★</span><span class="collector-stat-lbl">Collector rating</span></div>
            <div class="collector-stat-card"><span class="collector-stat-val">48hr</span><span class="collector-stat-lbl">Approval time</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section faq-section" id="faq-section">
      <div class="container">
        <div class="faq-header">
          <div class="section-eyebrow">❓ FAQ</div>
          <h2 class="section-title">Frequently asked questions</h2>
        </div>
        <div class="faq-grid">
          ${faqItem('How does daily collection work?','You subscribe to a plan, set your pickup time window, and our collector arrives at your door every morning. You don\'t need to do anything — just leave your waste bag outside.')}
          ${faqItem('What areas do you serve?','Currently serving Mumbai, Pune, and Bangalore. We are rapidly expanding. Enter your address to check availability in your specific area.')}
          ${faqItem('Can I change my pickup time?','Yes! You can change your preferred pickup time window from your subscription settings anytime. Changes apply from the next business day.')}
          ${faqItem('What if my pickup is missed?','You can report a missed pickup directly in the app. We will arrange a make-up pickup within 24 hours and credit your account if we fail to deliver.')}
          ${faqItem('How does recycling collection work?','Select your recyclable materials, enter the approximate quantity, schedule a pickup, and our collector will verify the weight. Payment is processed within 24 hours.')}
          ${faqItem('What payment methods are accepted?','We accept UPI (Google Pay, PhonePe, Paytm), debit/credit cards (Visa, Mastercard, Rupay), and net banking. All payments are secure.')}
          ${faqItem('Can I pause my subscription?','Yes. You can pause your subscription anytime from your dashboard. Billing is paused automatically and resumes when you restart.')}
          ${faqItem('Are collectors verified?','All collectors undergo identity verification, address verification, and background checks before being approved. They are trained in proper waste handling.')}
        </div>
        <div style="text-align:center;margin-top:2.5rem;">
          <a href="#/faq" class="btn btn-outline">View all FAQs</a>
        </div>
      </div>
    </section>

    <!-- FINAL CTA -->
    <section class="section final-cta" id="final-cta-section">
      <div class="container">
        <div class="final-cta-content">
          <div class="section-eyebrow" style="background:rgba(255,255,255,0.15);color:white;margin:0 auto 1.5rem;">🌱 Join 12,000+ households</div>
          <h2 class="section-title">Start your cleaner home journey today.</h2>
          <p class="section-subtitle" style="max-width:480px;">Your first week is risk-free. Cancel anytime. No long-term commitment required.</p>
          <div class="final-cta-actions" style="margin-top:2.5rem;">
            <a href="#/register" class="btn btn-white btn-xl">Get Started Free</a>
            <a href="#/request-pickup" class="btn btn-outline btn-xl" style="border-color:rgba(255,255,255,0.3);color:white;">Request Pickup Now</a>
          </div>
        </div>
      </div>
    </section>
  `;

  // render calendar
  setTimeout(() => renderCalendar(), 50);
  return wrap;
}

function pricingCard(name, price, desc, features, popular) {
  const checkIcon = `<svg viewBox="0 0 12 12" fill="currentColor"><path d="M10 3L5 9 2 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
  return `
    <div class="pricing-card${popular ? ' popular' : ''}">
      ${popular ? '<div class="popular-badge">⭐ Most Popular</div>' : ''}
      <div class="pricing-plan-name">${name}</div>
      <div class="pricing-price">
        <span class="pricing-currency">₹</span>
        <span class="pricing-amount">${price}</span>
        <span class="pricing-period">/month</span>
      </div>
      <p class="pricing-desc">${desc}</p>
      <hr class="pricing-divider"/>
      <div class="pricing-features">
        ${features.map(f => `<div class="pricing-feature"><div class="pricing-feature-icon">${checkIcon}</div>${f}</div>`).join('')}
      </div>
      <a href="#/register" class="btn ${popular ? 'btn-primary' : 'btn-outline'} w-full" style="justify-content:center;">Start Collection</a>
    </div>`;
}

function testimonialCard(name, loc, initials, text) {
  return `
    <div class="testimonial-card">
      <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
      <p class="testimonial-text">"${text}"</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${initials}</div>
        <div>
          <div class="testimonial-name">${name}</div>
          <div class="testimonial-location">${loc}</div>
        </div>
      </div>
    </div>`;
}

function faqItem(q, a) {
  return `
    <div class="faq-item">
      <div class="faq-question" aria-expanded="false">
        <span class="faq-q-text">${q}</span>
        <div class="faq-chevron">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </div>
      </div>
      <div class="faq-answer">${a}</div>
    </div>`;
}

function renderCalendar() {
  const grid = document.getElementById('calGrid');
  if (!grid) return;
  // August 2024: starts Thursday (offset 4)
  const offset = 4;
  const daysInMonth = 31;
  const today = 16;
  const noService = [7, 14, 21, 28]; // Sundays
  const missed = [9];

  let html = '';
  for (let i = 0; i < offset; i++) html += '<div class="cal-day empty"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    let cls = 'cal-day';
    if (noService.includes(d)) cls += ' no-service';
    else if (d === today) cls += ' today';
    else if (missed.includes(d)) cls += ' missed';
    else if (d < today) cls += ' done';
    else cls += ' upcoming';
    const label = noService.includes(d) ? '–' : d;
    html += `<div class="${cls}">${label}</div>`;
  }
  grid.innerHTML = html;
}

// ── Other marketing pages ──────────────────────────────────
function renderAbout() {
  return simplePage('About Us', '🏢', 'We are on a mission to make waste management dignified, reliable, and environmentally responsible across India.', 'Founded in 2024, [BRAND NAME] connects households with professional waste collectors through technology. We believe that taking care of your waste should be as easy as ordering food online — and that waste collectors deserve the same respect and tools as any modern service professional.<br><br>Our platform currently serves Mumbai, Pune, and Bangalore, with rapid expansion planned across India and eventually globally.');
}

function renderHowItWorks() {
  return simplePage('How It Works', '📋', 'Everything you need to know about our pickup process.', 'Our process is designed to be frictionless. Choose your service, schedule in under 2 minutes, a verified collector arrives at your door, and your waste is handled responsibly. You can track every pickup, manage your subscription, and see your environmental impact — all from one platform.');
}

function renderServices() {
  return simplePage('Our Services', '🧹', 'From daily collection to recycling — we cover all your household waste needs.', 'Daily Collection · On-Demand Pickup · Recyclable Waste Collection · Scrap & Bulky Items · Business & Commercial Waste Management. Coming soon: Home Cleaning & Eco-Friendly Products.');
}

function renderDailyCollection() {
  return simplePage('Daily Collection', '📅', 'Never think about garbage again.', 'Subscribe to our daily doorstep waste collection service. Plans start at ₹199/month. Choose your pickup time window, set your address, and we take care of the rest — every single day.');
}

function renderOnDemand() {
  const wrap = div('');
  wrap.style.paddingTop = 'var(--header-h)';
  wrap.innerHTML = `
    <section class="section">
      <div class="container" style="max-width:600px;">
        <div style="text-align:center;margin-bottom:3rem;">
          <div class="section-eyebrow">⚡ On-Demand</div>
          <h1 class="section-title">Request a Pickup</h1>
          <p class="section-subtitle" style="margin:1rem auto 0;">One-time pickup at your door. In as little as 2 hours.</p>
        </div>
        <a href="#/request-pickup" class="btn btn-primary btn-xl w-full" style="justify-content:center;margin-bottom:2rem;">Start Request →</a>
        <div class="card card-body">
          <h3 style="font-size:1rem;font-weight:700;margin-bottom:1rem;">How it works</h3>
          <div style="display:flex;flex-direction:column;gap:.75rem;">
            ${['Select waste type', 'Choose quantity', 'Set address & time', 'Review pricing', 'Pay securely', 'Collector arrives'].map((s,i) => `
              <div style="display:flex;align-items:center;gap:.75rem;">
                <div style="width:28px;height:28px;border-radius:50%;background:var(--clr-primary);color:white;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:800;flex-shrink:0;">${i+1}</div>
                <span style="font-size:.875rem;">${s}</span>
              </div>`).join('')}
          </div>
        </div>
      </div>
    </section>`;
  return wrap;
}

function renderRecyclingPage() {
  return simplePage('Recycling', '♻️', 'Give your recyclables a second life — and earn from them.', 'We collect plastic, paper, metal, cardboard, glass, and e-waste. Our collectors verify the weight and quality, then transfer payment directly to your account within 24 hours. Indicative prices: Paper ₹8/kg · Plastic ₹12/kg · Metal ₹25/kg · Glass ₹3/kg · Cardboard ₹6/kg. Actual prices depend on material quality and market conditions.');
}

function renderPricing() {
  const wrap = div('');
  wrap.style.paddingTop = 'var(--header-h)';
  wrap.innerHTML = `
    <section class="section">
      <div class="container">
        <div class="pricing-header">
          <div class="section-eyebrow">💳 Pricing</div>
          <h1 class="section-title">Simple, transparent pricing</h1>
          <p class="section-subtitle" style="margin:1rem auto 0;">No hidden charges. Cancel or pause anytime.</p>
          <div class="pricing-toggle" style="margin-top:1.5rem;">
            <div class="pricing-toggle-btn active">Monthly</div>
            <div class="pricing-toggle-btn">Yearly <span class="badge badge-green" style="margin-left:4px;">Save 20%</span></div>
          </div>
        </div>
        <div class="pricing-grid">
          ${pricingCard('Essential','199','Ideal for singles and couples',['6 pickups per week','Mixed household waste','Email support','1 saved address','Standard 3-hr window'],false)}
          ${pricingCard('Standard','299','Best for families',['Daily pickups (Mon–Sat)','Mixed & dry waste','Priority support','2 saved addresses','Preferred 2-hr window','Full pickup history'],true)}
          ${pricingCard('Family','399','Complete home care',['Daily pickups (Mon–Sun)','All waste types','24/7 phone support','3 saved addresses','Fixed 1-hr slot','Recycling collection','Monthly impact report'],false)}
        </div>
        <div class="card card-body" style="max-width:480px;margin:3rem auto 0;">
          <h3 style="font-size:1rem;font-weight:700;margin-bottom:.5rem;">💳 Pay per pickup</h3>
          <p style="font-size:.875rem;color:var(--clr-gray-500);">Don't want a subscription? Request individual pickups from ₹49 per visit.</p>
          <a href="#/request-pickup" class="btn btn-outline" style="margin-top:1rem;">Request Single Pickup</a>
        </div>
      </div>
    </section>`;
  return wrap;
}

function renderBusiness() {
  return simplePage('For Businesses', '🏢', 'Custom waste management for offices, restaurants & housing societies.', 'We offer tailored waste management solutions for businesses of all sizes. From small offices and restaurants to large housing societies and commercial complexes. Get a custom quote, dedicated support, and detailed waste reports. Contact us to discuss your requirements.');
}

function renderCollectors() {
  return simplePage('Become a Collector', '🚛', 'Join our team of professional waste collectors.', 'Requirements: Valid ID proof · Smartphone with data · Own vehicle (bicycle or any) · Willingness to serve assigned area · Background verification. Benefits: Earn ₹800–₹2000+ daily · Flexible working hours · Platform support · Earnings every week · Collector app with route optimization. Apply below and our team will review within 48 hours.');
}

function renderFAQ() {
  const wrap = div('');
  wrap.style.paddingTop = 'var(--header-h)';
  wrap.innerHTML = `
    <section class="section">
      <div class="container">
        <div class="faq-header">
          <div class="section-eyebrow">❓ Help Center</div>
          <h1 class="section-title">Frequently Asked Questions</h1>
        </div>
        <div class="faq-grid" style="max-width:960px;margin:0 auto;">
          ${['How does daily collection work?','What areas do you serve?','Can I change my pickup time?','What if my pickup is missed?',
             'How does recycling work?','What payment methods are accepted?','Can I pause my subscription?','Are collectors verified?',
             'How do I report an issue?','Can businesses use this service?','What waste types are collected?','How is pricing calculated?'].map((q,i) => 
            faqItem(q, 'Detailed answer coming soon. Our support team is available 24/7 to help you at support@brandname.com or through the in-app chat.')).join('')}
        </div>
      </div>
    </section>`;
  return wrap;
}

function renderContact() {
  const wrap = div('');
  wrap.style.paddingTop = 'var(--header-h)';
  wrap.innerHTML = `
    <section class="section">
      <div class="container" style="max-width:600px;">
        <div style="text-align:center;margin-bottom:3rem;">
          <div class="section-eyebrow">📞 Contact</div>
          <h1 class="section-title">Get in touch</h1>
          <p class="section-subtitle" style="margin:1rem auto 0;">We're here to help. Response within 2 hours on business days.</p>
        </div>
        <div class="card card-body">
          <div class="form-group" style="margin-bottom:1rem;"><label class="form-label">Your Name</label><input type="text" class="form-input" placeholder="Priya Sharma" /></div>
          <div class="form-group" style="margin-bottom:1rem;"><label class="form-label">Email or Phone</label><input type="text" class="form-input" placeholder="priya@example.com" /></div>
          <div class="form-group" style="margin-bottom:1.5rem;"><label class="form-label">Message</label><textarea class="form-input" rows="4" placeholder="How can we help you?"></textarea></div>
          <button class="btn btn-primary w-full" style="justify-content:center;" onclick="showToast('Message sent! We\'ll respond within 2 hours.','success')">Send Message</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1.5rem;">
          <div class="card card-body" style="text-align:center;"><div style="font-size:1.5rem;margin-bottom:.5rem;">📧</div><div style="font-size:.8rem;color:var(--clr-gray-500);">Email</div><div style="font-size:.875rem;font-weight:600;">support@brandname.com</div></div>
          <div class="card card-body" style="text-align:center;"><div style="font-size:1.5rem;margin-bottom:.5rem;">💬</div><div style="font-size:.8rem;color:var(--clr-gray-500);">WhatsApp</div><div style="font-size:.875rem;font-weight:600;">+91 98765 43210</div></div>
        </div>
      </div>
    </section>`;
  return wrap;
}

function renderLogin() {
  const wrap = div('');
  wrap.style.paddingTop = 'var(--header-h)';
  wrap.innerHTML = `
    <section class="section">
      <div class="container" style="max-width:420px;">
        <div style="text-align:center;margin-bottom:1.5rem;">
          <a href="#/" style="display:inline-flex;align-items:center;gap:.6rem;text-decoration:none;margin-bottom:.75rem;">
            <div style="width:40px;height:40px;border-radius:12px;background:var(--clr-primary);display:flex;align-items:center;justify-content:center;color:white;font-weight:800;font-size:1.2rem;box-shadow:0 4px 12px rgba(16,185,129,0.3);">
              🌿
            </div>
            <span style="font-size:1.5rem;font-weight:900;color:var(--clr-gray-900);letter-spacing:-0.5px;">[BRAND NAME]</span>
          </a>
          <h1 class="section-title" style="font-size:1.75rem;">Welcome back</h1>
          <p style="font-size:.875rem;color:var(--clr-gray-500);margin-top:.25rem;">Sign in to manage your pickups</p>
        </div>
        <div class="card card-body">
          <div class="form-group" style="margin-bottom:1rem;"><label class="form-label">Phone or Email</label><input type="text" class="form-input" placeholder="+91 98765 43210" /></div>
          <div class="form-group" style="margin-bottom:1.5rem;"><label class="form-label">Password</label><input type="password" class="form-input" placeholder="••••••••" /></div>
          <button class="btn btn-primary w-full" style="justify-content:center;" onclick="navigate('/app');showToast('Welcome back, Priya!','success')">Sign In</button>
          <div style="text-align:center;margin-top:1rem;font-size:.8rem;color:var(--clr-gray-500);">
            <a href="#" style="color:var(--clr-primary);">Forgot password?</a>
          </div>
        </div>
        <p style="text-align:center;margin-top:1.5rem;font-size:.875rem;color:var(--clr-gray-500);">
          Don't have an account? <a href="#/register" style="color:var(--clr-primary);font-weight:600;">Sign up free</a>
        </p>
        <div style="text-align:center;margin-top:1rem;">
          <button class="btn btn-outline w-full" style="justify-content:center;" onclick="navigate('/collector')">I'm a Collector →</button>
        </div>
        <div style="text-align:center;margin-top:.75rem;">
          <button class="btn btn-ghost w-full" style="justify-content:center;font-size:.8rem;" onclick="navigate('/admin')">Admin Dashboard</button>
        </div>
      </div>
    </section>`;
  return wrap;
}

function renderRegister() {
  const wrap = div('');
  wrap.style.paddingTop = 'var(--header-h)';
  wrap.innerHTML = `
    <section class="section">
      <div class="container" style="max-width:440px;">
        <div style="text-align:center;margin-bottom:1.5rem;">
          <a href="#/" style="display:inline-flex;align-items:center;gap:.6rem;text-decoration:none;margin-bottom:.75rem;">
            <div style="width:40px;height:40px;border-radius:12px;background:var(--clr-primary);display:flex;align-items:center;justify-content:center;color:white;font-weight:800;font-size:1.2rem;box-shadow:0 4px 12px rgba(16,185,129,0.3);">
              🌿
            </div>
            <span style="font-size:1.5rem;font-weight:900;color:var(--clr-gray-900);letter-spacing:-0.5px;">[BRAND NAME]</span>
          </a>
          <h1 class="section-title" style="font-size:1.75rem;">Create Account</h1>
          <p style="font-size:.875rem;color:var(--clr-gray-500);margin-top:.25rem;">Select role & set location in 1-click</p>
        </div>

        <div class="card card-body" style="padding:1.5rem;">
          <!-- Radio Buttons: Role Selection -->
          <div style="margin-bottom:1rem;background:var(--clr-primary-50);padding:.75rem;border-radius:var(--radius-xl);border:1px solid var(--clr-primary-200);">
            <label class="form-label" style="font-weight:800;font-size:.7rem;text-transform:uppercase;color:var(--clr-gray-800);">Register As:</label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-top:.35rem;">
              <label id="roleBtnCustomer" class="card card-body" style="padding:.6rem;display:flex;align-items:center;gap:.5rem;cursor:pointer;border:2px solid var(--clr-primary);background:white;" onclick="toggleSpaRegRole('CUSTOMER')">
                <input type="radio" id="radioCustomer" name="spaRoleRadio" value="CUSTOMER" checked style="accent-color:var(--clr-primary);width:16px;height:16px;" />
                <span style="font-weight:800;font-size:.85rem;color:var(--clr-gray-900);">🏠 Customer</span>
              </label>

              <label id="roleBtnCollector" class="card card-body" style="padding:.6rem;display:flex;align-items:center;gap:.5rem;cursor:pointer;border:2px solid var(--clr-gray-200);background:white;" onclick="toggleSpaRegRole('COLLECTOR')">
                <input type="radio" id="radioCollector" name="spaRoleRadio" value="COLLECTOR" style="accent-color:var(--clr-primary);width:16px;height:16px;" />
                <span style="font-weight:800;font-size:.85rem;color:var(--clr-gray-900);">🚛 Collector</span>
              </label>
            </div>
          </div>

          <!-- Basic Input Fields -->
          <div class="form-group" style="margin-bottom:.875rem;"><label class="form-label">Full Name</label><input type="text" id="regName" class="form-input" placeholder="Priya Sharma / Ramesh Kumar" /></div>
          <div class="form-group" style="margin-bottom:.875rem;"><label class="form-label">Phone Number</label><input type="tel" id="regPhone" class="form-input" placeholder="+91 98765 43210" /></div>
          <div class="form-group" style="margin-bottom:.875rem;"><label class="form-label">Email Address (optional)</label><input type="email" id="regEmail" class="form-input" placeholder="user@example.com" /></div>
          <div class="form-group" style="margin-bottom:1rem;"><label class="form-label">Password</label><input type="password" id="regPass" class="form-input" placeholder="••••••••" /></div>

          <!-- Single Button to Take Current Location -->
          <div style="margin-bottom:1.25rem;border-top:1px solid var(--clr-gray-200);padding-top:.75rem;">
            <label class="form-label" style="font-weight:800;font-size:.7rem;text-transform:uppercase;color:var(--clr-gray-800);margin-bottom:.5rem;">Location Setup:</label>
            <button type="button" class="btn btn-secondary w-full" onclick="detectSpaGpsLocation()" style="justify-content:center;padding:.65rem;font-size:.85rem;font-weight:800;background:var(--clr-gray-900);color:white;border-radius:var(--radius-lg);">
              📍 Use Current Location
            </button>
            <div id="gpsPreviewText" style="margin-top:.5rem;font-size:.75rem;color:var(--clr-gray-600);text-align:center;">
              Location: Not set yet (Click button to detect)
            </div>
          </div>

          <button class="btn btn-primary w-full" style="justify-content:center;padding:.875rem;" onclick="submitSpaRegistration()">Create Account →</button>
        </div>
        <p style="text-align:center;margin-top:1.25rem;font-size:.875rem;color:var(--clr-gray-500);">Already have an account? <a href="#/login" style="color:var(--clr-primary);font-weight:600;">Sign in</a></p>
      </div>
    </section>`;
  return wrap;
}

function simplePage(title, icon, subtitle, body) {
  const wrap = div('');
  wrap.style.paddingTop = 'var(--header-h)';
  wrap.innerHTML = `
    <section class="section" style="background:var(--clr-gray-50);">
      <div class="container" style="max-width:800px;text-align:center;">
        <div style="font-size:3rem;margin-bottom:1rem;">${icon}</div>
        <h1 class="section-title">${title}</h1>
        <p class="section-subtitle" style="margin:1rem auto 0;">${subtitle}</p>
      </div>
    </section>
    <section class="section">
      <div class="container" style="max-width:800px;">
        <div class="card card-body" style="font-size:.95rem;line-height:1.8;color:var(--clr-gray-600);">${body}</div>
        <div style="text-align:center;margin-top:2rem;">
          <a href="#/request-pickup" class="btn btn-primary btn-lg">Request a Pickup</a>
        </div>
      </div>
    </section>`;
  return wrap;
}

// ══════════════════════════════════════════════════════════════
//   CUSTOMER APP
// ══════════════════════════════════════════════════════════════

const customerNav = [
  { section: 'home',     icon: homeIcon(),     label: 'Home' },
  { section: 'pickups',  icon: pickupIcon(),   label: 'Pickups' },
  { section: 'daily',    icon: calIcon(),      label: 'Daily Plan' },
  { section: 'recycle',  icon: recycleIcon(),  label: 'Recycle' },
  { section: 'profile',  icon: profileIcon(),  label: 'Profile' },
];

function renderCustomerApp(path) {
  const section = path?.replace('/app/', '') || 'home';
  const activeSection = section.startsWith('/app') ? 'home' : (section === '/app' ? 'home' : section);

  const shell = div('app-shell');
  shell.innerHTML = `
    <!-- Sidebar -->
    <aside class="app-sidebar" role="navigation" aria-label="Customer navigation">
      <div class="app-sidebar-logo">
        <div class="nav-logo-icon"><svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#22c55e"/><path d="M9 9h10l-1.5 10H10.5L9 9z" fill="white" opacity=".9"/><path d="M11 9V7.5C11 6.7 11.7 6 12.5 6h3c.8 0 1.5.7 1.5 1.5V9" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg></div>
        <span class="nav-logo-text">[BRAND NAME]</span>
      </div>
      <nav class="sidebar-nav">
        ${customerNav.map(n => `<div class="sidebar-nav-item${activeSection === n.section ? ' active' : ''}" data-section="${n.section}">${n.icon}${n.label}</div>`).join('')}
        <div class="sidebar-nav-group">
          <div class="sidebar-nav-label">More</div>
          <div class="sidebar-nav-item" data-section="payments">${payIcon()}Payments</div>
          <div class="sidebar-nav-item" onclick="navigate('/')">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Back to Site
          </div>
        </div>
      </nav>
      <div class="sidebar-user">
        <div class="avatar avatar-md">PS</div>
        <div class="sidebar-user-info">
          <div class="sidebar-user-name">${State.user.name}</div>
          <div class="sidebar-user-plan">${State.user.plan}</div>
        </div>
      </div>
    </aside>

    <!-- Content -->
    <div class="app-content">
      <div class="app-topbar">
        <div style="display:flex;align-items:center;gap:.75rem;">
          <div class="nav-logo-icon"><svg width="24" height="24" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#22c55e"/><path d="M9 9h10l-1.5 10H10.5L9 9z" fill="white" opacity=".9"/></svg></div>
          <span style="font-weight:800;font-size:1rem;">[BRAND NAME]</span>
        </div>
        <div style="display:flex;align-items:center;gap:.5rem;">
          <button class="btn btn-ghost btn-sm" onclick="showToast('No new notifications','success')" style="width:36px;height:36px;padding:0;border-radius:50%;">🔔</button>
          <div class="avatar avatar-sm" style="cursor:pointer;">PS</div>
        </div>
      </div>
      <div class="app-content-inner" id="customerContent">
        <!-- content here -->
      </div>
    </div>

    <!-- Bottom nav -->
    <nav class="app-bottom-nav" role="navigation" aria-label="Bottom navigation">
      <div class="app-bottom-nav-items">
        ${customerNav.map(n => `<div class="bottom-nav-item${activeSection === n.section ? ' active' : ''}" data-section="${n.section}">${n.icon}<span class="bottom-nav-label">${n.label}</span></div>`).join('')}
      </div>
    </nav>
  `;

  setTimeout(() => renderCustomerSection(activeSection === '/app' ? 'home' : activeSection), 0);
  return shell;
}

function renderCustomerSection(section) {
  const content = document.getElementById('customerContent');
  if (!content) return;
  const renderers = {
    home:     renderCustomerHome,
    pickups:  renderPickupHistory,
    daily:    renderDailyPlan,
    recycle:  renderRecycleSection,
    profile:  renderCustomerProfile,
    payments: renderPaymentsSection,
  };
  const fn = renderers[section] || renderCustomerHome;
  content.innerHTML = '';
  const el = fn();
  if (el) content.appendChild(el);
  content.firstElementChild?.classList.add('page-enter');
  initPageInteractions();
}

function renderCustomerHome() {
  const d = div('');
  d.innerHTML = `
    <p class="dashboard-greeting">Good morning 👋</p>
    <h1 class="dashboard-heading">${State.user.name.split(' ')[0]}, your home is clean.</h1>

    <!-- Today's pickup card -->
    <div class="pickup-today-card">
      <div class="pickup-status-row">
        <span class="pickup-label">Today's Pickup</span>
        <span class="badge" style="background:rgba(34,197,94,0.2);color:#86efac;border:1px solid rgba(34,197,94,0.3);">● Scheduled</span>
      </div>
      <div style="font-size:1.75rem;font-weight:800;letter-spacing:-0.03em;color:white;margin-bottom:.25rem;">Daily Collection</div>
      <div style="font-size:.875rem;color:rgba(255,255,255,0.6);">Mixed & Dry Waste</div>
      <div class="pickup-today-meta">
        <div class="pickup-meta-item"><span class="pickup-meta-label">Time</span><span class="pickup-meta-value">8:00–10:00 AM</span></div>
        <div class="pickup-meta-item"><span class="pickup-meta-label">Collector</span><span class="pickup-meta-value">Ramesh K.</span></div>
        <div class="pickup-meta-item"><span class="pickup-meta-label">Status</span><span class="pickup-meta-value">On the way →</span></div>
      </div>
      <button class="btn btn-white" onclick="navigate('/tracking')" style="width:100%;justify-content:center;">Track Pickup 📍</button>
    </div>

    <!-- Quick actions -->
    <div class="quick-actions">
      <div class="quick-action-card primary" onclick="navigate('/request-pickup')">
        <div class="quick-action-icon">⚡</div>
        <div class="quick-action-title">Request Pickup</div>
      </div>
      <div class="quick-action-card" onclick="showSection('daily')">
        <div class="quick-action-icon">📅</div>
        <div class="quick-action-title">Daily Plan</div>
      </div>
      <div class="quick-action-card" onclick="showSection('recycle')">
        <div class="quick-action-icon">♻️</div>
        <div class="quick-action-title">Sell Recyclables</div>
      </div>
    </div>

    <!-- Active subscription -->
    <div class="dash-section-title">Active Subscription <span class="dash-section-link" onclick="showSection('daily')">Manage →</span></div>
    <div class="sub-status-card" style="margin-bottom:1.5rem;">
      <div class="sub-plan-row">
        <span class="sub-plan-name">Standard Plan</span>
        <span class="badge" style="background:rgba(255,255,255,0.2);color:white;">ACTIVE</span>
      </div>
      <div style="font-size:.8rem;color:rgba(255,255,255,0.6);margin-bottom:.75rem;">Daily Collection · Renews Sep 1, 2024</div>
      <div class="sub-progress-wrap"><div class="sub-progress-bar" style="width:80%;"></div></div>
      <div class="sub-progress-text">24 of 30 pickups completed this month</div>
    </div>

    <!-- Recent pickups -->
    <div class="dash-section-title">Recent Pickups <span class="dash-section-link" onclick="showSection('pickups')">View all →</span></div>
    <div class="pickup-list">
      ${[
        {day:'MON',num:15,type:'Daily Collection',meta:'Mixed Waste · 8:42 AM',status:'completed'},
        {day:'SUN',num:14,type:'Missed Pickup',meta:'Mixed Waste · Not Collected',status:'missed'},
        {day:'SAT',num:13,type:'Daily Collection',meta:'Mixed & Dry Waste · 9:15 AM',status:'completed'},
        {day:'FRI',num:12,type:'On-Demand Pickup',meta:'Plastic & Paper · 2:30 PM',status:'completed'},
      ].map(p => `
        <div class="pickup-list-item" onclick="showToast('Pickup details loaded','success')">
          <div class="pickup-list-date"><span class="pickup-list-day">${p.day}</span><span class="pickup-list-num">${p.num}</span></div>
          <div class="pickup-list-info"><div class="pickup-list-type">${p.type}</div><div class="pickup-list-meta">${p.meta}</div></div>
          <span class="badge ${p.status === 'completed' ? 'badge-success' : 'badge-error'}">${p.status === 'completed' ? '✓ Done' : '✕ Missed'}</span>
        </div>`).join('')}
    </div>

    <!-- Environmental impact -->
    <div class="dash-section-title" style="margin-top:1.5rem;">My Impact</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:0;">
      <div class="card card-body" style="text-align:center;">
        <div style="font-size:2rem;margin-bottom:.25rem;">🗑️</div>
        <div style="font-size:1.75rem;font-weight:800;color:var(--clr-primary);letter-spacing:-0.04em;">48</div>
        <div style="font-size:.75rem;color:var(--clr-gray-500);">Total pickups</div>
      </div>
      <div class="card card-body" style="text-align:center;">
        <div style="font-size:2rem;margin-bottom:.25rem;">♻️</div>
        <div style="font-size:1.75rem;font-weight:800;color:var(--clr-primary);letter-spacing:-0.04em;">12 kg</div>
        <div style="font-size:.75rem;color:var(--clr-gray-500);">Recycled</div>
      </div>
    </div>
  `;

  d.querySelector('[onclick="showSection(\'daily\')"]')?.addEventListener('click', () => renderCustomerSection('daily'));
  d.querySelector('[onclick="showSection(\'recycle\')"]')?.addEventListener('click', () => renderCustomerSection('recycle'));
  return d;
}

function showSection(s) { renderCustomerSection(s); }

function renderPickupHistory() {
  const d = div('');
  d.innerHTML = `
    <h1 class="dashboard-heading">Pickup History</h1>
    <div class="tabs" style="margin-bottom:1.5rem;">
      <div class="tab active">All</div>
      <div class="tab">Completed</div>
      <div class="tab">Missed</div>
      <div class="tab">Cancelled</div>
    </div>
    <div class="pickup-list">
      ${[
        {day:'MON',num:15,type:'Daily Collection',meta:'Mixed Waste · Ramesh K. · 8:42 AM',status:'completed',amount:'₹0'},
        {day:'SUN',num:14,type:'Missed Pickup',meta:'Daily Collection · Not Collected',status:'missed',amount:'–'},
        {day:'SAT',num:13,type:'Daily Collection',meta:'Mixed & Dry · Suresh P. · 9:15 AM',status:'completed',amount:'₹0'},
        {day:'FRI',num:12,type:'On-Demand Pickup',meta:'Plastic & Paper · Ramesh K. · 2:30 PM',status:'completed',amount:'₹79'},
        {day:'THU',num:11,type:'Daily Collection',meta:'Mixed Waste · Suresh P. · 8:55 AM',status:'completed',amount:'₹0'},
        {day:'WED',num:10,type:'Recycling Pickup',meta:'Paper 2.4kg · Plastic 0.8kg',status:'completed',amount:'♻️ ₹43'},
        {day:'TUE',num:9,type:'Daily Collection',meta:'Mixed Waste · Ramesh K. · 9:02 AM',status:'completed',amount:'₹0'},
      ].map(p => `
        <div class="pickup-list-item">
          <div class="pickup-list-date"><span class="pickup-list-day">${p.day}</span><span class="pickup-list-num">${p.num}</span></div>
          <div class="pickup-list-info"><div class="pickup-list-type">${p.type}</div><div class="pickup-list-meta">${p.meta}</div></div>
          <div style="text-align:right;">
            <span class="badge ${p.status === 'completed' ? 'badge-success' : 'badge-error'}" style="display:block;margin-bottom:4px;">${p.status === 'completed' ? '✓ Done' : '✕ Missed'}</span>
            <span style="font-size:.75rem;color:var(--clr-gray-400);">${p.amount}</span>
          </div>
        </div>`).join('')}
    </div>`;
  return d;
}

function renderDailyPlan() {
  const d = div('');
  d.innerHTML = `
    <h1 class="dashboard-heading">Daily Collection Plan</h1>
    <div class="sub-status-card" style="margin-bottom:1.5rem;">
      <div class="sub-plan-row">
        <span class="sub-plan-name">Standard Plan</span>
        <span class="badge" style="background:rgba(255,255,255,0.2);color:white;">ACTIVE</span>
      </div>
      <div style="font-size:.875rem;color:rgba(255,255,255,0.7);margin-bottom:1rem;">₹299/month · Daily Mon–Sat · 8:00–10:00 AM</div>
      <div class="sub-progress-wrap"><div class="sub-progress-bar" style="width:80%;"></div></div>
      <div class="sub-progress-text">24 of 30 pickups completed · Next renewal: Sep 1, 2024</div>
    </div>

    <!-- Calendar -->
    <div class="card card-body" style="margin-bottom:1.5rem;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">
        <span style="font-weight:700;">August 2024</span>
        <span class="badge badge-green">96% completion rate</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;margin-bottom:8px;">
        ${['S','M','T','W','T','F','S'].map(d => `<span style="font-size:10px;font-weight:700;color:var(--clr-gray-400);text-transform:uppercase;">${d}</span>`).join('')}
      </div>
      <div id="fullCalGrid" style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;"></div>
      <div style="display:flex;gap:1rem;margin-top:1rem;font-size:.75rem;color:var(--clr-gray-500);">
        <span>🟢 Completed</span><span>🔴 Missed</span><span>⬜ Upcoming</span><span>➖ No service</span>
      </div>
    </div>

    <!-- Actions -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
      <button class="btn btn-outline" onclick="showToast('Subscription paused until you resume','warning')" style="justify-content:center;">⏸ Pause</button>
      <button class="btn btn-outline" onclick="showToast('Time change request submitted','success')" style="justify-content:center;">⏰ Change Time</button>
      <button class="btn btn-outline" onclick="showToast('Address update saved','success')" style="justify-content:center;">📍 Change Address</button>
      <button class="btn btn-outline" onclick="showToast('Redirecting to support...','success')" style="justify-content:center;">💬 Support</button>
    </div>
    <button class="btn btn-ghost" onclick="showToast('Please contact support to cancel','warning')" style="width:100%;justify-content:center;color:var(--clr-error);">Cancel Subscription</button>`;

  setTimeout(() => {
    const g = document.getElementById('fullCalGrid');
    if (!g) return;
    const offset = 4, days = 31, today = 16;
    const noSvc = [7,14,21,28], missed = [9];
    let html = Array(offset).fill('<div style="aspect-ratio:1;"></div>').join('');
    for (let d = 1; d <= days; d++) {
      let bg = '#f3f4f6', color = '#9ca3af', content = d;
      if (noSvc.includes(d)) { bg='transparent'; content='–'; color='#d1d5db'; }
      else if (missed.includes(d)) { bg='#fee2e2'; color='#ef4444'; }
      else if (d === today) { bg='#dcfce7'; color='#16a34a'; }
      else if (d < today) { bg='#22c55e'; color='white'; }
      html += `<div style="aspect-ratio:1;border-radius:6px;background:${bg};display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:${color};">${content}</div>`;
    }
    g.innerHTML = html;
  }, 50);
  return d;
}

function renderRecycleSection() {
  const d = div('');
  d.innerHTML = `
    <h1 class="dashboard-heading">Sell Recyclables</h1>
    <p style="font-size:.875rem;color:var(--clr-gray-500);margin-bottom:1.5rem;">Select what you want to recycle and schedule a pickup.</p>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem;margin-bottom:1.5rem;">
      ${[
        {n:'Plastic',e:'🧴',p:'₹12/kg'},
        {n:'Paper',e:'📄',p:'₹8/kg'},
        {n:'Metal',e:'🔧',p:'₹25/kg'},
        {n:'Cardboard',e:'📦',p:'₹6/kg'},
        {n:'Glass',e:'🍾',p:'₹3/kg'},
        {n:'E-Waste',e:'💻',p:'₹50/kg'},
      ].map(m => `
        <div class="material-card">
          <span class="material-emoji">${m.e}</span>
          <div class="material-name">${m.n}</div>
          <div class="material-price">${m.p}</div>
        </div>`).join('')}
    </div>
    <div class="card card-body" style="margin-bottom:1rem;">
      <label class="form-label" style="margin-bottom:.5rem;">Approximate quantity</label>
      <input type="text" class="form-input" placeholder="e.g. 5 kg or 2 bags" />
    </div>
    <div class="photo-upload-zone" style="margin-bottom:1.5rem;">
      <div style="font-size:2rem;">📷</div>
      <p>Optional: Upload a photo of your recyclables</p>
      <p style="font-size:.75rem;color:var(--clr-gray-400);">Tap to add photo</p>
    </div>
    <div class="card card-body" style="background:var(--clr-primary-50);border:1px solid var(--clr-primary-200);margin-bottom:1.5rem;">
      <p style="font-size:.8rem;color:var(--clr-secondary);">ℹ️ Indicative prices shown. Actual value depends on material quality, weight, and current market rates. Payment within 24 hours of verified collection.</p>
    </div>
    <button class="btn btn-primary w-full" style="justify-content:center;" onclick="showToast('Recycling pickup scheduled! We\'ll be there tomorrow 10 AM–12 PM.','success')">Schedule Recycling Pickup</button>`;
  return d;
}

function renderCustomerProfile() {
  const d = div('');
  d.innerHTML = `
    <h1 class="dashboard-heading">Profile</h1>
    <div class="card card-body" style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;">
      <div class="avatar avatar-xl">PS</div>
      <div style="flex:1;">
        <div style="font-size:1.25rem;font-weight:800;">${State.user.name}</div>
        <div style="font-size:.875rem;color:var(--clr-gray-500);">${State.user.email}</div>
        <span class="badge badge-green" style="margin-top:.5rem;">Standard Plan · Active</span>
      </div>
      <button class="btn btn-outline btn-sm">Edit</button>
    </div>
    ${[
      {icon:'📍',label:'Saved Addresses',sub:'2 addresses saved'},
      {icon:'💳',label:'Payment Methods',sub:'UPI · **** 3421'},
      {icon:'📅',label:'Subscription',sub:'Standard · ₹299/mo'},
      {icon:'🔔',label:'Notifications',sub:'All enabled'},
      {icon:'🔒',label:'Privacy & Security',sub:'Password • 2FA off'},
      {icon:'💬',label:'Support & Help',sub:'Chat with us'},
    ].map(item => `
      <div class="pickup-list-item" style="margin-bottom:.75rem;" onclick="showToast('${item.label} settings','success')">
        <div style="width:40px;height:40px;border-radius:var(--radius-lg);background:var(--clr-primary-50);display:flex;align-items:center;justify-content:center;font-size:1.25rem;">${item.icon}</div>
        <div class="pickup-list-info"><div class="pickup-list-type">${item.label}</div><div class="pickup-list-meta">${item.sub}</div></div>
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </div>`).join('')}
    <button class="btn btn-ghost w-full" style="justify-content:center;color:var(--clr-error);margin-top:.5rem;" onclick="navigate('/');showToast('Logged out successfully','success')">Log Out</button>`;
  return d;
}

function renderPaymentsSection() {
  const d = div('');
  d.innerHTML = `
    <h1 class="dashboard-heading">Payments</h1>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
      <div class="card card-body" style="text-align:center;"><div style="font-size:.75rem;color:var(--clr-gray-500);margin-bottom:.25rem;">This Month</div><div style="font-size:1.75rem;font-weight:800;color:var(--clr-charcoal);">₹299</div></div>
      <div class="card card-body" style="text-align:center;"><div style="font-size:.75rem;color:var(--clr-gray-500);margin-bottom:.25rem;">Recycling Earned</div><div style="font-size:1.75rem;font-weight:800;color:var(--clr-primary);">₹148</div></div>
    </div>
    <div class="admin-table-wrap">
      <div class="admin-table-header"><div class="admin-table-title">Transaction History</div></div>
      <table class="admin-table">
        <thead><tr><th>Date</th><th>Description</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>
          ${[
            {date:'Aug 1',desc:'Standard Plan – August',amt:'₹299','status':'Paid'},
            {date:'Aug 10',desc:'Recycling – Paper & Plastic',amt:'+₹43','status':'Received'},
            {date:'Jul 1',desc:'Standard Plan – July',amt:'₹299','status':'Paid'},
            {date:'Jul 15',desc:'On-Demand Pickup',amt:'₹79','status':'Paid'},
            {date:'Jul 18',desc:'Recycling – Metal 2.1kg',amt:'+₹105','status':'Received'},
          ].map(t => `<tr>
            <td>${t.date}</td><td>${t.desc}</td>
            <td style="font-weight:700;color:${t.amt.startsWith('+') ? 'var(--clr-primary)' : 'var(--clr-charcoal)'};">${t.amt}</td>
            <td><span class="badge ${t.status === 'Paid' ? 'badge-gray' : 'badge-success'}">${t.status}</span></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  return d;
}

// ══════════════════════════════════════════════════════════════
//   REQUEST PICKUP FLOW
// ══════════════════════════════════════════════════════════════

function renderRequestPickup() {
  State.requestStep = 1;
  State.pickup = {};

  const shell = div('');
  shell.style.cssText = 'min-height:100vh;background:var(--clr-gray-50);';
  shell.innerHTML = `
    <div style="background:white;border-bottom:1px solid var(--clr-gray-100);padding:1rem 1.5rem;display:flex;align-items:center;gap:1rem;position:sticky;top:0;z-index:100;">
      <button class="btn btn-ghost btn-sm" id="flowBackBtn" style="padding:.5rem;border-radius:50%;">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <div style="flex:1;">
        <div style="font-size:.75rem;color:var(--clr-gray-400);font-weight:600;">Request Pickup</div>
        <div id="flowStepLabel" style="font-size:.875rem;font-weight:700;">Step 1 of 6</div>
      </div>
    </div>
    <!-- Progress -->
    <div style="padding:.75rem 1.5rem;background:white;border-bottom:1px solid var(--clr-gray-100);">
      <div style="display:flex;gap:6px;">
        ${Array.from({length:6},(_,i) => `<div id="progressBar${i+1}" style="flex:1;height:4px;border-radius:4px;background:var(--clr-gray-200);transition:background .3s;"></div>`).join('')}
      </div>
    </div>
    <div style="max-width:600px;margin:0 auto;padding:2rem 1.5rem;" id="flowContent"></div>
    <div style="max-width:600px;margin:0 auto;padding:0 1.5rem 2rem;" class="flow-actions">
      <button class="btn btn-ghost" id="flowBackBtn" style="display:none;"></button>
      <button class="btn btn-primary" id="flowNextBtn" style="margin-left:auto;">Continue →</button>
    </div>`;

  setTimeout(() => renderRequestStep(), 0);
  return shell;
}

function renderRequestStep() {
  const content = document.getElementById('flowContent');
  if (!content) return;

  // Update progress bars
  for (let i = 1; i <= 6; i++) {
    const bar = document.getElementById(`progressBar${i}`);
    if (bar) bar.style.background = i <= State.requestStep ? 'var(--clr-primary)' : 'var(--clr-gray-200)';
  }

  const label = document.getElementById('flowStepLabel');
  const steps = ['Select Waste Type','Quantity & Photo','Delivery Address','Date & Time','Review Order','Payment'];
  if (label) label.textContent = `Step ${State.requestStep} of 6 — ${steps[State.requestStep-1]}`;

  const nextBtn = document.getElementById('flowNextBtn');
  if (nextBtn) {
    nextBtn.textContent = State.requestStep === 6 ? '✓ Confirm & Pay' : 'Continue →';
    if (State.requestStep === 6) {
      nextBtn.onclick = () => {
        document.getElementById('flowContent').innerHTML = successScreen();
        document.querySelector('.flow-actions')?.remove();
        document.querySelector('[style*="progressBar"]')?.closest('div')?.remove();
        initPageInteractions();
      };
    }
  }

  const templates = {
    1: `
      <div class="request-flow-header">
        <h2 class="request-flow-title">What are you throwing away?</h2>
        <p class="request-flow-sub">Select the type of waste for this pickup.</p>
      </div>
      <div class="waste-type-grid">
        ${[['Mixed Waste','🗑️'],['Dry Waste','📦'],['Wet Waste','🥬'],['Plastic','🧴'],['Paper','📄'],['Metal','🔧'],['Glass','🍾'],['E-Waste','💻'],['Other','📋']].map(([n,e]) => `
          <div class="waste-type-card" data-type="${n}">
            <span class="waste-type-emoji">${e}</span>
            <div class="waste-type-name">${n}</div>
          </div>`).join('')}
      </div>`,
    2: `
      <div class="request-flow-header">
        <h2 class="request-flow-title">How much waste?</h2>
        <p class="request-flow-sub">Select an approximate quantity.</p>
      </div>
      <div class="quantity-options">
        <div class="quantity-option" data-qty="small"><span class="quantity-option-icon">🛍️</span><div class="quantity-option-title">Small</div><div class="quantity-option-desc">1–2 bags<br>~5kg</div></div>
        <div class="quantity-option" data-qty="medium"><span class="quantity-option-icon">📦</span><div class="quantity-option-title">Medium</div><div class="quantity-option-desc">3–5 bags<br>~15kg</div></div>
        <div class="quantity-option" data-qty="large"><span class="quantity-option-icon">🚛</span><div class="quantity-option-title">Large</div><div class="quantity-option-desc">6+ bags<br>~30kg+</div></div>
      </div>
      <div class="photo-upload-zone" onclick="showToast('Camera/gallery access would be requested','success')">
        <div style="font-size:2rem;">📷</div>
        <p>Add an optional photo of your waste</p>
        <p style="font-size:.75rem;color:var(--clr-gray-400);">Helps your collector prepare</p>
      </div>`,
    3: `
      <div class="request-flow-header">
        <h2 class="request-flow-title">Where should we collect?</h2>
        <p class="request-flow-sub">Select or add a pickup address.</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:.75rem;margin-bottom:1.5rem;">
        <div class="pickup-list-item" style="border:2px solid var(--clr-primary);background:var(--clr-primary-50);">
          <div style="font-size:1.5rem;">🏠</div>
          <div class="pickup-list-info"><div class="pickup-list-type">Home (Default)</div><div class="pickup-list-meta">304, Green Valley Apts, Andheri West, Mumbai 400058</div></div>
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" style="color:var(--clr-primary);"><circle cx="12" cy="12" r="10" fill="currentColor" opacity=".2"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        </div>
        <div class="pickup-list-item">
          <div style="font-size:1.5rem;">🏢</div>
          <div class="pickup-list-info"><div class="pickup-list-type">Office</div><div class="pickup-list-meta">Floor 3, Tech Park, BKC, Mumbai 400051</div></div>
        </div>
      </div>
      <button class="btn btn-outline w-full" style="justify-content:center;" onclick="showToast('Address form would open','success')">+ Add New Address</button>`,
    4: `
      <div class="request-flow-header">
        <h2 class="request-flow-title">When should we come?</h2>
        <p class="request-flow-sub">Select your preferred date and time window.</p>
      </div>
      <div class="form-group" style="margin-bottom:1.5rem;">
        <label class="form-label">Pickup Date</label>
        <input type="date" class="form-input" value="2024-08-17" min="2024-08-17" />
      </div>
      <div class="form-group" style="margin-bottom:1rem;">
        <label class="form-label">Preferred Time Window</label>
      </div>
      <div style="display:flex;flex-direction:column;gap:.75rem;">
        ${[['⏰ Morning','6:00 AM – 10:00 AM','Fast · Most popular'],['☀️ Afternoon','12:00 PM – 3:00 PM',''],['🌆 Evening','5:00 PM – 8:00 PM','']].map(([t,w,note],i) => `
          <div class="${i===0?'waste-type-card selected':'waste-type-card'}" style="display:flex;align-items:center;gap:.75rem;text-align:left;padding:1rem;">
            <div style="font-size:1.5rem;">${t.split(' ')[0]}</div>
            <div style="flex:1;"><div style="font-weight:700;font-size:.875rem;">${t.slice(3)}</div><div style="font-size:.8rem;color:var(--clr-gray-500);">${w}${note ? ' · <span style="color:var(--clr-primary);">'+note+'</span>' : ''}</div></div>
          </div>`).join('')}
      </div>`,
    5: `
      <div class="request-flow-header">
        <h2 class="request-flow-title">Review your request</h2>
        <p class="request-flow-sub">Everything looks good?</p>
      </div>
      <div class="review-card">
        <div class="review-row"><span class="review-row-label">Waste Type</span><span class="review-row-value">Mixed Waste</span></div>
        <div class="review-row"><span class="review-row-label">Quantity</span><span class="review-row-value">Medium (~15 kg)</span></div>
        <div class="review-row"><span class="review-row-label">Address</span><span class="review-row-value">304, Green Valley Apts, Andheri West</span></div>
        <div class="review-row"><span class="review-row-label">Date</span><span class="review-row-value">Sat, Aug 17, 2024</span></div>
        <div class="review-row"><span class="review-row-label">Time</span><span class="review-row-value">6:00 – 10:00 AM</span></div>
        <div class="review-row"><span class="review-row-label">Service Fee</span><span class="review-row-value">₹69</span></div>
        <div class="review-row"><span class="review-row-label">GST (18%)</span><span class="review-row-value">₹12.42</span></div>
        <div class="review-row total"><span class="review-row-label" style="font-weight:700;">Total</span><span class="review-row-value">₹81.42</span></div>
      </div>
      <div class="card card-body" style="background:var(--clr-primary-50);border:1px solid var(--clr-primary-200);margin-top:1rem;">
        <p style="font-size:.8rem;color:var(--clr-secondary);">✅ A verified collector will be assigned within 30 minutes of your booking.</p>
      </div>`,
    6: `
      <div class="request-flow-header">
        <h2 class="request-flow-title">Complete payment</h2>
        <p class="request-flow-sub">Total: ₹81.42 · Secure checkout</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:.75rem;margin-bottom:1.5rem;">
        ${[['💳','Card ending **** 3421','Visa Debit'],['📱','Google Pay','UPI • priya@okaxis'],['📱','PhonePe','UPI • 9876543210']].map(([icon,name,sub],i) => `
          <div class="${i===0?'waste-type-card selected':'waste-type-card'}" style="display:flex;align-items:center;gap:.75rem;text-align:left;padding:1rem;">
            <div style="font-size:1.5rem;">${icon}</div>
            <div style="flex:1;"><div style="font-weight:700;font-size:.875rem;">${name}</div><div style="font-size:.8rem;color:var(--clr-gray-500);">${sub}</div></div>
          </div>`).join('')}
        <button class="btn btn-outline w-full" style="justify-content:center;" onclick="showToast('Add payment method','success')">+ Add Payment Method</button>
      </div>`,
  };

  content.innerHTML = `<div class="page-enter">${templates[State.requestStep] || ''}</div>`;
  initPageInteractions();
}

function successScreen() {
  return `
    <div class="success-screen">
      <div class="success-icon">
        <svg width="40" height="40" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <h2 style="font-size:1.75rem;font-weight:800;letter-spacing:-0.03em;margin-bottom:.5rem;">Pickup Scheduled!</h2>
      <p style="color:var(--clr-gray-500);margin-bottom:2rem;font-size:.9rem;">Your collector will be assigned shortly.</p>
      <div class="review-card" style="text-align:left;width:100%;max-width:360px;margin-bottom:2rem;">
        <div class="review-row"><span class="review-row-label">Pickup ID</span><span class="review-row-value">#PU-8842</span></div>
        <div class="review-row"><span class="review-row-label">Date</span><span class="review-row-value">Sat, Aug 17</span></div>
        <div class="review-row"><span class="review-row-label">Time</span><span class="review-row-value">6:00–10:00 AM</span></div>
        <div class="review-row"><span class="review-row-label">Address</span><span class="review-row-value">Green Valley Apts</span></div>
        <div class="review-row"><span class="review-row-label">Amount Paid</span><span class="review-row-value">₹81.42</span></div>
      </div>
      <button class="btn btn-primary btn-lg" onclick="navigate('/tracking')" style="margin-bottom:.75rem;">Track Pickup 📍</button>
      <button class="btn btn-ghost" onclick="navigate('/app')">Go to Dashboard</button>
    </div>`;
}

// ══════════════════════════════════════════════════════════════
//   TRACKING PAGE
// ══════════════════════════════════════════════════════════════

function renderTracking() {
  const shell = div('');
  shell.style.cssText = 'min-height:100vh;background:var(--clr-gray-50);';
  shell.innerHTML = `
    <div style="background:white;border-bottom:1px solid var(--clr-gray-100);padding:1rem 1.5rem;display:flex;align-items:center;gap:1rem;position:sticky;top:0;z-index:100;">
      <button class="btn btn-ghost btn-sm" onclick="history.back()" style="padding:.5rem;border-radius:50%;">
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <div style="flex:1;font-weight:800;">Track Pickup</div>
      <span class="badge badge-green">● On the Way</span>
    </div>
    <div style="max-width:600px;margin:0 auto;padding:1.5rem;">
      <!-- Map placeholder -->
      <div class="tracking-map-placeholder">
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
          <div style="text-align:center;">
            <div style="font-size:3rem;margin-bottom:1rem;">🗺️</div>
            <div style="font-size:.9rem;font-weight:600;color:var(--clr-secondary);">Live tracking map</div>
            <div style="font-size:.8rem;color:var(--clr-gray-500);">Collector is 1.2 km away</div>
          </div>
        </div>
        <div class="map-dot-collector" style="top:45%;left:55%;">🚛</div>
      </div>

      <!-- Collector card -->
      <div class="card card-body" style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;">
        <div class="avatar avatar-lg">RK</div>
        <div style="flex:1;">
          <div style="font-weight:800;font-size:1rem;">Ramesh Kumar</div>
          <div style="display:flex;align-items:center;gap:.5rem;margin-top:2px;">
            <span style="color:#f59e0b;">⭐ 4.9</span>
            <span class="badge badge-green" style="font-size:.65rem;">✓ Verified</span>
          </div>
          <div style="font-size:.8rem;color:var(--clr-gray-500);margin-top:2px;">218 pickups completed</div>
        </div>
        <div style="display:flex;gap:.5rem;">
          <button class="btn btn-outline btn-sm" onclick="showToast('Calling Ramesh...','success')">📞</button>
          <button class="btn btn-outline btn-sm" onclick="showToast('Opening chat...','success')">💬</button>
        </div>
      </div>

      <!-- Timeline -->
      <div class="card card-body" style="margin-bottom:1.5rem;">
        <div style="font-weight:700;margin-bottom:1rem;">Pickup Progress</div>
        <div class="tracking-timeline">
          ${[
            {icon:'✓',title:'Request Received',sub:'Today, 7:42 AM',state:'done'},
            {icon:'✓',title:'Collector Assigned',sub:'Ramesh Kumar · 7:48 AM',state:'done'},
            {icon:'🚛',title:'On The Way',sub:'1.2 km away · ETA 8:15 AM',state:'active'},
            {icon:'📍',title:'Arrived',sub:'Pending',state:''},
            {icon:'🗑️',title:'Collecting Waste',sub:'Pending',state:''},
            {icon:'✓',title:'Completed',sub:'Pending',state:''},
          ].map(t => `
            <div class="timeline-step ${t.state}">
              <div class="timeline-dot">${t.state === 'done' ? '✓' : t.state === 'active' ? t.icon : ''}</div>
              <div class="timeline-content">
                <div class="timeline-title">${t.title}</div>
                <div class="timeline-sub">${t.sub}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>

      <!-- Actions -->
      <button class="btn btn-outline w-full" style="justify-content:center;margin-bottom:.75rem;" onclick="showToast('Support team contacted','success')">Report an Issue</button>
      <button class="btn btn-ghost w-full" style="justify-content:center;" onclick="navigate('/app')">Back to Dashboard</button>
    </div>`;
  return shell;
}

// ══════════════════════════════════════════════════════════════
//   COLLECTOR APP
// ══════════════════════════════════════════════════════════════

function renderCollectorApp() {
  const shell = div('');
  shell.innerHTML = `
    <div class="app-shell" style="background:var(--clr-gray-50);">
      <aside class="app-sidebar">
        <div class="app-sidebar-logo">
          <div class="nav-logo-icon"><svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#22c55e"/><path d="M9 9h10l-1.5 10H10.5L9 9z" fill="white" opacity=".9"/></svg></div>
          <span class="nav-logo-text">[BRAND NAME]</span>
        </div>
        <div style="margin-bottom:1.5rem;">
          <div style="font-size:.75rem;color:var(--clr-gray-400);font-weight:600;padding:0 1rem;margin-bottom:.75rem;">AVAILABILITY</div>
          <div style="display:flex;align-items:center;gap:.75rem;padding:.75rem 1rem;background:var(--clr-primary-50);border-radius:var(--radius-xl);border:1px solid var(--clr-primary-200);">
            <span style="font-weight:700;color:var(--clr-secondary);flex:1;">Online</span>
            <label class="switch"><input type="checkbox" checked /><span class="switch-slider"></span></label>
          </div>
        </div>
        <nav class="sidebar-nav">
          ${[
            {s:'dashboard',icon:'🏠',label:'Dashboard'},
            {s:'jobs',icon:'📋',label:'Jobs'},
            {s:'map',icon:'🗺️',label:'Map'},
            {s:'earnings',icon:'💰',label:'Earnings'},
            {s:'profile',icon:'👤',label:'Profile'},
          ].map(n => `<div class="sidebar-nav-item${n.s==='dashboard'?' active':''} collector-nav-item" data-section="${n.s}"><span style="font-size:1.1rem;">${n.icon}</span>${n.label}</div>`).join('')}
          <div style="border-top:1px solid var(--clr-gray-100);margin-top:1rem;padding-top:1rem;">
            <div class="sidebar-nav-item" onclick="navigate('/')">← Back to Site</div>
          </div>
        </nav>
        <div class="sidebar-user">
          <div class="avatar avatar-md">RK</div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name">Ramesh Kumar</div>
            <div class="sidebar-user-plan" style="color:#f59e0b;">⭐ 4.9 · 218 pickups</div>
          </div>
        </div>
      </aside>
      <div class="app-content">
        <div class="app-topbar">
          <div style="font-weight:800;">[BRAND NAME] Collector</div>
          <div style="display:flex;align-items:center;gap:.5rem;">
            <label class="switch"><input type="checkbox" checked /><span class="switch-slider"></span></label>
            <span style="font-size:.75rem;color:var(--clr-primary);font-weight:600;">Online</span>
          </div>
        </div>
        <div class="app-content-inner" id="collectorContent"></div>
      </div>
      <nav class="app-bottom-nav">
        <div class="app-bottom-nav-items">
          ${[{s:'dashboard',e:'🏠',l:'Home'},{s:'jobs',e:'📋',l:'Jobs'},{s:'map',e:'🗺️',l:'Map'},{s:'earnings',e:'💰',l:'Earn'},{s:'profile',e:'👤',l:'Profile'}]
            .map(n => `<div class="bottom-nav-item${n.s==='dashboard'?' active':''} collector-nav-item" data-section="${n.s}"><span style="font-size:1.25rem;">${n.e}</span><span class="bottom-nav-label">${n.l}</span></div>`).join('')}
        </div>
      </nav>
    </div>`;

  setTimeout(() => renderCollectorSection('dashboard'), 0);
  return shell;
}

function renderCollectorSection(section) {
  const el = document.getElementById('collectorContent');
  if (!el) return;
  const renderers = {
    dashboard: renderCollectorDash,
    jobs: renderCollectorJobs,
    map: renderCollectorMap,
    earnings: renderCollectorEarnings,
    profile: renderCollectorProfile,
  };
  const fn = renderers[section] || renderCollectorDash;
  el.innerHTML = '';
  const content = fn();
  if (content) el.appendChild(content);
  content?.classList.add('page-enter');
  initPageInteractions();
}

function renderCollectorDash() {
  const d = div('');
  const radius = State.collectorRadiusKm || 10;
  const filteredTasks = (State.dailySubscriptionTasks || []).filter(t => t.dist <= radius);
  const completedCount = filteredTasks.filter(t => t.status === 'COMPLETED').length;
  const pendingCount = filteredTasks.filter(t => t.status === 'PENDING').length;

  d.innerHTML = `
    <p class="dashboard-greeting">Good morning 👋</p>
    <h1 class="dashboard-heading">Ramesh, ready to collect!</h1>

    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:1rem;margin-bottom:1.5rem;">
      <div class="admin-stat-card"><div class="admin-stat-label">Daily Plan Tasks (&le;${radius}km)<div class="admin-stat-icon">📋</div></div><div class="admin-stat-value">${filteredTasks.length}</div><div class="admin-stat-change">${pendingCount} pending</div></div>
      <div class="admin-stat-card"><div class="admin-stat-label">Completed Today<div class="admin-stat-icon">✅</div></div><div class="admin-stat-value" id="dashCompletedVal">${completedCount}</div></div>
      <div class="admin-stat-card"><div class="admin-stat-label">Today's Earnings<div class="admin-stat-icon">💰</div></div><div class="admin-stat-value" id="dashEarnVal">₹${580 + (completedCount * 45)}</div><div class="admin-stat-change">Includes daily bonuses</div></div>
      <div class="admin-stat-card"><div class="admin-stat-label">Rating<div class="admin-stat-icon">⭐</div></div><div class="admin-stat-value">4.9</div></div>
    </div>

    <!-- 📍 GEOFENCED DAILY SUBSCRIPTION PLAN TASKS SECTION -->
    <div style="font-weight:800;font-size:1.1rem;margin-bottom:.5rem;display:flex;align-items:center;justify-content:space-between;">
      <span>📍 Daily Subscription Plan Pickups</span>
      <span class="badge badge-green" style="font-size:.75rem;padding:.25rem .5rem;">${radius} km Radius Filter</span>
    </div>
    <div style="font-size:.8rem;color:var(--clr-gray-500);margin-bottom:1rem;">
      All active household daily subscription locations within <strong>${radius} km</strong>. Any collector arriving at the location can complete & mark as done.
    </div>

    <div class="pickup-list" style="margin-bottom:1.5rem;" id="collectorDailyTasksWrap">
      ${filteredTasks.map(t => `
        <div class="card card-body" style="margin-bottom:1rem;border:${t.status === 'COMPLETED' ? '1px solid #86efac;background:#f0fdf4;' : '1px solid var(--clr-gray-200);'}">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:.5rem;">
            <div>
              <div style="font-weight:800;font-size:1rem;color:var(--clr-gray-900);">${t.name} <span class="badge badge-green" style="font-size:.7rem;margin-left:4px;">${t.dist} km away</span></div>
              <div style="font-size:.8rem;color:var(--clr-gray-500);margin-top:2px;">📍 ${t.addr}</div>
            </div>
            <span class="badge ${t.status === 'COMPLETED' ? 'badge-success' : 'badge-primary'}">${t.status === 'COMPLETED' ? '✓ Completed' : 'Pending'}</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:.8rem;color:var(--clr-gray-600);margin-top:.75rem;padding-top:.5rem;border-top:1px solid rgba(0,0,0,0.05);">
            <span>📅 ${t.plan} · ${t.slot} (${t.waste})</span>
            ${t.status === 'COMPLETED' ? `
              <span style="font-weight:700;color:#166534;font-size:.75rem;">✓ Marked done at ${t.completedAt || '8:45 AM'}</span>
            ` : `
              <button class="btn btn-primary btn-sm" onclick="completeSpaDailyTask('${t.id}')">Mark as Complete Daily</button>
            `}
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Next Single Pickup -->
    <div style="font-weight:700;margin-bottom:.75rem;">On-Demand Single Pickup</div>
    <div class="pickup-today-card" style="margin-bottom:1.5rem;">
      <div class="pickup-status-row">
        <span class="pickup-label">On-Demand Request</span>
        <span class="badge" style="background:rgba(34,197,94,0.2);color:#86efac;">#PU-8842</span>
      </div>
      <div style="font-size:1.25rem;font-weight:800;color:white;margin-bottom:.25rem;">Priya Sharma</div>
      <div style="font-size:.875rem;color:rgba(255,255,255,0.6);margin-bottom:1rem;">304, Green Valley Apts, Andheri West · 1.2 km</div>
      <div class="pickup-today-meta">
        <div class="pickup-meta-item"><span class="pickup-meta-label">Time</span><span class="pickup-meta-value">8:00–10:00 AM</span></div>
        <div class="pickup-meta-item"><span class="pickup-meta-label">Waste</span><span class="pickup-meta-value">Mixed Waste</span></div>
        <div class="pickup-meta-item"><span class="pickup-meta-label">Est. Earn</span><span class="pickup-meta-value">₹45</span></div>
      </div>
      <div style="display:flex;gap:.75rem;margin-top:1rem;">
        <button class="btn btn-white" style="flex:1;justify-content:center;" onclick="showToast('Navigation started!','success')">🗺️ Navigate</button>
        <button class="btn btn-outline" style="border-color:rgba(255,255,255,0.3);color:white;" onclick="showToast('Starting pickup flow...','success')">Start →</button>
      </div>
    </div>`;
  return d;
}

function renderCollectorJobs() {
  const d = div('');
  d.innerHTML = `
    <h1 class="dashboard-heading">Jobs</h1>
    <div class="tabs" style="margin-bottom:1.5rem;">
      <div class="tab active">New (2)</div>
      <div class="tab">Upcoming</div>
      <div class="tab">Active</div>
      <div class="tab">Done</div>
    </div>
    ${[
      {name:'Kavitha Rao',addr:'Andheri East, 2.3km away',time:'Now · Mixed Waste · Medium',earn:'₹48'},
      {name:'Arjun Tiwari',addr:'Vile Parle W, 1.7km away',time:'45 min · E-Waste · Small',earn:'₹55'},
    ].map(j => `
      <div class="card card-body" style="margin-bottom:1rem;">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:1rem;">
          <div>
            <div style="font-weight:800;font-size:1rem;">${j.name}</div>
            <div style="font-size:.8rem;color:var(--clr-gray-500);">${j.addr}</div>
          </div>
          <div style="font-size:1.25rem;font-weight:800;color:var(--clr-primary);">${j.earn}</div>
        </div>
        <div style="font-size:.8rem;color:var(--clr-gray-500);margin-bottom:1rem;">📋 ${j.time}</div>
        <div style="display:flex;gap:.75rem;">
          <button class="btn btn-primary" style="flex:1;justify-content:center;" onclick="showToast('Job accepted!','success')">Accept</button>
          <button class="btn btn-outline" style="flex:1;justify-content:center;" onclick="showToast('Job declined','warning')">Decline</button>
        </div>
      </div>`).join('')}`;
  return d;
}

function renderCollectorMap() {
  const d = div('');
  d.innerHTML = `
    <h1 class="dashboard-heading">Today's Route</h1>
    <div class="tracking-map-placeholder" style="height:400px;margin-bottom:1.5rem;">
      <div style="text-align:center;">
        <div style="font-size:3rem;margin-bottom:1rem;">🗺️</div>
        <div style="font-weight:700;color:var(--clr-secondary);">Route Map</div>
        <div style="font-size:.8rem;color:var(--clr-gray-500);">6 stops · 12.4 km total</div>
      </div>
      <div class="map-dot-collector" style="top:40%;left:50%;">🚛</div>
    </div>
    <button class="btn btn-primary w-full" style="justify-content:center;margin-bottom:.75rem;" onclick="showToast('Route navigation started!','success')">▶ Start Route</button>
    <button class="btn btn-outline w-full" style="justify-content:center;" onclick="showToast('Optimizing route...','success')">Optimize Route</button>`;
  return d;
}

function renderCollectorEarnings() {
  const d = div('');
  d.innerHTML = `
    <h1 class="dashboard-heading">Earnings</h1>
    <div class="tabs" style="margin-bottom:1.5rem;">
      <div class="tab active">Today</div>
      <div class="tab">This Week</div>
      <div class="tab">This Month</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
      <div class="admin-stat-card" style="text-align:center;"><div style="font-size:.7rem;color:var(--clr-gray-500);margin-bottom:.25rem;">Earned</div><div style="font-size:1.5rem;font-weight:800;color:var(--clr-primary);">₹580</div></div>
      <div class="admin-stat-card" style="text-align:center;"><div style="font-size:.7rem;color:var(--clr-gray-500);margin-bottom:.25rem;">Pickups</div><div style="font-size:1.5rem;font-weight:800;">6</div></div>
      <div class="admin-stat-card" style="text-align:center;"><div style="font-size:.7rem;color:var(--clr-gray-500);margin-bottom:.25rem;">Pending</div><div style="font-size:1.5rem;font-weight:800;">₹220</div></div>
    </div>
    <div class="card card-body" style="margin-bottom:1.5rem;">
      <div style="font-weight:700;margin-bottom:1rem;">This Week</div>
      <div class="earnings-chart-placeholder">
        ${[30,60,45,70,55,80,40].map((h,i) => `<div class="chart-bar${i===4?' today':''}" style="height:${h}%;"></div>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;font-size:.7rem;color:var(--clr-gray-400);margin-top:.5rem;">
        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span style="color:var(--clr-primary);font-weight:700;">Fri</span><span>Sat</span><span>Sun</span>
      </div>
    </div>
    <div class="admin-table-wrap">
      <div class="admin-table-header"><div class="admin-table-title">Today's Transactions</div></div>
      <table class="admin-table">
        <thead><tr><th>Customer</th><th>Type</th><th>Amount</th></tr></thead>
        <tbody>
          ${[
            {c:'Priya S.',t:'Daily Collection',a:'₹45'},
            {c:'Rahul K.',t:'Daily Collection',a:'₹45'},
            {c:'Society A',t:'Society Pickup',a:'₹180'},
            {c:'Ananya M.',t:'Daily Collection',a:'₹45'},
          ].map(r => `<tr><td>${r.c}</td><td>${r.t}</td><td style="font-weight:700;color:var(--clr-primary);">${r.a}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div style="margin-top:1.5rem;padding:1rem;background:var(--clr-primary-50);border-radius:var(--radius-xl);border:1px solid var(--clr-primary-200);">
      <div style="font-weight:700;margin-bottom:.25rem;">Next Payout</div>
      <div style="font-size:.875rem;color:var(--clr-gray-500);">₹3,240 · Monday, Aug 19</div>
    </div>`;
  return d;
}

function renderCollectorProfile() {
  const d = div('');
  d.innerHTML = `
    <h1 class="dashboard-heading">My Profile</h1>
    <div class="card card-body" style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;">
      <div class="avatar avatar-xl">RK</div>
      <div style="flex:1;">
        <div style="font-size:1.25rem;font-weight:800;">Ramesh Kumar</div>
        <div style="display:flex;align-items:center;gap:.5rem;margin-top:4px;">
          <span style="color:#f59e0b;">⭐ 4.9</span>
          <span class="badge badge-green">✓ Verified</span>
        </div>
        <div style="font-size:.8rem;color:var(--clr-gray-500);margin-top:4px;">218 pickups · Member since Jan 2024</div>
      </div>
    </div>
    ${[
      {icon:'🪪',label:'Identity Verification',sub:'Aadhaar • Verified ✓'},
      {icon:'📍',label:'Address Verification',sub:'Mumbai, Andheri West • Verified ✓'},
      {icon:'💳',label:'Payment Information',sub:'Bank A/C • **** 4521'},
      {icon:'🕐',label:'Working Hours',sub:'Mon–Sat · 6 AM – 8 PM'},
      {icon:'🗺️',label:'Service Area',sub:'Andheri, Vile Parle, Juhu'},
    ].map(item => `
      <div class="pickup-list-item" style="margin-bottom:.75rem;">
        <div style="width:40px;height:40px;border-radius:var(--radius-lg);background:var(--clr-primary-50);display:flex;align-items:center;justify-content:center;font-size:1.25rem;">${item.icon}</div>
        <div class="pickup-list-info"><div class="pickup-list-type">${item.label}</div><div class="pickup-list-meta">${item.sub}</div></div>
      </div>`).join('')}
    <button class="btn btn-ghost w-full" style="justify-content:center;color:var(--clr-error);margin-top:.5rem;" onclick="navigate('/');showToast('Logged out','success')">Log Out</button>`;
  return d;
}

// ══════════════════════════════════════════════════════════════
//   ADMIN DASHBOARD
// ══════════════════════════════════════════════════════════════

function renderAdminApp() {
  const shell = div('');
  shell.innerHTML = `
    <div class="admin-shell">
      <!-- Sidebar -->
      <aside class="admin-sidebar">
        <div class="admin-sidebar-logo">
          <div class="nav-logo" style="display:flex;align-items:center;gap:.5rem;">
            <div class="nav-logo-icon"><svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#22c55e"/><path d="M9 9h10l-1.5 10H10.5L9 9z" fill="white" opacity=".9"/></svg></div>
            <span class="nav-logo-text" style="color:white;font-size:1rem;">[BRAND NAME]</span>
          </div>
          <div style="font-size:.65rem;color:rgba(255,255,255,0.3);margin-top:.25rem;letter-spacing:.06em;">ADMIN DASHBOARD</div>
        </div>
        ${adminNavGroups()}
        <div style="margin-top:auto;padding-top:1rem;border-top:1px solid rgba(255,255,255,0.08);">
          <div class="admin-nav-item" onclick="navigate('/')">← Back to Site</div>
        </div>
      </aside>

      <!-- Content -->
      <div class="admin-content">
        <div class="admin-topbar">
          <div class="admin-search">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" style="color:var(--clr-gray-400);flex-shrink:0;"><circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/><path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            <input type="text" placeholder="Search customers, pickups..." />
          </div>
          <div class="admin-topbar-actions">
            <button class="btn btn-ghost btn-sm" onclick="showToast('3 new alerts','warning')" style="position:relative;">
              🔔
              <span style="position:absolute;top:4px;right:4px;width:8px;height:8px;border-radius:50%;background:var(--clr-error);"></span>
            </button>
            <div class="avatar avatar-sm" style="cursor:pointer;">AD</div>
          </div>
        </div>
        <div class="admin-inner" id="adminContent"></div>
      </div>
    </div>`;

  setTimeout(() => renderAdminSection('overview'), 0);
  return shell;
}

function adminNavGroups() {
  const groups = [
    { label: 'Overview', items: [
      { s:'overview', icon:'📊', label:'Dashboard' },
    ]},
    { label: 'Operations', items: [
      { s:'customers', icon:'👥', label:'Customers' },
      { s:'collectors', icon:'🚛', label:'Collectors' },
      { s:'pickups', icon:'📋', label:'Pickup Requests' },
      { s:'subscriptions', icon:'📅', label:'Subscriptions' },
      { s:'recycling', icon:'♻️', label:'Recycling' },
    ]},
    { label: 'Finance', items: [
      { s:'payments', icon:'💳', label:'Payments' },
      { s:'reports', icon:'📈', label:'Reports' },
    ]},
    { label: 'Settings', items: [
      { s:'pricing', icon:'🏷️', label:'Pricing' },
      { s:'locations', icon:'📍', label:'Locations' },
      { s:'settings', icon:'⚙️', label:'Settings' },
    ]},
  ];
  return groups.map(g => `
    <div class="admin-nav-group">
      <div class="admin-nav-label">${g.label}</div>
      ${g.items.map(i => `<div class="admin-nav-item${i.s==='overview'?' active':''}" data-section="${i.s}">
        <span style="font-size:1rem;">${i.icon}</span>${i.label}
      </div>`).join('')}
    </div>`).join('');
}

function renderAdminSection(section) {
  const el = document.getElementById('adminContent');
  if (!el) return;
  const renderers = {
    overview: renderAdminOverview,
    customers: renderAdminCustomers,
    collectors: renderAdminCollectors,
    pickups: renderAdminPickups,
    subscriptions: renderAdminSubscriptions,
    recycling: renderAdminRecycling,
    payments: renderAdminPayments,
    reports: renderAdminReports,
    pricing: () => simpleSectionView('Pricing Management','Manage subscription plans, on-demand rates, and recycling prices.'),
    locations: () => simpleSectionView('Locations','Manage service areas, pin codes, and coverage zones.'),
    settings: () => simpleSectionView('Settings','Platform configuration, notification templates, and integrations.'),
  };
  const fn = renderers[section] || renderAdminOverview;
  el.innerHTML = '';
  const content = fn();
  if (content) el.appendChild(content);
  content?.classList.add('page-enter');
  initPageInteractions();
}

function simpleSectionView(title, sub) {
  const d = div('');
  d.innerHTML = `
    <div class="admin-page-title">${title}</div>
    <div class="admin-page-sub">${sub}</div>
    <div class="empty-state"><span class="empty-icon">🔧</span><div class="empty-title">Coming Soon</div><div class="empty-desc">This section is under development. It will be available in the next release.</div></div>`;
  return d;
}

function renderAdminOverview() {
  const d = div('');
  d.innerHTML = `
    <div class="admin-page-title">Dashboard</div>
    <div class="admin-page-sub">Good morning, Admin. Here's what's happening today — Aug 16, 2024.</div>

    <div class="admin-stats-grid">
      ${[
        {label:'Total Customers',val:'12,483',chg:'+243 this month',icon:'👥'},
        {label:'Active Subscriptions',val:'8,241',chg:'+187 this week',icon:'📅'},
        {label:'Today\'s Pickups',val:'1,842',chg:'94% completion rate',icon:'🗑️'},
        {label:'Monthly Revenue',val:'₹24.6L',chg:'+18% vs last month',icon:'💰'},
        {label:'Active Collectors',val:'2,410',chg:'89% online now',icon:'🚛'},
        {label:'Pending Pickups',val:'127',chg:'23 unassigned',icon:'⏳'},
        {label:'Recycling Volume',val:'4.2T',chg:'This month',icon:'♻️'},
        {label:'Complaints',val:'18',chg:'↓ 3 vs yesterday',icon:'⚠️'},
      ].map(s => `
        <div class="admin-stat-card">
          <div class="admin-stat-label">${s.label}<div class="admin-stat-icon">${s.icon}</div></div>
          <div class="admin-stat-value">${s.val}</div>
          <div class="admin-stat-change">${s.chg}</div>
        </div>`).join('')}
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-bottom:1.5rem;">
      <!-- Pickup activity chart -->
      <div class="admin-table-wrap">
        <div class="admin-table-header"><div class="admin-table-title">Pickup Activity — This Week</div></div>
        <div style="padding:1.5rem;">
          <div class="earnings-chart-placeholder" style="height:160px;">
            ${[65,80,72,90,68,85,78].map((h,i) => `<div class="chart-bar${i===4?' today':''}" style="height:${h}%;"></div>`).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;font-size:.7rem;color:var(--clr-gray-400);margin-top:.5rem;">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span style="color:var(--clr-primary);font-weight:700;">Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>
      </div>

      <!-- Waste breakdown -->
      <div class="admin-table-wrap">
        <div class="admin-table-header"><div class="admin-table-title">Waste Categories Today</div></div>
        <div style="padding:1.5rem;display:flex;flex-direction:column;gap:.75rem;">
          ${[
            {cat:'Mixed Waste',pct:42,col:'#22c55e'},
            {cat:'Dry Waste',pct:28,col:'#f59e0b'},
            {cat:'Wet Waste',pct:16,col:'#fb923c'},
            {cat:'Recyclables',pct:14,col:'#60a5fa'},
          ].map(w => `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:.8rem;margin-bottom:.25rem;">
                <span style="font-weight:600;">${w.cat}</span>
                <span style="color:var(--clr-gray-500);">${w.pct}%</span>
              </div>
              <div style="height:8px;background:var(--clr-gray-100);border-radius:99px;overflow:hidden;">
                <div style="height:100%;width:${w.pct}%;background:${w.col};border-radius:99px;"></div>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <!-- Live pickups table -->
    <div class="admin-table-wrap">
      <div class="admin-table-header">
        <div class="admin-table-title">🔴 Live Pickups</div>
        <div class="admin-table-filters">
          <span class="badge badge-error">127 Pending</span>
          <button class="btn btn-primary btn-sm" onclick="renderAdminSection('pickups')">View All</button>
        </div>
      </div>
      <div style="overflow-x:auto;">
        <table class="admin-table">
          <thead><tr><th>Customer</th><th>Location</th><th>Type</th><th>Collector</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${[
              {c:'Priya Sharma',loc:'Andheri W',type:'Mixed',col:'Ramesh K.',status:'On the Way'},
              {c:'Rahul Khanna',loc:'Versova',type:'Dry Waste',col:'Suresh P.',status:'Collecting'},
              {c:'Housing Soc A',loc:'Powai',type:'Mixed',col:'Unassigned',status:'Pending'},
              {c:'Ananya Mehta',loc:'Khar W',type:'Recycle',col:'Vikram S.',status:'Assigned'},
              {c:'Suresh Bose',loc:'Bandra W',type:'E-Waste',col:'Unassigned',status:'Pending'},
            ].map(r => `<tr>
              <td style="font-weight:600;">${r.c}</td>
              <td>${r.loc}</td>
              <td>${r.type}</td>
              <td>${r.col === 'Unassigned' ? '<span style="color:var(--clr-error);">Unassigned</span>' : r.col}</td>
              <td><span class="status-pill badge ${r.status==='On the Way'||r.status==='Collecting'?'badge-green':r.status==='Pending'?'badge-warning':'badge-gray'}">${r.status}</span></td>
              <td><button class="btn btn-ghost btn-sm" onclick="showToast('Assigning collector...','success')">Assign</button></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  return d;
}

function renderAdminCustomers() {
  const d = div('');
  d.innerHTML = `
    <div class="admin-page-title">Customers</div>
    <div class="admin-page-sub">Manage all registered customers</div>
    <div class="admin-table-wrap">
      <div class="admin-table-header">
        <div class="admin-table-title">All Customers</div>
        <div class="admin-table-filters">
          <input type="text" class="form-input" placeholder="Search..." style="width:200px;padding:.4rem .75rem;font-size:.8rem;" />
          <button class="btn btn-outline btn-sm">Export</button>
        </div>
      </div>
      <div style="overflow-x:auto;">
        <table class="admin-table">
          <thead><tr><th>Customer</th><th>Phone</th><th>Location</th><th>Subscription</th><th>Total Pickups</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${[
              {n:'Priya Sharma',p:'+91 98765 43210',loc:'Mumbai, Andheri W',sub:'Standard',picks:48,status:'Active'},
              {n:'Rahul Khanna',p:'+91 87654 32109',loc:'Pune, Kothrud',sub:'Essential',picks:32,status:'Active'},
              {n:'Ananya Mehta',p:'+91 76543 21098',loc:'Bangalore, Koramangala',sub:'Family',picks:67,status:'Active'},
              {n:'Suresh Bose',p:'+91 65432 10987',loc:'Mumbai, Powai',sub:'Business',picks:124,status:'Active'},
              {n:'Kavitha Rao',p:'+91 54321 09876',loc:'Chennai, Anna Nagar',sub:'None',picks:5,status:'Inactive'},
              {n:'Arjun Tiwari',p:'+91 43210 98765',loc:'Hyderabad, Banjara Hills',sub:'Standard',picks:19,status:'Active'},
            ].map(r => `<tr>
              <td><div style="font-weight:600;">${r.n}</div></td>
              <td style="color:var(--clr-gray-500);">${r.p}</td>
              <td>${r.loc}</td>
              <td><span class="badge ${r.sub==='None'?'badge-gray':'badge-green'}">${r.sub}</span></td>
              <td style="font-weight:600;">${r.picks}</td>
              <td><span class="badge ${r.status==='Active'?'badge-success':'badge-gray'}">${r.status}</span></td>
              <td style="display:flex;gap:.25rem;">
                <button class="btn btn-ghost btn-sm" onclick="showToast('Viewing ${r.n}','success')">View</button>
                <button class="btn btn-ghost btn-sm" onclick="showToast('Editing ${r.n}','success')">Edit</button>
              </td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  return d;
}

function renderAdminCollectors() {
  const d = div('');
  d.innerHTML = `
    <div class="admin-page-title">Collectors</div>
    <div class="admin-page-sub">Manage collector accounts, verifications, and performance</div>
    <div class="admin-stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:1.5rem;">
      ${[
        {l:'Total Collectors',v:'2,410',i:'🚛'},
        {l:'Online Now',v:'2,145',i:'🟢'},
        {l:'Pending Approval',v:'23',i:'⏳'},
        {l:'Avg Rating',v:'4.8★',i:'⭐'},
      ].map(s => `<div class="admin-stat-card"><div class="admin-stat-label">${s.l}<div class="admin-stat-icon">${s.i}</div></div><div class="admin-stat-value">${s.v}</div></div>`).join('')}
    </div>
    <div class="admin-table-wrap">
      <div class="admin-table-header">
        <div class="admin-table-title">All Collectors</div>
        <div class="admin-table-filters">
          <button class="btn btn-outline btn-sm">Pending Approval (23)</button>
        </div>
      </div>
      <table class="admin-table">
        <thead><tr><th>Collector</th><th>Status</th><th>Location</th><th>Rating</th><th>Pickups</th><th>Earnings</th><th>Verification</th><th>Action</th></tr></thead>
        <tbody>
          ${[
            {n:'Ramesh Kumar',status:'Online',loc:'Andheri, Mumbai',r:'4.9',p:218,e:'₹48,240',v:'Verified'},
            {n:'Suresh Patil',status:'Online',loc:'Versova, Mumbai',r:'4.8',p:185,e:'₹41,800',v:'Verified'},
            {n:'Vikram Singh',status:'Offline',loc:'Juhu, Mumbai',r:'4.7',p:142,e:'₹31,200',v:'Verified'},
            {n:'Arjun Desai',status:'Online',loc:'Bandra, Mumbai',r:'4.6',p:98,e:'₹22,400',v:'Pending'},
          ].map(r => `<tr>
            <td style="font-weight:600;">${r.n}</td>
            <td><span class="status-dot ${r.status==='Online'?'active':'offline'}"></span> ${r.status}</td>
            <td>${r.loc}</td>
            <td style="color:#f59e0b;font-weight:700;">${r.r}★</td>
            <td>${r.p}</td>
            <td style="font-weight:600;color:var(--clr-primary);">${r.e}</td>
            <td><span class="badge ${r.v==='Verified'?'badge-success':'badge-warning'}">${r.v}</span></td>
            <td><button class="btn btn-ghost btn-sm" onclick="showToast('Viewing collector','success')">View</button></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  return d;
}

function renderAdminPickups() {
  const d = div('');
  d.innerHTML = `
    <div class="admin-page-title">Pickup Requests</div>
    <div class="admin-page-sub">Real-time pickup management and assignment</div>
    <div class="tabs" style="margin-bottom:1.5rem;">
      <div class="tab active">All (1,842)</div>
      <div class="tab">Pending (127)</div>
      <div class="tab">Active (94)</div>
      <div class="tab">Completed</div>
      <div class="tab">Missed (18)</div>
    </div>
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>ID</th><th>Customer</th><th>Location</th><th>Type</th><th>Time</th><th>Collector</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${[
            {id:'#PU-8842',c:'Priya Sharma',loc:'Andheri W',type:'Mixed',time:'8:00–10:00 AM',col:'Ramesh K.',st:'On the Way'},
            {id:'#PU-8841',c:'Rahul Khanna',loc:'Versova',type:'Dry',time:'8:00–10:00 AM',col:'Suresh P.',st:'Collecting'},
            {id:'#PU-8840',c:'Housing Soc A',loc:'Powai',type:'Mixed',time:'7:00–9:00 AM',col:'–',st:'Pending'},
            {id:'#PU-8839',c:'Ananya Mehta',loc:'Khar W',type:'Recycle',time:'10:00 AM–12:00 PM',col:'Vikram S.',st:'Assigned'},
            {id:'#PU-8838',c:'Tech Corp',loc:'BKC',type:'Commercial',time:'6:00–8:00 AM',col:'Arjun D.',st:'Completed'},
            {id:'#PU-8837',c:'Suresh Bose',loc:'Bandra W',type:'E-Waste',time:'2:00–4:00 PM',col:'–',st:'Pending'},
          ].map(r => `<tr>
            <td style="font-family:monospace;font-size:.8rem;color:var(--clr-gray-500);">${r.id}</td>
            <td style="font-weight:600;">${r.c}</td>
            <td>${r.loc}</td>
            <td>${r.type}</td>
            <td style="font-size:.8rem;">${r.time}</td>
            <td>${r.col === '–' ? '<span style="color:var(--clr-error);font-weight:600;">Unassigned</span>' : r.col}</td>
            <td><span class="badge ${r.st==='On the Way'||r.st==='Collecting'?'badge-green':r.st==='Pending'?'badge-warning':r.st==='Completed'?'badge-success':'badge-gray'}">${r.st}</span></td>
            <td><button class="btn btn-primary btn-sm" onclick="showToast('Assigning collector to ${r.id}','success')">Assign</button></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  return d;
}

function renderAdminSubscriptions() {
  const d = div('');
  d.innerHTML = `
    <div class="admin-page-title">Daily Subscription Directory & Dispatch</div>
    <div class="admin-page-sub">Manage active daily collection recurring plans, weekly off-days, and geofenced collector dispatch.</div>
    <div class="admin-stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:1.5rem;">
      ${[{l:'Active Plans',v:'8,241',i:'✅'},{l:'Weekly Off',v:'Wednesday',i:'🗓️'},{l:'Radius Filter',v:'10 km',i:'📍'},{l:'MRR',v:'₹18.4L',i:'💰'}]
        .map(s => `<div class="admin-stat-card"><div class="admin-stat-label">${s.l}<div class="admin-stat-icon">${s.i}</div></div><div class="admin-stat-value">${s.v}</div></div>`).join('')}
    </div>

    <!-- WEEKLY OFF-DAY MANAGER FOR ADMIN -->
    <div class="card card-body" style="margin-bottom:1.5rem;background:var(--clr-primary-50);border:1px solid var(--clr-primary-200);padding:1.25rem;">
      <div style="font-weight:800;font-size:1rem;color:var(--clr-primary-900);margin-bottom:.5rem;">🗓️ Weekly Off-Day Manager for Daily Household Plans</div>
      <p style="font-size:.8rem;color:var(--clr-gray-600);margin-bottom:.875rem;">
        Select which day of the week is configured as the official <strong>Weekly Off-Day</strong> (e.g. Wednesday) for all daily household garbage pickups:
      </p>
      <div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.75rem;">
        ${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map(day => `
          <button class="btn ${day === 'Wednesday' ? 'btn-primary' : 'btn-outline'}" style="font-size:.75rem;padding:.4rem .75rem;" onclick="setSpaWeeklyOffDay('${day}')">
            ${day} ${day === 'Wednesday' ? '✓ (Weekly Off)' : ''}
          </button>
        `).join('')}
      </div>
      <div style="font-size:.75rem;color:var(--clr-primary-900);background:white;padding:.5rem .75rem;border-radius:var(--radius-lg);border:1px solid var(--clr-primary-200);">
        💡 Setting <strong>Wednesday</strong> as Weekly Off pauses daily pickup dispatch on Wednesdays for all customers and collectors.
      </div>
    </div>`;
  return d;
}

function renderAdminRecycling() {
  const d = div('');
  d.innerHTML = `
    <div class="admin-page-title">Recycling Management</div>
    <div class="admin-page-sub">Track materials, prices, and recycling partners</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
      ${[
        {material:'Plastic',price:'₹12/kg',collected:'1.2T',icon:'🧴'},
        {material:'Paper',price:'₹8/kg',collected:'0.8T',icon:'📄'},
        {material:'Metal',price:'₹25/kg',collected:'0.4T',icon:'🔧'},
        {material:'Cardboard',price:'₹6/kg',collected:'0.6T',icon:'📦'},
        {material:'Glass',price:'₹3/kg',collected:'0.2T',icon:'🍾'},
        {material:'E-Waste',price:'₹50/kg',collected:'0.05T',icon:'💻'},
      ].map(m => `
        <div class="admin-stat-card">
          <div style="font-size:2rem;margin-bottom:.5rem;">${m.icon}</div>
          <div style="font-weight:800;font-size:1rem;">${m.material}</div>
          <div style="font-size:.8rem;color:var(--clr-primary);font-weight:700;margin:.25rem 0;">${m.price}</div>
          <div style="font-size:.75rem;color:var(--clr-gray-500);">Collected: ${m.collected}</div>
          <button class="btn btn-outline btn-sm" style="margin-top:.75rem;justify-content:center;width:100%;" onclick="showToast('Edit ${m.material} price','success')">Edit Price</button>
        </div>`).join('')}
    </div>`;
  return d;
}

function renderAdminPayments() {
  const d = div('');
  d.innerHTML = `
    <div class="admin-page-title">Payments</div>
    <div class="admin-page-sub">Customer payments, collector payouts, and platform revenue</div>
    <div class="admin-stats-grid" style="margin-bottom:1.5rem;">
      ${[{l:'Total Revenue (Aug)',v:'₹24.6L',i:'💰'},{l:'Collector Payouts',v:'₹18.2L',i:'🚛'},{l:'Platform Revenue',v:'₹6.4L',i:'🏦'},{l:'Pending Payouts',v:'₹2.1L',i:'⏳'},{l:'Failed Payments',v:'42',i:'⚠️'},{l:'Refunds',v:'₹12,400',i:'↩️'},{l:'Recycling Payouts',v:'₹84,200',i:'♻️'},{l:'Avg Order Value',v:'₹187',i:'📊'}]
        .map(s => `<div class="admin-stat-card"><div class="admin-stat-label">${s.l}<div class="admin-stat-icon">${s.i}</div></div><div class="admin-stat-value">${s.v}</div></div>`).join('')}
    </div>
    <div class="admin-table-wrap">
      <div class="admin-table-header"><div class="admin-table-title">Recent Transactions</div><button class="btn btn-outline btn-sm">Export CSV</button></div>
      <table class="admin-table">
        <thead><tr><th>ID</th><th>Customer</th><th>Type</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead>
        <tbody>
          ${[
            {id:'#TXN-4421',c:'Priya Sharma',type:'Subscription',amt:'₹299',method:'UPI',st:'Success'},
            {id:'#TXN-4420',c:'Rahul Khanna',type:'On-Demand',amt:'₹79',method:'Card',st:'Success'},
            {id:'#TXN-4419',c:'Housing Soc A',type:'Business Plan',amt:'₹2,499',method:'Net Banking',st:'Success'},
            {id:'#TXN-4418',c:'Kavitha Rao',type:'Subscription',amt:'₹299',method:'UPI',st:'Failed'},
            {id:'#TXN-4417',c:'Arjun Tiwari',type:'On-Demand',amt:'₹59',method:'Wallet',st:'Success'},
          ].map(r => `<tr>
            <td style="font-family:monospace;font-size:.8rem;color:var(--clr-gray-500);">${r.id}</td>
            <td style="font-weight:600;">${r.c}</td>
            <td>${r.type}</td>
            <td style="font-weight:700;">${r.amt}</td>
            <td>${r.method}</td>
            <td><span class="badge ${r.st==='Success'?'badge-success':'badge-error'}">${r.st}</span></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  return d;
}

function renderAdminReports() {
  const d = div('');
  d.innerHTML = `
    <div class="admin-page-title">Reports & Analytics</div>
    <div class="admin-page-sub">Comprehensive performance reports and business analytics</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-bottom:1.5rem;">
      ${[
        {title:'Daily Pickups Report',desc:'Pickup volume, completion rate, and missed pickups by day',icon:'📊'},
        {title:'Revenue Report',desc:'Revenue breakdown by service type, subscription, and on-demand',icon:'💰'},
        {title:'Customer Growth',desc:'New registrations, retention, churn rate',icon:'👥'},
        {title:'Collector Performance',desc:'Individual ratings, completion rates, earnings',icon:'🚛'},
        {title:'Waste Volume',desc:'Total waste collected by category and area',icon:'🗑️'},
        {title:'Recycling Report',desc:'Material volumes, payouts, partner performance',icon:'♻️'},
      ].map(r => `
        <div class="card card-body" style="cursor:pointer;" onclick="showToast('Generating ${r.title}...','success')">
          <div style="font-size:2rem;margin-bottom:.75rem;">${r.icon}</div>
          <div style="font-weight:700;margin-bottom:.25rem;">${r.title}</div>
          <div style="font-size:.8rem;color:var(--clr-gray-500);margin-bottom:1rem;">${r.desc}</div>
          <div style="display:flex;gap:.5rem;">
            <button class="btn btn-outline btn-sm">View</button>
            <button class="btn btn-ghost btn-sm">Export</button>
          </div>
        </div>`).join('')}
    </div>`;
  return d;
}

// ── Icons (SVG inline) ─────────────────────────────────────
function homeIcon()    { return '<svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><polyline points="9,22 9,12 15,12 15,22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'; }
function pickupIcon()  { return '<svg width="18" height="18" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 6v6l4 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'; }
function calIcon()     { return '<svg width="18" height="18" fill="none" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/><path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'; }
function recycleIcon() { return '<svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M7 19H4a2 2 0 01-2-2v-3m5-7L4 4m0 0h5m-5 0v5M17 19h3a2 2 0 002-2v-3m-5-7l3-3m0 0h-5m5 0v5M9 9l6 6M9 15l6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'; }
function profileIcon() { return '<svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/></svg>'; }
function payIcon()     { return '<svg width="18" height="18" fill="none" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" stroke-width="2"/><path d="M2 10h20" stroke="currentColor" stroke-width="2"/></svg>'; }

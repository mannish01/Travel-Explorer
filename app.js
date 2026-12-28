const TRIPS = {
  manali: {
    name: 'Manali',
    region: 'Himachal Pradesh',
    days: 5,
    nights: 4,
    basePrice: 14500,
    extraNightRate: 2800,
    bestSeason: 'October – June',
    includes: 'Riverside stay, daily breakfast, Solang & local sightseeing cab, pickup/drop from Volvo stand.',
    itinerary: [
      { day: 'Day 1', title: 'Arrival & Old Manali walk', desc: 'Check in, unwind by the Beas River, and explore Hadimba Temple and Mall Road cafés.' },
      { day: 'Day 2', title: 'Solang Valley adventure', desc: 'Full-day excursion for cable car views, paragliding, or seasonal snow activities.' },
      { day: 'Day 3', title: 'Atal Tunnel & Sissu excursion', desc: 'Scenic drive across the tunnel to Sissu Waterfall and Lahaul valley viewpoints.' },
      { day: 'Day 4', title: 'Naggar Castle & local craft', desc: 'Heritage drive to Naggar, art gallery visit, and relaxed evening bonfire at the hotel.' },
      { day: 'Day 5', title: 'Departure', desc: 'Leisurely breakfast, souvenir shopping, and transfer to the Volvo stand or airport.' },
    ],
  },
  tawang: {
    name: 'Tawang',
    region: 'Arunachal Pradesh',
    days: 6,
    nights: 5,
    basePrice: 21900,
    extraNightRate: 3400,
    bestSeason: 'March – October',
    includes: 'Mountain stays, daily breakfast, private SUV, driver allowance, and Arunachal ILP permit processing.',
    itinerary: [
      { day: 'Day 1', title: 'Guwahati to Dirang', desc: 'Drive into the foothills with scenic river valley stops and overnight stay in Dirang.' },
      { day: 'Day 2', title: 'Sela Pass to Tawang', desc: 'Cross the high-altitude Sela Pass (13,700 ft), visit Sela Lake, and arrive in Tawang.' },
      { day: 'Day 3', title: 'Tawang Monastery & town', desc: 'Explore India’s largest monastery, Urgelling Monastery, and the Tawang War Memorial.' },
      { day: 'Day 4', title: 'Madhuri Lake & high passes', desc: 'Day trip to Shonga-tser (Madhuri) Lake and PTSO Lake with alpine photo stops.' },
      { day: 'Day 5', title: 'Return via Bomdila', desc: 'Descend to Bomdila with a stop at Jang (Nuranang) Falls along the route.' },
      { day: 'Day 6', title: 'Departure to Guwahati', desc: 'Morning drive back to Guwahati airport or railway station.' },
    ],
  },
  ooty: {
    name: 'Ooty',
    region: 'Tamil Nadu',
    days: 4,
    nights: 3,
    basePrice: 11800,
    extraNightRate: 2400,
    bestSeason: 'September – May',
    includes: 'Hill-view cottage/hotel, daily breakfast, private cab, and Nilgiri toy train ticket assistance.',
    itinerary: [
      { day: 'Day 1', title: 'Arrival & Ooty Lake', desc: 'Check into your hillside stay, visit Botanical Gardens, and take an evening boat ride.' },
      { day: 'Day 2', title: 'Coonoor & tea estates', desc: 'Scenic Nilgiri Mountain Railway ride, Sim’s Park, and a guided tea factory tasting.' },
      { day: 'Day 3', title: 'Doddabetta & Pykara Falls', desc: 'Morning panoramic peak views, pine forest stop, and afternoon visit to Pykara Lake.' },
      { day: 'Day 4', title: 'Departure', desc: 'Pick up homemade Nilgiri chocolates and transfer to Coimbatore or Mettupalayam.' },
    ],
  },
};

function formatINR(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

// Sticky navbar transition & scroll progress hairline
function updateHeaderState() {
  const header = document.getElementById('site-header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
  const progress = document.getElementById('scroll-progress');
  if (progress) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
    progress.style.width = `${pct}%`;
  }
}
document.addEventListener('scroll', updateHeaderState, { passive: true });
updateHeaderState();

// Hero Featured Route Spotlight switcher
const SPOTLIGHT_DATA = {
  tawang: {
    name: 'Tawang',
    price: 'From ₹21,900',
    duration: '6 days, 5 nights',
    img: 'images/Twanag.jpg',
    alt: 'Tawang monastery surrounded by mountain peaks',
    desc: 'Sela Pass, historic monasteries, and ILP permits handled for you.',
  },
  manali: {
    name: 'Manali',
    price: 'From ₹14,500',
    duration: '5 days, 4 nights',
    img: 'images/Manali.jpg',
    alt: 'Snow-capped peaks and valley in Manali',
    desc: 'Solang Valley adventures, Atal Tunnel drives, and riverside stays.',
  },
  ooty: {
    name: 'Ooty',
    price: 'From ₹11,800',
    duration: '4 days, 3 nights',
    img: 'images/Ooty.jpg',
    alt: 'Misty green tea estates in Ooty',
    desc: 'Nilgiri toy train rides, tea estates, and peaceful hill cottages.',
  },
};

let currentSpotlightKey = 'tawang';
const spotlightKeys = ['tawang', 'manali', 'ooty'];
let spotlightTimer = null;

function setSpotlight(key) {
  const item = SPOTLIGHT_DATA[key];
  if (!item) return;
  currentSpotlightKey = key;

  const img = document.getElementById('spotlight-img');
  if (img) {
    img.style.opacity = '0.35';
    setTimeout(() => {
      img.src = item.img;
      img.alt = item.alt;
      img.style.opacity = '1';
    }, 150);
  }
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  set('spotlight-name', item.name);
  set('spotlight-price', item.price);
  set('spotlight-duration', item.duration);
  set('spotlight-desc', item.desc);

  document.querySelectorAll('.spotlight-dot').forEach((dot) => {
    const active = dot.dataset.spotlight === key;
    dot.classList.toggle('active', active);
    dot.setAttribute('aria-selected', String(active));
  });
}

document.querySelectorAll('.spotlight-dot').forEach((dot) => {
  dot.addEventListener('click', () => {
    setSpotlight(dot.dataset.spotlight);
    if (spotlightTimer) clearInterval(spotlightTimer);
  });
});

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  spotlightTimer = setInterval(() => {
    const idx = (spotlightKeys.indexOf(currentSpotlightKey) + 1) % spotlightKeys.length;
    setSpotlight(spotlightKeys[idx]);
  }, 6000);
}

const spotlightOpenBtn = document.getElementById('spotlight-open');
if (spotlightOpenBtn) {
  spotlightOpenBtn.addEventListener('click', () => {
    const trigger = document.querySelector(`[data-itinerary="${currentSpotlightKey}"]`);
    if (trigger) trigger.click();
  });
}

// Subtle scroll-reveal via IntersectionObserver
const revealTargets = document.querySelectorAll(
  '.section-head, .dest-col, .estimator-controls, .estimate-summary, .feature-item, .review-card, .about-photo, .panel-card, .newsletter-card, .contact-details-card'
);
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );
  revealTargets.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// Pre-fill inquiry form and scroll smoothly
function prefillInquiry(text) {
  const messageEl = document.getElementById('message');
  const contactSection = document.getElementById('contact');
  if (messageEl) {
    messageEl.value = text;
  }
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const nameEl = document.getElementById('name');
      if (nameEl) nameEl.focus({ preventScroll: true });
    }, 450);
  }
}

// Destination filters
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.dest-col').forEach((col) => {
      const tags = (col.dataset.tags || '').split(' ');
      const show = filter === 'all' || tags.includes(filter);
      col.classList.toggle('d-none', !show);
    });
  });
});

// Direct inquire buttons on destination cards
document.querySelectorAll('[data-inquire]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const pkg = btn.dataset.inquire;
    prefillInquiry(`Hi, I would like a quote for the ${pkg} package.\nPreferred dates: \nNumber of travelers: `);
  });
});

// Itinerary modal
const itineraryModalEl = document.getElementById('itineraryModal');
const itineraryModal = itineraryModalEl && window.bootstrap ? new bootstrap.Modal(itineraryModalEl) : null;
let activeItineraryTrip = null;

document.querySelectorAll('[data-itinerary]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.itinerary;
    const trip = TRIPS[key];
    if (!trip || !itineraryModal) return;

    activeItineraryTrip = trip;
    document.getElementById('itineraryModalTitle').textContent = `${trip.name} — ${trip.days} days, ${trip.nights} nights`;
    document.getElementById('itineraryModalMeta').textContent = `${trip.region} · Best season: ${trip.bestSeason}`;
    document.getElementById('itineraryModalPrice').textContent = `Starting from ${formatINR(trip.basePrice)} / person`;

    const body = document.getElementById('itineraryModalBody');
    body.innerHTML = `
      <p class="text-muted small mb-3"><strong>Includes:</strong> ${trip.includes}</p>
      ${trip.itinerary
        .map(
          (item) => `
        <div class="itinerary-day">
          <span class="day-badge">${item.day}</span>
          <div>
            <strong class="d-block">${item.title}</strong>
            <span class="text-muted small">${item.desc}</span>
          </div>
        </div>`
        )
        .join('')}
    `;

    itineraryModal.show();
  });
});

const itineraryInquireBtn = document.getElementById('itineraryInquireBtn');
if (itineraryInquireBtn) {
  itineraryInquireBtn.addEventListener('click', () => {
    if (!activeItineraryTrip) return;
    if (itineraryModal) itineraryModal.hide();
    prefillInquiry(
      `Hi, I'm interested in the ${activeItineraryTrip.name} (${activeItineraryTrip.days}D/${activeItineraryTrip.nights}N) itinerary.\nPreferred dates: \nNumber of travelers: `
    );
  });
}

// Interactive Trip Cost Estimator
const estDest = document.getElementById('est-dest');
const estTier = document.getElementById('est-tier');
const estTravelers = document.getElementById('est-travelers');
const estNights = document.getElementById('est-nights');
const estInsurance = document.getElementById('est-insurance');

function calculateEstimate() {
  if (!estDest || !estTier || !estTravelers || !estNights) return null;

  const trip = TRIPS[estDest.value] || TRIPS.manali;
  const multiplier = parseFloat(estTier.value) || 1;
  const travelers = parseInt(estTravelers.value, 10) || 1;
  const extraNights = parseInt(estNights.value, 10) || 0;
  const insurance = estInsurance && estInsurance.checked ? 750 : 0;

  document.getElementById('est-travelers-val').textContent = `${travelers} ${travelers === 1 ? 'traveler' : 'travelers'}`;
  document.getElementById('est-nights-val').textContent = `${extraNights} ${extraNights === 1 ? 'night' : 'nights'}`;

  const totalDays = trip.days + extraNights;
  const totalNights = trip.nights + extraNights;
  const perPerson = (trip.basePrice + extraNights * trip.extraNightRate) * multiplier + insurance;
  const subtotal = perPerson * travelers;
  const qualifiesDiscount = travelers >= 4;
  const discount = qualifiesDiscount ? subtotal * 0.2 : 0;
  const total = subtotal - discount;

  document.getElementById('sum-trip').textContent = `${trip.name} · ${totalDays}D/${totalNights}N`;
  document.getElementById('sum-per-person').textContent = formatINR(perPerson);
  document.getElementById('sum-subtotal').textContent = formatINR(subtotal);
  document.getElementById('sum-discount').textContent = qualifiesDiscount ? `−${formatINR(discount)}` : '₹0';
  const totalEl = document.getElementById('sum-total');
  totalEl.textContent = formatINR(total);
  totalEl.classList.remove('price-pulse');
  void totalEl.offsetWidth;
  totalEl.classList.add('price-pulse');
  setTimeout(() => totalEl.classList.remove('price-pulse'), 240);

  const badge = document.getElementById('est-discount-badge');
  const discountRow = document.getElementById('sum-discount-row');
  if (badge) badge.classList.toggle('d-none', !qualifiesDiscount);
  if (discountRow) discountRow.classList.toggle('d-none', !qualifiesDiscount);

  return { trip, totalDays, totalNights, travelers, tierLabel: estTier.options[estTier.selectedIndex].text, insurance: insurance > 0, total, qualifiesDiscount };
}

[estDest, estTier, estTravelers, estNights, estInsurance].forEach((el) => {
  if (el) el.addEventListener('input', calculateEstimate);
});
calculateEstimate();

const estInquireBtn = document.getElementById('est-inquire-btn');
if (estInquireBtn) {
  estInquireBtn.addEventListener('click', () => {
    const est = calculateEstimate();
    if (!est) return;
    const discountNote = est.qualifiesDiscount ? ' (20% family discount applied)' : '';
    const insNote = est.insurance ? 'Yes' : 'No';
    prefillInquiry(
      `Hi, I would like to request a quote based on this estimate:\n` +
        `- Destination: ${est.trip.name} (${est.totalDays}D/${est.totalNights}N)\n` +
        `- Travelers: ${est.travelers}\n` +
        `- Comfort tier: ${est.tierLabel}\n` +
        `- Travel insurance: ${insNote}\n` +
        `- Estimated total: ${formatINR(est.total)}${discountNote}\n` +
        `- Preferred dates: `
    );
  });
}

// Hero Quick Trip Finder syncs into the Estimator and scrolls smoothly
const tripFinder = document.getElementById('trip-finder');
if (tripFinder) {
  tripFinder.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = document.getElementById('finder-dest').value;
    const travelers = document.getElementById('finder-travelers').value;
    if (estDest) estDest.value = dest;
    if (estTravelers) estTravelers.value = travelers;
    calculateEstimate();
    document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
  });
}

// AJAX forms for Contact & Newsletter (existing PHP/MySQL endpoints)
function attachAjaxForm(selector, feedbackId) {
  const form = document.querySelector(selector);
  if (!form) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const feedbackEl = document.getElementById(feedbackId);
    const originalText = submitBtn ? submitBtn.textContent : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    if (feedbackEl) {
      feedbackEl.className = 'mt-3 small d-none';
      feedbackEl.textContent = '';
    }

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
      });

      const data = await response.json().catch(() => ({
        ok: response.ok,
        message: response.ok ? 'Submitted successfully.' : 'Something went wrong. Please try again.',
      }));

      if (feedbackEl) {
        feedbackEl.textContent = data.message || (data.ok ? 'Success.' : 'Request failed.');
        feedbackEl.className = `mt-3 small alert ${data.ok ? 'alert-success' : 'alert-danger'} py-2 px-3 mb-0`;
      }

      if (data.ok) {
        form.reset();
      }
    } catch {
      if (feedbackEl) {
        feedbackEl.textContent = 'Network error. Please try again.';
        feedbackEl.className = 'mt-3 small alert alert-danger py-2 px-3 mb-0';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  });
}

attachAjaxForm('form[action="newsletter.php"]', 'newsletter-feedback');
attachAjaxForm('form[action="submit.php"]', 'contact-feedback');

// Practical Trip Assistant
function toggleChat() {
  const chat = document.getElementById('chat-widget');
  const toggle = document.getElementById('chat-toggle');
  if (!chat) return;
  const open = chat.style.display === 'flex';
  chat.style.display = open ? 'none' : 'flex';
  if (toggle) toggle.setAttribute('aria-expanded', String(!open));
}

function handleKey(event) {
  if (event.key === 'Enter') {
    sendMessage();
  }
}

function sendMessage(prefill) {
  const input = document.getElementById('user-input');
  const message = typeof prefill === 'string' ? prefill : input ? input.value.trim() : '';
  if (!message) return;

  addMessage('user', message);
  if (input && typeof prefill !== 'string') input.value = '';

  setTimeout(() => {
    addMessage('bot', getBotResponse(message));
  }, 300);
}

function addMessage(sender, text) {
  const chatBody = document.getElementById('chat-body');
  if (!chatBody) return;
  const msgDiv = document.createElement('div');
  msgDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
  msgDiv.textContent = text;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function getBotResponse(userMsg) {
  const lower = userMsg.toLowerCase();
  if (lower.includes('season') || lower.includes('when') || lower.includes('best time')) {
    return 'Manali is great Oct–Jun (snow Dec–Feb), Tawang Mar–Oct, and Ooty Sep–May.';
  } else if (lower.includes('discount') || lower.includes('family') || lower.includes('offer')) {
    return 'Groups of 4 or more travelers automatically get 20% off the package subtotal in our Trip Estimator.';
  } else if (lower.includes('permit') || lower.includes('ilp') || lower.includes('tawang')) {
    return 'Yes, Tawang requires an Arunachal Pradesh Inner Line Permit (ILP). We handle the paperwork for you.';
  } else if (lower.includes('include')) {
    return 'Standard packages cover vetted stays, daily breakfast, private sightseeing cabs, driver allowances, and required local permits.';
  } else if (lower.includes('price') || lower.includes('cost') || lower.includes('budget')) {
    return 'Starting prices per person: Ooty ₹11,800, Manali ₹14,500, and Tawang ₹21,900. Try the Trip Estimator above to customize.';
  } else if (lower.includes('hello') || lower.includes('hi')) {
    return 'Hi! I can help with best travel seasons, pricing, inclusions, and Tawang permits.';
  }
  return 'Use the Trip Estimator for an instant quote, or submit the Contact form and a planner will reply within 24 hours.';
}

document.querySelectorAll('#quick-chips button').forEach((chip) => {
  chip.addEventListener('click', () => {
    sendMessage(chip.dataset.prompt || chip.textContent);
  });
});

// ── Config ───────────────────────────────────────────
const API_BASE = 'http://localhost:8000';

// ── State ────────────────────────────────────────────
let currentData = null;
let searchHistory = JSON.parse(localStorage.getItem('tripHistory') || '[]');

const loadingMessages = [
  
  'Finding the best flights...',
  'Searching hotels...',
  'Discovering local gems...',
  'Building your itinerary...',
  'Almost ready...'
];

// ── Main Function ─────────────────────────────────────
async function planTrip() {
  const origin      = document.getElementById('origin').value.trim();
  const destination = document.getElementById('destination').value.trim();
  const budget      = document.getElementById('budget').value;
  const days        = document.getElementById('days').value;

  if (!destination) { alert('Please enter a destination city!'); return; }

  showLoading();
  document.getElementById('planBtn').disabled = true;

  try {
    const response = await fetch(`${API_BASE}/plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ origin, destination, budget, days: parseInt(days) })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.detail || 'Server error');
    }

    const data = await response.json();
    currentData = data;
    saveToHistory(origin, destination);
    renderResults(data, destination, origin);

  } catch (err) {
    console.error(err);
    alert(`Error: ${err.message}\n\nMake sure the backend is running on port 8000.`);
  } finally {
    hideLoading();
    document.getElementById('planBtn').disabled = false;
  }
}

// ── Loading ───────────────────────────────────────────
let loadingInterval = null;

function showLoading() {
  document.getElementById('loadingScreen').style.display = 'flex';
  document.getElementById('results').style.display = 'none';
  let i = 0;
  document.getElementById('loadingMsg').textContent = loadingMessages[0];
  loadingInterval = setInterval(() => {
    i = (i + 1) % loadingMessages.length;
    document.getElementById('loadingMsg').textContent = loadingMessages[i];
  }, 1800);
}

function hideLoading() {
  clearInterval(loadingInterval);
  document.getElementById('loadingScreen').style.display = 'none';
}

// ── Render Results ─────────────────────────────────────
function renderResults(data, dest, origin) {
  document.getElementById('destTitle').textContent = `✈ ${origin} → ${dest}`;

  const s = data.summary || {};
  document.getElementById('summaryPills').innerHTML = [
    s.est_flight_price && `<span class="pill">Flights ${s.est_flight_price}</span>`,
    s.est_hotel_night  && `<span class="pill">Hotels ${s.est_hotel_night}</span>`,
    s.best_season      && `<span class="pill">Best time: ${s.best_season}</span>`,
    s.currency         && `<span class="pill">${s.currency}</span>`
  ].filter(Boolean).join('');

  document.getElementById('results').style.display = 'block';
  document.querySelectorAll('.tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  renderTab('flights');
  window.scrollTo({ top: document.getElementById('results').offsetTop - 20, behavior: 'smooth' });
}

// ── Tab Switching ──────────────────────────────────────
function switchTab(tab, el) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderTab(tab);
}

function renderTab(tab) {
  const c = document.getElementById('tabContent');
  const d = currentData;
  if (!d) return;
  if (tab === 'flights')   c.innerHTML = renderFlights(d.flights || []);
  if (tab === 'hotels')    c.innerHTML = renderHotels(d.hotels || []);
  if (tab === 'places')    c.innerHTML = renderPlaces(d.places || []);
  if (tab === 'cafes')     c.innerHTML = renderCafes(d.cafes || []);
  if (tab === 'itinerary') c.innerHTML = renderItinerary(d.itinerary || []);
  if (tab === 'tips')      c.innerHTML = renderTips(d.tips || []);
}

// ── Render Functions ───────────────────────────────────
function renderFlights(flights) {
  return `<h2 class="section-heading">Available Flights</h2><div class="cards-grid">` +
    flights.map(f => `
    <div class="card">
      <div class="flight-card">
        <div>
          <div class="flight-times">${f.departure} → ${f.arrival}</div>
          <div class="flight-meta">${f.airline} · ${f.duration} · ${f.stops}</div>
        </div>
        <div style="text-align:right">
          <div class="card-price">${f.price}</div>
          <span class="badge ${tierBadge(f.tier)}">${f.tier}</span>
        </div>
      </div>
    </div>`).join('') + '</div>';
}

function renderHotels(hotels) {
  return `<h2 class="section-heading">Hotel Recommendations</h2><div class="cards-grid">` +
    hotels.map(h => `
    <div class="card">
      <div class="card-type">${'★'.repeat(h.stars || 3)}</div>
      <div class="card-name">${h.name}</div>
      <div class="card-sub">${h.area}</div>
      <div class="card-price">${h.price_per_night}</div>
      <div class="card-sub">${h.highlight}</div>
      <span class="badge ${tierBadge(h.tier)}">${h.tier}</span>
    </div>`).join('') + '</div>';
}

function renderPlaces(places) {
  return `<h2 class="section-heading">Places to Visit</h2><div class="cards-grid">` +
    places.map(p => `
    <div class="card">
      <div class="card-type">${p.type}</div>
      <div class="card-name">${p.name}</div>
      <div class="card-sub">${p.description}</div>
      <div class="card-tip">💡 ${p.tip}</div>
      <span class="badge ${p.free ? 'badge-green' : 'badge-blue'}">${p.free ? 'Free Entry' : 'Paid'}</span>
    </div>`).join('') + '</div>';
}

function renderCafes(cafes) {
  return `<h2 class="section-heading">Cafes & Restaurants</h2><div class="cards-grid">` +
    cafes.map(r => `
    <div class="card">
      <div class="card-type">${r.type} · ${r.area}</div>
      <div class="card-name">${r.name}</div>
      <div class="card-sub">${r.specialty}</div>
      <span class="badge ${priceBadge(r.price_range)}">${r.price_range}</span>
    </div>`).join('') + '</div>';
}

function renderItinerary(days) {
  return `<h2 class="section-heading">Day-by-Day Itinerary</h2>` +
    days.map(day => `
    <div class="itin-day">
      <div class="itin-day-header">Day ${day.day} — ${day.theme}</div>
      <div class="itin-items">
        ${(day.items || []).map(item => `
        <div class="itin-item">
          <div class="itin-time">${item.time}</div>
          <div class="itin-activity">${item.activity}</div>
        </div>`).join('')}
      </div>
    </div>`).join('');
}

function renderTips(tips) {
  const icons = { 'Best Time':'🗓','Currency':'💵','Transport':'🚇','Visa':'📋',
    'Budget':'💰','Safety':'🛡','Language':'🗣','Food':'🍽','Culture':'🏛','Weather':'☀' };
  return `<h2 class="section-heading">Travel Tips</h2><div class="tips-grid">` +
    tips.map(t => `
    <div class="tip-card">
      <div class="tip-icon">${icons[t.label] || '💡'}</div>
      <div>
        <div class="tip-label">${t.label}</div>
        <div class="tip-text">${t.detail}</div>
      </div>
    </div>`).join('') + '</div>';
}

// ── Helpers ────────────────────────────────────────────
function tierBadge(tier) {
  if (!tier) return 'badge-blue';
  const t = tier.toLowerCase();
  if (t.includes('cheap') || t.includes('budget')) return 'badge-green';
  if (t.includes('luxury')) return 'badge-red';
  if (t.includes('fast')) return 'badge-blue';
  return 'badge-amber';
}

function priceBadge(p) {
  if (p === '$') return 'badge-green';
  if (p === '$$$') return 'badge-red';
  return 'badge-amber';
}

// ── History ────────────────────────────────────────────
function saveToHistory(origin, dest) {
  const entry = `${origin} → ${dest}`;
  searchHistory = [entry, ...searchHistory.filter(e => e !== entry)].slice(0, 6);
  localStorage.setItem('tripHistory', JSON.stringify(searchHistory));
  renderHistory();
}

function renderHistory() {
  if (searchHistory.length === 0) return;
  document.getElementById('historySection').style.display = 'block';
  document.getElementById('historyList').innerHTML = searchHistory.map(entry => {
    const [from, to] = entry.split(' → ');
    return `<div class="history-chip" data-from="${from.replace(/"/g,'&quot;')}" data-to="${to.replace(/"/g,'&quot;')}">${entry}</div>`;
  }).join('');
  document.querySelectorAll('.history-chip').forEach(chip => {
    chip.addEventListener('click', () => loadHistory(chip.dataset.from, chip.dataset.to));
  });
}

function loadHistory(origin, dest) {
  document.getElementById('origin').value = origin;
  document.getElementById('destination').value = dest;
  planTrip();
}

// ── Init ───────────────────────────────────────────────
renderHistory();
document.addEventListener('keydown', e => { if (e.key === 'Enter') planTrip(); });

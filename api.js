/**
 * GCA — Centralized API Layer
 * All external data fetching with error handling and fallback to simulated data.
 */

const API_CONFIG = {
  USGS_EARTHQUAKE_URL: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/significant_week.geojson',
  GDELT_URL: 'https://api.gdeltproject.org/api/v2/doc/doc?query=crisis&mode=artlist&maxrecords=10&format=json',
  NEWS_API_URL: 'https://newsapi.org/v2/top-headlines',
  ALPHA_VANTAGE_URL: 'https://www.alphavantage.co/query',
  REFRESH_INTERVAL: 5 * 60 * 1000, // 5 minutes
};

// ============================================================
//  STATE — Tracks what's live vs simulated
// ============================================================
const apiState = {
  newsLive: false,
  marketsLive: false,
  earthquakesLive: false,
  gdeltLive: false,
  lastNewsRefresh: 0,
  lastMarketRefresh: 0,
  lastEarthquakeRefresh: 0,
  lastGdeltRefresh: 0,
};

// ============================================================
//  HELPER — Retrieve API Keys (Vite Env or window.ENV)
// ============================================================
function getApiKey(keyName) {
  // Try window.ENV first (injected by index.html via inline module script)
  if (window.ENV && window.ENV[keyName] && window.ENV[keyName] !== 'YOUR_' + keyName.replace('VITE_', '') + '_KEY_HERE') {
    return window.ENV[keyName];
  }
  // Fall back to import.meta.env if compiled directly by Vite
  try {
    if (import.meta.env && import.meta.env[keyName] && import.meta.env[keyName] !== 'YOUR_' + keyName.replace('VITE_', '') + '_KEY_HERE') {
      return import.meta.env[keyName];
    }
  } catch (e) {}
  return null;
}

// ============================================================
//  HELPER — Safe fetch with timeout
// ============================================================
async function safeFetch(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timer);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (err) {
    clearTimeout(timer);
    console.warn(`[GCA API] Fetch failed for ${url}:`, err.message);
    return null;
  }
}

// ============================================================
//  1. NEWS API — Real-time world headlines
// ============================================================
async function fetchLiveNews() {
  const apiKey = getApiKey('VITE_NEWS_API_KEY');
  if (!apiKey) {
    console.log('[GCA API] NewsAPI key not configured — using simulated data');
    apiState.newsLive = false;
    return null;
  }

  // 1. Try category=world as requested by user
  const url = `${API_CONFIG.NEWS_API_URL}?category=world&language=en&pageSize=20&apiKey=${apiKey}`;
  let data = await safeFetch(url);

  // 2. Fall back to category=general because NewsAPI does not support 'world' as a valid category
  if (!data || data.status === 'error') {
    console.warn('[GCA API] NewsAPI category=world failed, attempting fallback to category=general');
    const fallbackUrl = `${API_CONFIG.NEWS_API_URL}?category=general&language=en&pageSize=20&apiKey=${apiKey}`;
    data = await safeFetch(fallbackUrl);
  }

  if (!data || !data.articles || data.articles.length === 0) {
    apiState.newsLive = false;
    return null;
  }

  apiState.newsLive = true;
  apiState.lastNewsRefresh = Date.now();

  return data.articles.map(article => ({
    severity: classifyNewsSeverity(article.title + ' ' + (article.description || '')),
    text: article.title,
    source: article.source?.name || 'Unknown',
    url: article.url,
    time: formatTimeAgo(article.publishedAt),
    image: article.urlToImage,
  }));
}

function classifyNewsSeverity(text) {
  const lower = text.toLowerCase();
  if (/war|attack|killed|bomb|missile|nuclear|terror|dead|explosion|casualties/.test(lower)) return 'critical';
  if (/crisis|conflict|military|protest|sanctions|threat|cyber|hack|evacuate/.test(lower)) return 'high';
  return 'medium';
}

function formatTimeAgo(dateStr) {
  if (!dateStr) return 'JUST NOW';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'JUST NOW';
  if (mins < 60) return `${mins} MIN AGO`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} HR AGO`;
  return `${Math.floor(hrs / 24)}D AGO`;
}

// ============================================================
//  2. ALPHA VANTAGE — Real-time market data
// ============================================================
async function fetchLiveMarkets() {
  const apiKey = getApiKey('VITE_ALPHA_VANTAGE_KEY');
  if (!apiKey) {
    console.log('[GCA API] Alpha Vantage key not configured — using simulated data');
    apiState.marketsLive = false;
    return null;
  }

  const symbols = [
    { symbol: 'SPY', name: 'S&P 500', id: 'sp500' },
    { symbol: 'QQQ', name: 'NASDAQ', id: 'nasdaq' },
    { symbol: 'DIA', name: 'DOW JONES', id: 'dow' },
    { symbol: 'GLD', name: 'GOLD', id: 'gold' },
    { symbol: 'EEM', name: 'EMERGING MARKETS', id: 'eem' },
  ];

  const results = [];
  for (const sym of symbols) {
    const url = `${API_CONFIG.ALPHA_VANTAGE_URL}?function=GLOBAL_QUOTE&symbol=${sym.symbol}&apikey=${apiKey}`;
    const data = await safeFetch(url);
    if (data && data['Global Quote']) {
      const q = data['Global Quote'];
      results.push({
        id: sym.id,
        name: sym.name,
        price: parseFloat(q['05. price']) || 0,
        change: parseFloat(q['10. change percent']?.replace('%', '')) || 0,
      });
    }
    // Alpha Vantage rate limit: 5 calls/min on free tier. Delay 1.2s between calls.
    await new Promise(r => setTimeout(r, 1200));
  }

  if (results.length === 0) {
    apiState.marketsLive = false;
    return null;
  }

  apiState.marketsLive = true;
  apiState.lastMarketRefresh = Date.now();
  return results;
}

// ============================================================
//  3. USGS EARTHQUAKE API — Real seismic events
// ============================================================
async function fetchEarthquakes() {
  const data = await safeFetch(API_CONFIG.USGS_EARTHQUAKE_URL);
  if (!data || !data.features || data.features.length === 0) {
    apiState.earthquakesLive = false;
    return null;
  }

  apiState.earthquakesLive = true;
  apiState.lastEarthquakeRefresh = Date.now();

  return data.features.map(f => {
    const props = f.properties;
    const coords = f.geometry.coordinates;
    const mag = props.mag || 0;

    let severity = 'medium';
    let color = '#00e5ff';
    if (mag >= 7) { severity = 'critical'; color = '#ff2d55'; }
    else if (mag >= 5.5) { severity = 'high'; color = '#ff9500'; }

    return {
      lat: coords[1],
      lng: coords[0],
      country: props.place || 'Unknown Location',
      title: `M${mag.toFixed(1)} Earthquake — ${props.place}`,
      severity: mag >= 7 ? 100 : mag >= 5.5 ? 80 : 50,
      color: color,
      type: 'earthquake',
      magnitude: mag,
      time: new Date(props.time).toISOString(),
      url: props.url,
      yt: null,
    };
  });
}

// ============================================================
//  4. GDELT API — Real-time crisis events
// ============================================================
async function fetchGdeltCrises() {
  const data = await safeFetch(API_CONFIG.GDELT_URL, {}, 15000);
  if (!data || !data.articles || data.articles.length === 0) {
    apiState.gdeltLive = false;
    return null;
  }

  apiState.gdeltLive = true;
  apiState.lastGdeltRefresh = Date.now();

  return data.articles.map(article => ({
    name: article.title || 'Untitled Event',
    region: article.sourcecountry || 'Global',
    severity: classifyNewsSeverity(article.title || ''),
    source: article.domain || 'GDELT',
    url: article.url,
    time: article.seendate ? formatTimeAgo(article.seendate) : 'RECENT',
    image: article.socialimage || null,
  }));
}

// ============================================================
//  5. COMBINED CRISIS MARKERS (USGS + simulated conflicts)
// ============================================================
async function fetchAllCrisisMarkers() {
  const earthquakes = await fetchEarthquakes();

  // Merge with existing CRISIS_HOTSPOTS if available
  const baseMarkers = (typeof CRISIS_HOTSPOTS !== 'undefined') ? [...CRISIS_HOTSPOTS] : [];

  if (earthquakes && earthquakes.length > 0) {
    return [...baseMarkers, ...earthquakes];
  }
  return baseMarkers;
}

// ============================================================
//  6. AUTO-REFRESH — Keeps data fresh every 5 minutes
// ============================================================
let refreshTimers = {};

function startAutoRefresh() {
  console.log('[GCA API] Starting auto-refresh cycle (every 5 minutes)');

  // News refresh
  refreshTimers.news = setInterval(async () => {
    const news = await fetchLiveNews();
    if (news && typeof updateAlertFeedWithLiveData === 'function') {
      updateAlertFeedWithLiveData(news);
    }
    updateApiStatusBadge();
  }, API_CONFIG.REFRESH_INTERVAL);

  // Market refresh
  refreshTimers.markets = setInterval(async () => {
    const markets = await fetchLiveMarkets();
    if (markets && typeof updateMarketsWithLiveData === 'function') {
      updateMarketsWithLiveData(markets);
    }
    updateApiStatusBadge();
  }, API_CONFIG.REFRESH_INTERVAL);

  // Earthquake refresh
  refreshTimers.earthquakes = setInterval(async () => {
    const quakes = await fetchEarthquakes();
    if (quakes && typeof updateGlobeWithEarthquakes === 'function') {
      updateGlobeWithEarthquakes(quakes);
    }
    updateApiStatusBadge();
  }, API_CONFIG.REFRESH_INTERVAL);

  // GDELT refresh
  refreshTimers.gdelt = setInterval(async () => {
    const gdelt = await fetchGdeltCrises();
    if (gdelt && typeof updateCrisisListWithGdelt === 'function') {
      updateCrisisListWithGdelt(gdelt);
    }
    updateApiStatusBadge();
  }, API_CONFIG.REFRESH_INTERVAL);
}

// ============================================================
//  7. API STATUS INDICATORS
// ============================================================
function getApiStatus() {
  return {
    news: apiState.newsLive ? 'LIVE' : 'SIMULATED',
    markets: apiState.marketsLive ? 'LIVE' : 'SIMULATED',
    earthquakes: apiState.earthquakesLive ? 'LIVE' : 'SIMULATED',
    gdelt: apiState.gdeltLive ? 'LIVE' : 'SIMULATED',
  };
}

function updateApiStatusBadge() {
  const status = getApiStatus();
  const liveCount = Object.values(status).filter(v => v === 'LIVE').length;
  const badge = document.getElementById('api-status-badge');
  const dot = document.getElementById('api-status-dot');
  
  if (badge) {
    if (liveCount > 0) {
      badge.textContent = `${liveCount}/4 LIVE`;
      badge.style.color = 'var(--success)';
    } else {
      badge.textContent = 'SIMULATED';
      badge.style.color = 'var(--warning)';
    }
  }
  if (dot) {
    if (liveCount > 0) {
      dot.className = 'dot green';
    } else {
      dot.className = 'dot amber';
    }
  }
}

function setApiConnectingState() {
  const badge = document.getElementById('api-status-badge');
  const dot = document.getElementById('api-status-dot');
  if (badge) {
    badge.textContent = 'CONNECTING...';
    badge.style.color = 'var(--accent)';
  }
  if (dot) {
    dot.className = 'dot amber';
  }
}

// Initialize connecting status feedback immediately on load
document.addEventListener('DOMContentLoaded', () => {
  setApiConnectingState();
});

// ============================================================
//  EXPORT — Make functions globally available
// ============================================================
window.GCA_API = {
  fetchLiveNews,
  fetchLiveMarkets,
  fetchEarthquakes,
  fetchGdeltCrises,
  fetchAllCrisisMarkers,
  startAutoRefresh,
  getApiStatus,
  updateApiStatusBadge,
  setApiConnectingState,
  API_CONFIG,
  apiState,
};

console.log('[GCA API] Module loaded — call GCA_API.startAutoRefresh() to begin live data');

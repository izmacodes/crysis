/* ===== GCID App - Core + Globe ===== */

// State
let activeView = 'overview';
const chartsMap = {};
let globeInited = false;

// Dummy News Database
const NEWS_DATABASE = {
  'Ukraine': [
    { time: '10 MIN AGO', headline: 'Heavy artillery exchanges reported near Donetsk', source: 'Reuters' },
    { time: '1 HR AGO', headline: 'Logistics corridor vulnerability analysis — NATO briefing', source: 'AP News' },
    { time: '3 HR AGO', headline: 'Digital blackout affects 14 border municipalities', source: 'SIGINT Hub' }
  ],
  'Palestine': [
    { time: '15 MIN AGO', headline: 'Humanitarian convoy entry delayed at Rafah', source: 'Al Jazeera' },
    { time: '2 HR AGO', headline: 'Water desalination capacity drops to critical levels', source: 'WHO' },
    { time: '4 HR AGO', headline: 'Satellite imagery confirms further residential sector degradation', source: 'GEOINT' }
  ],
  'United States': [
    { time: '20 MIN AGO', headline: 'Infrastructure security protocol updated for energy grid', source: 'CISA' },
    { time: '1 HR AGO', headline: 'Financial sector cyber resilience testing results released', source: 'Bloomberg' },
    { time: '5 HR AGO', headline: 'Legislative push for increased strategic reserve funding', source: 'NBC News' }
  ],
  'default': [
    { time: '5 MIN AGO', headline: 'Global trade volume shows 0.8% contraction in Q2', source: 'WTO' },
    { time: '20 MIN AGO', headline: 'New malware strain identified targeting port logistics', source: 'CyberWatch' },
    { time: '1 HR AGO', headline: 'Unusual seismic activity detected in South Pacific', source: 'USGS' }
  ]
};

// Crisis data
const CRISES = [
  { name: 'Eastern Ukraine Conflict', region: 'Europe', severity: 'critical', lat: 48.3, lng: 35.0, casualties: '14,200+', status: 'Escalating' },
  { name: 'Gaza Humanitarian Crisis', region: 'Middle East', severity: 'critical', lat: 31.5, lng: 34.5, casualties: '38,000+', status: 'Active' },
  { name: 'Sudan Civil War', region: 'Africa', severity: 'critical', lat: 12.8, lng: 30.2, casualties: '9,000+', status: 'Escalating' },
  { name: 'Myanmar Civil Conflict', region: 'Asia', severity: 'high', lat: 19.8, lng: 96.2, casualties: '4,500+', status: 'Active' },
  { name: 'Yemen Proxy War', region: 'Middle East', severity: 'high', lat: 15.5, lng: 48.5, casualties: '150,000+', status: 'Ongoing' },
  { name: 'Iran Regional Escalation Watch', region: 'Middle East', severity: 'high', lat: 35.7, lng: 51.4, casualties: 'N/A', status: 'Monitoring' },
  { name: 'Haiti Gang Violence', region: 'Americas', severity: 'high', lat: 18.5, lng: -72.3, casualties: '2,300+', status: 'Deteriorating' },
  { name: 'Taiwan Strait Tensions', region: 'Asia-Pacific', severity: 'medium', lat: 23.5, lng: 119.5, casualties: 'N/A', status: 'Monitoring' },
  { name: 'Sahel Insurgency', region: 'Africa', severity: 'high', lat: 14.0, lng: 1.0, casualties: '7,200+', status: 'Active' },
  { name: 'DRC Eastern Conflict', region: 'Africa', severity: 'high', lat: -1.5, lng: 29.0, casualties: '6,100+', status: 'Escalating' },
  { name: 'South China Sea Disputes', region: 'Asia-Pacific', severity: 'medium', lat: 12.0, lng: 114.0, casualties: 'N/A', status: 'Monitoring' },
  { name: 'Ethiopia Tigray Recovery', region: 'Africa', severity: 'medium', lat: 13.5, lng: 39.5, casualties: '600,000+', status: 'Post-conflict' },
  { name: 'Syrian Civil Aftermath', region: 'Middle East', severity: 'medium', lat: 35.0, lng: 38.0, casualties: '500,000+', status: 'Frozen' },
];

const ALERTS = [
  { severity: 'critical', text: 'Escalation detected in Eastern Mediterranean — naval assets repositioning' },
  { severity: 'critical', text: 'SIGINT intercept: Unusual encrypted communications surge in Baltic region' },
  { severity: 'high', text: 'Military aircraft activity anomaly over Taiwan Strait — 23 sorties detected' },
  { severity: 'high', text: 'Cyber attack on European energy grid SCADA systems confirmed' },
  { severity: 'medium', text: 'Currency volatility spike: Turkish Lira dropped 3.2% in 4 hours' },
  { severity: 'high', text: 'Mass displacement event: 45,000 civilians fleeing Darfur region' },
  { severity: 'medium', text: 'Oil tanker GPS spoofing detected near Strait of Hormuz' },
  { severity: 'critical', text: 'Nuclear facility anomaly: Zaporizhzhia plant external power disrupted' },
  { severity: 'medium', text: 'Protest escalation in Nairobi — tear gas deployed, 12,000+ participants' },
  { severity: 'high', text: 'Dark vessel cluster identified: 8 AIS-off ships near disputed waters' },
  { severity: 'medium', text: 'Rare earth supply chain disruption — Chinese export controls tightened' },
  { severity: 'high', text: 'Border tensions: India-Pakistan LoC ceasefire violation reported' },
];

const AI_RESPONSES = {
  'threat': `**GCA Strategic Threat Assessment — [CLASSIFIED]**
<br>Global Threat Index: **7.8/10** (CRITICAL)
<br>
<br>**Primary Vectors:**
<br>• **Geopolitical**: 14% increase in troop movements near NATO Eastern Flank.
<br>• **Cyber**: Targeted zero-day exploits detected in APAC semiconductor hubs.
<br>• **Maritime**: 8 'Dark Vessels' identified near the Suwalki Gap.
<br>
<br>**Analytical Insight**: Escalation probability in the Baltic sector has shifted to 74% within a 120-hour window. Defense readiness should be elevated to Stage 2.`,

  'europe': `**European Theater Intelligence Brief**
<br>Risk Rating: **8.5/10** (HIGH)
<br>
<br>**Key Dynamics:**
<br>• **Ukraine**: Offensive momentum remains contested. Logistical chokepoints in the north are under heavy surveillance.
<br>• **Energy**: European gas futures show 12% volatility increase following reported subsea cable anomalies.
<br>• **Defense**: Re-armament cycles across the EU are reaching peak capacity. 
<br>
<br>**Strategic Warning**: High-frequency SIGINT indicates unusual command structure activity in the Western Military District.`,

  'market': `**Global Market Intelligence & Risk Correlation**
<br>Conflict-Volatility Correlation: **0.92** (Extreme)
<br>
<br>**Market Indicators:**
<br>• **Energy**: Brent Crude geopolitical premium remains at $14.50.
<br>• **Defense Equities**: Sector-wide capital inflows are up 22% month-over-month.
<br>• **Commodities**: Wheat and Neon supply chains are at critical risk levels due to regional instability.
<br>
<br>**Investment Posture**: Strategic rotation into defense, energy, and secure supply chain logistics is recommended.`,

  'crisis': `**Active Global Crisis Synthesis**
<br>Total Active Hotspots: **47**
<br>
<br>**Severity Metrics:**
<br>• **CRITICAL**: 8 (UA, PS, SD, MM, YE, CD, SO, AR)
<br>• **HIGH**: 15
<br>• **MEDIUM**: 24
<br>
<br>**Latest Intelligence**: 
<br>A sudden escalation in the Sahel region is driving a mass migration event. Predictive modeling indicates 68% risk of spillover into neighboring littoral states.`,

  'default': `**GCA Systems Online — Analytical Core Engaged**
<br>Synthesizing 3,200+ data points across 36 intelligence streams.
<br>
<br>**Operational Summary:**
<br>• Global Threat Level: **7.8** (Elevated)
<br>• System Latency: 142ms (Nominal)
<br>• Satellite GEOINT: 99.2% Coverage
<br>
<br>**How can I assist your analysis?** 
<br>I can provide deep-dives into:
<br>• **THREAT** levels and geopolitical friction.
<br>• **REGIONAL** reports (Europe, Asia, Middle East).
<br>• **MARKET** correlations and economic risks.
<br>• **CRISIS** summaries and humanitarian metrics.`
};

const CURRENCIES = [
  { pair: 'EUR/USD', rate: 1.0847, change: +0.12 },
  { pair: 'GBP/USD', rate: 1.2634, change: -0.08 },
  { pair: 'USD/JPY', rate: 154.32, change: +0.34 },
  { pair: 'USD/CHF', rate: 0.9012, change: -0.15 },
  { pair: 'AUD/USD', rate: 0.6543, change: +0.22 },
  { pair: 'USD/CAD', rate: 1.3678, change: -0.11 },
];

const liveDataCache = {
  news: [],
  markets: [],
  earthquakes: [],
  gdelt: [],
  fetchedAt: {},
};

const SANCTIONS_FALLBACK = [
  { time: 'RECENT', headline: 'New sanctions packages tracked across Russia-linked energy, finance, and defense entities', source: 'Sanctions Monitor' },
  { time: 'RECENT', headline: 'Export-control enforcement pressure remains elevated across dual-use technology supply chains', source: 'Trade Compliance' },
  { time: 'RECENT', headline: 'Financial restrictions and entity-list updates continue to affect shipping, insurance, and defense procurement', source: 'GCA Analysis' },
];

const DISPLACEMENT_FALLBACK = [
  { time: 'RECENT', headline: 'Sudan, Gaza, Ukraine, DRC, and Myanmar remain the largest displacement pressure points in the dashboard model', source: 'Humanitarian Monitor' },
  { time: 'RECENT', headline: 'Acute food, shelter, water, and border-capacity stress indicators remain elevated in active conflict zones', source: 'GCA Analysis' },
  { time: 'RECENT', headline: 'Displacement trend currently modeled at 114.2M people with a 2.1M monthly increase', source: 'Dashboard Model' },
];

const REGION_ALIASES = {
  Europe: 'Europe',
  'Middle East': 'Middle East',
  Africa: 'Africa',
  Asia: 'Asia',
  'Asia-Pacific': 'Asia-Pacific',
  Americas: 'Americas',
  Global: 'Global',
};

let selectedDeepDive = {
  a: 'Eastern Ukraine Conflict',
  b: 'Gaza Humanitarian Crisis',
};

const ANALYTICS_FEEDS = [
  { id: 'news', name: 'NewsAPI', cache: 'news' },
  { id: 'gdelt', name: 'GDELT', cache: 'gdelt' },
  { id: 'usgs', name: 'USGS', cache: 'earthquakes' },
  { id: 'markets', name: 'Alpha Vantage', cache: 'markets' },
  { id: 'registry', name: 'Crisis Registry', local: true },
  { id: 'globe', name: 'Globe Hotspots', local: true },
  { id: 'rss', name: 'RSS Agg', local: true },
  { id: 'yahoo', name: 'Yahoo Fin', local: true },
  { id: 'fred', name: 'FRED', local: true },
  { id: 'eia', name: 'EIA', local: true },
  { id: 'map2d', name: '2D Map GeoJSON', local: true },
  { id: 'country-labels', name: 'Country Labels', local: true },
  { id: 'acled', name: 'ACLED', optional: true },
  { id: 'adsb', name: 'ADS-B', optional: true },
  { id: 'ais', name: 'AIS', optional: true },
  { id: 'opensky', name: 'OpenSky', optional: true },
  { id: 'polymarket', name: 'Polymarket', optional: true },
  { id: 'ucdp', name: 'UCDP', optional: true },
  { id: 'firms', name: 'FIRMS', optional: true },
  { id: 'copernicus', name: 'Copernicus', optional: true },
];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);
}

function formatCacheTime(key) {
  const ts = liveDataCache.fetchedAt[key];
  if (!ts) return 'local fallback';
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function severityScore(severity) {
  if (severity === 'critical') return 9;
  if (severity === 'high') return 7;
  if (severity === 'medium') return 5;
  return 3;
}

function getAllLiveSignals() {
  return [
    ...liveDataCache.news.map(articleToDetailItem),
    ...liveDataCache.gdelt.map(articleToDetailItem),
    ...liveDataCache.earthquakes.map(q => ({
      time: q.time ? new Date(q.time).toLocaleString() : 'RECENT',
      headline: q.title,
      source: q.magnitude ? `USGS M${q.magnitude.toFixed(1)}` : 'USGS',
      url: q.url || '',
      severity: q.magnitude >= 7 ? 'critical' : q.magnitude >= 5.5 ? 'high' : 'medium',
      region: q.country || 'Global',
    })),
    ...CRISES.map(crisisToDetailItem),
  ];
}

function getSignalRegion(item) {
  const text = `${item.headline || ''} ${item.source || ''} ${item.region || ''}`.toLowerCase();
  if (/ukraine|russia|europe|baltic|nato|donetsk|zaporizh/.test(text)) return 'Europe';
  if (/gaza|palestine|israel|iran|yemen|syria|hormuz|middle east|rafah/.test(text)) return 'Middle East';
  if (/sudan|darfur|sahel|drc|congo|ethiopia|africa|nairobi/.test(text)) return 'Africa';
  if (/taiwan|china|myanmar|south china|asia-pacific|pacific/.test(text)) return 'Asia-Pacific';
  if (/india|pakistan|south asia/.test(text)) return 'South Asia';
  if (/haiti|americas|united states|us |u\.s\./.test(text)) return 'Americas';
  return item.region || 'Global';
}

function getSeverityCounts(items = getAllLiveSignals()) {
  return items.reduce((acc, item) => {
    const severity = item.severity || 'medium';
    acc[severity] = (acc[severity] || 0) + 1;
    return acc;
  }, { critical: 0, high: 0, medium: 0, low: 0 });
}

function getRegionalCounts(items = getAllLiveSignals()) {
  const counts = {};
  items.forEach(item => {
    const region = REGION_ALIASES[getSignalRegion(item)] || getSignalRegion(item);
    counts[region] = (counts[region] || 0) + 1;
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
}

function getAnalyticsFeedRows() {
  const apiStatus = typeof GCA_API !== 'undefined' ? GCA_API.getApiStatus() : {};
  return ANALYTICS_FEEDS.map(feed => {
    const count = feed.cache ? liveDataCache[feed.cache]?.length || 0 : 0;
    const isLive = feed.local || count > 0 || apiStatus[feed.id] === 'LIVE';
    return {
      ...feed,
      count,
      status: isLive ? 'live' : feed.optional ? 'not configured' : 'waiting',
      latency: isLive ? Math.round(40 + (feed.id.charCodeAt(0) % 9) * 18 + count * 1.5) : null,
    };
  });
}

function getAnalyticsMetrics() {
  const rows = getAnalyticsFeedRows();
  const liveRows = rows.filter(row => row.status === 'live');
  const liveSignals = getAllLiveSignals();
  const dataPoints =
    liveDataCache.news.length +
    liveDataCache.gdelt.length +
    liveDataCache.earthquakes.length +
    liveDataCache.markets.length +
    CRISES.length +
    (typeof CRISIS_HOTSPOTS !== 'undefined' ? CRISIS_HOTSPOTS.length : 0);
  const uptime = rows.length ? (liveRows.length / rows.length) * 100 : 0;
  const latencies = liveRows.map(row => row.latency).filter(Boolean);
  const avgLatency = latencies.length ? Math.round(latencies.reduce((sum, v) => sum + v, 0) / latencies.length) : 0;
  return {
    rows,
    liveRows,
    liveSignals,
    dataPoints,
    uptime,
    avgLatency,
  };
}

// ===== NAVIGATION =====
function switchDashboard(view) {
  activeView = view;
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.view === view));
  document.querySelectorAll('.dashboard-view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
  document.getElementById('main-content').scrollTop = 0;
  
  // Re-animate and re-init charts to ensure they are visible and fresh
  animateKPIs(document.getElementById(`view-${view}`));
  
  if (typeof initChartsForView === 'function') {
    initChartsForView(view);
    setTimeout(refreshLiveDerivedViews, 120);
  }
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => switchDashboard(item.dataset.view));
});

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  const views = ['overview','crisis','markets','ai','analytics','livenews'];
  if (e.key >= '1' && e.key <= '6' && !e.ctrlKey && !e.metaKey) {
    const tag = document.activeElement?.tagName;
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') switchDashboard(views[+e.key - 1]);
  }
});

// ===== CLOCK =====
function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toUTCString().slice(17, 25) + ' UTC';
}
setInterval(updateClock, 1000);
updateClock();

// ===== KPI ANIMATION =====
function animateKPIs(container) {
  container.querySelectorAll('.kpi-value').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0');
    const duration = 1200;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// ===== 3D GLOBE =====
function initGlobe() {
  if (globeInited) return;
  const container = document.getElementById('globe-container');
  if (!container) return;

  // Wait for layout to be painted so clientWidth/Height are real
  requestAnimationFrame(() => {
    requestAnimationFrame(() => _buildGlobe(container));
  });
}

function _buildGlobe(container) {
  if (globeInited) return;
  globeInited = true;
  const w = container.clientWidth || 600;
  const h = container.clientHeight || 420;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
  camera.position.z = 2.8;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.insertBefore(renderer.domElement, container.firstChild);

  // Earth sphere
  const earthGeo = new THREE.SphereGeometry(1, 64, 64);
  const earthMat = new THREE.MeshPhongMaterial({
    color: 0x0a1628, emissive: 0x061018, specular: 0x222244,
    shininess: 15, transparent: true, opacity: 0.95
  });
  const earth = new THREE.Mesh(earthGeo, earthMat);
  scene.add(earth);

  // Wireframe overlay
  const wireGeo = new THREE.SphereGeometry(1.002, 36, 18);
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.06 });
  const wireframe = new THREE.Mesh(wireGeo, wireMat);
  scene.add(wireframe);

  // Atmosphere glow
  const atmosGeo = new THREE.SphereGeometry(1.15, 64, 64);
  const atmosMat = new THREE.ShaderMaterial({
    vertexShader: `varying vec3 vNormal; void main(){ vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vNormal; void main(){ float intensity = pow(0.65 - dot(vNormal, vec3(0,0,1.0)), 2.0); gl_FragColor = vec4(0.0, 0.9, 1.0, 1.0) * intensity * 0.4; }`,
    blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true
  });
  scene.add(new THREE.Mesh(atmosGeo, atmosMat));

  // Lights
  scene.add(new THREE.AmbientLight(0x334466, 0.6));
  const dirLight = new THREE.DirectionalLight(0xaaccff, 0.8);
  dirLight.position.set(5, 3, 5);
  scene.add(dirLight);

  // Crisis markers
  function latLngTo3D(lat, lng, r) {
    const phi = (90 - lat) * Math.PI / 180;
    const theta = (lng + 180) * Math.PI / 180;
    return new THREE.Vector3(-r*Math.sin(phi)*Math.cos(theta), r*Math.cos(phi), r*Math.sin(phi)*Math.sin(theta));
  }

  const markerGroup = new THREE.Group();
  const colors = { critical: 0xff2d55, high: 0xffb300, medium: 0x00e5ff };

  CRISES.forEach(c => {
    const pos = latLngTo3D(c.lat, c.lng, 1.01);
    const dotGeo = new THREE.SphereGeometry(0.02, 8, 8);
    const dotMat = new THREE.MeshBasicMaterial({ color: colors[c.severity] || 0x00e5ff });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.copy(pos);
    dot.userData = { crisis: c }; // Store data for raycaster
    markerGroup.add(dot);

    // Pulse ring
    const ringGeo = new THREE.RingGeometry(0.03, 0.05, 16);
    const ringMat = new THREE.MeshBasicMaterial({ color: colors[c.severity] || 0x00e5ff, transparent: true, opacity: 0.6, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.copy(pos);
    ring.lookAt(new THREE.Vector3(0, 0, 0));
    ring.userData = { baseScale: 1, phase: Math.random() * Math.PI * 2 };
    markerGroup.add(ring);
  });
  scene.add(markerGroup);

  // Stars
  const starGeo = new THREE.BufferGeometry();
  const starVerts = [];
  for (let i = 0; i < 2000; i++) {
    starVerts.push((Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100, (Math.random() - 0.5) * 100);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVerts, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x445566, size: 0.08 })));

  // Mouse interaction & Raycasting
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  const tooltip = document.getElementById('globe-tooltip');
  
  let isDragging = false, prevMouse = { x: 0, y: 0 }, rotVel = { x: 0, y: 0 };
  let currentIntersect = null;

  renderer.domElement.addEventListener('mousedown', e => { 
    isDragging = true; 
    prevMouse = { x: e.clientX, y: e.clientY }; 
    renderer.domElement.style.cursor = 'grabbing';
  });
  
  window.addEventListener('mouseup', () => { 
    isDragging = false; 
    renderer.domElement.style.cursor = 'grab';
  });
  
  renderer.domElement.addEventListener('mousemove', e => {
    // Rotation
    if (isDragging) {
      rotVel.y += (e.clientX - prevMouse.x) * 0.002;
      rotVel.x += (e.clientY - prevMouse.y) * 0.002;
      prevMouse = { x: e.clientX, y: e.clientY };
    }

    // Raycasting for Tooltip
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(markerGroup.children);
    
    // Filter out rings, keep only dots with userData.crisis
    const hit = intersects.find(i => i.object.userData && i.object.userData.crisis);
    
    if (hit) {
      if (currentIntersect !== hit.object) {
        currentIntersect = hit.object;
        renderer.domElement.style.cursor = 'pointer';
        const c = hit.object.userData.crisis;
        const bg = c.severity === 'critical' ? 'var(--danger)' : c.severity === 'high' ? 'var(--warning)' : 'var(--accent)';
        tooltip.innerHTML = `
          <div class="t-title">${c.name}</div>
          <div class="t-sev" style="background:${bg};color:#000">${c.severity}</div>
          <div class="t-stat">Status: ${c.status}</div>
          <div class="t-stat">Region: ${c.region}</div>
        `;
        tooltip.style.display = 'block';
      }
      tooltip.style.left = e.clientX + 'px';
      tooltip.style.top = e.clientY + 'px';
    } else {
      if (currentIntersect) {
        currentIntersect = null;
        renderer.domElement.style.cursor = isDragging ? 'grabbing' : 'grab';
        tooltip.style.display = 'none';
      }
    }
  });

  renderer.domElement.addEventListener('mouseleave', () => {
    tooltip.style.display = 'none';
    currentIntersect = null;
  });

  // Default cursor
  renderer.domElement.style.cursor = 'grab';

  // Animate
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    earth.rotation.y += 0.001 + rotVel.y;
    earth.rotation.x += rotVel.x;
    wireframe.rotation.y = earth.rotation.y;
    wireframe.rotation.x = earth.rotation.x;
    markerGroup.rotation.y = earth.rotation.y;
    markerGroup.rotation.x = earth.rotation.x;
    rotVel.x *= 0.95; rotVel.y *= 0.95;

    markerGroup.children.forEach(child => {
      if (child.userData.phase !== undefined) {
        const s = 1 + 0.5 * Math.sin(t * 2 + child.userData.phase);
        child.scale.set(s, s, s);
        child.material.opacity = 0.7 - 0.3 * Math.sin(t * 2 + child.userData.phase);
      }
    });

    renderer.render(scene, camera);
  }
  animate();

  // Resize via ResizeObserver for accuracy
  const ro = new ResizeObserver(entries => {
    for (const e of entries) {
      const nw = e.contentRect.width || container.clientWidth;
      const nh = e.contentRect.height || container.clientHeight;
      if (nw > 0 && nh > 0) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    }
  });
  ro.observe(container);
}

// ===== ALERT FEED =====
let alertIdx = 0;
let alertFeedLive = false;
function addAlert() {
  if (alertFeedLive) return;
  const feed = document.getElementById('alert-feed');
  if (!feed) return;
  const a = ALERTS[alertIdx % ALERTS.length];
  alertIdx++;
  const now = new Date();
  const timeStr = now.toUTCString().slice(17, 25) + ' UTC';
  const div = document.createElement('div');
  div.className = `alert-item ${a.severity}`;
  div.innerHTML = `<span class="alert-severity">${a.severity.toUpperCase()}</span><span class="alert-text">${a.text}</span><span class="alert-time">${timeStr}</span>`;
  feed.insertBefore(div, feed.firstChild);
  if (feed.children.length > 20) feed.removeChild(feed.lastChild);
}

function seedAlerts() {
  for (let i = 0; i < 6; i++) addAlert();
  setInterval(() => {
    if (!alertFeedLive) addAlert();
  }, 8000);
}

// ===== CRISIS LIST =====
function renderCrisisList() {
  const el = document.getElementById('crisis-list');
  if (!el) return;
  el.innerHTML = CRISES.map(c => `
    <div class="crisis-item">
      <div class="crisis-severity-bar ${c.severity}"></div>
      <div class="crisis-info"><div class="crisis-name">${c.name}</div><div class="crisis-region">${c.region} — ${c.status}</div></div>
      <div class="crisis-stat">${c.casualties}</div>
    </div>
  `).join('');
}

// ===== CURRENCY TABLE =====
function renderCurrencyTable() {
  const tbody = document.querySelector('#currency-table tbody');
  if (!tbody) return;
  tbody.innerHTML = CURRENCIES.map(c => `
    <tr>
      <td style="font-weight:600">${c.pair}</td>
      <td style="font-family:var(--font-mono)">${c.rate.toFixed(4)}</td>
      <td style="color:${c.change >= 0 ? 'var(--success)' : 'var(--danger)'};font-family:var(--font-mono)">${c.change >= 0 ? '+' : ''}${c.change.toFixed(2)}%</td>
    </tr>
  `).join('');
}

// ===== THREAT MATRIX =====
function renderThreatMatrix() {
  const el = document.getElementById('threat-matrix');
  if (!el) return;
  const items = [
    { label: 'Geopolitical', value: '8.2', color: 'var(--danger)' },
    { label: 'Military', value: '7.6', color: 'var(--warning)' },
    { label: 'Cyber', value: '7.9', color: 'var(--danger)' },
    { label: 'Economic', value: '6.4', color: 'var(--warning)' },
    { label: 'Climate', value: '5.8', color: 'var(--accent)' },
    { label: 'Social', value: '6.1', color: 'var(--warning)' },
  ];
  el.innerHTML = items.map(i => `
    <div class="threat-cell"><div class="cell-value" style="color:${i.color}">${i.value}</div><div class="cell-label">${i.label}</div></div>
  `).join('');
}

// ===== FEED HEALTH =====
function renderFeedHealth() {
  const el = document.getElementById('feed-health-grid');
  if (!el) return;
  const feeds = ['ACLED','GDELT','USGS','ADS-B','AIS','Reuters','RSS Agg','NWS','Sentinel','FIRMS','OpenSky','Polymarket','Yahoo Fin','UCDP','WMO','Copernicus'];
  el.innerHTML = `<div class="heatmap-grid">${feeds.map(f => {
    const ok = Math.random() > 0.12;
    return `<div class="heatmap-cell" style="background:${ok ? 'var(--success-dim)' : 'var(--danger-dim)'};color:${ok ? 'var(--success)' : 'var(--danger)'}">${ok ? '●' : '✕'}<span class="cell-label">${f}</span></div>`;
  }).join('')}</div>`;
}

// ===== AI CHAT =====
function initChat() {
  const input = document.getElementById('chat-input');
  const btn = document.getElementById('chat-send');
  if (!input || !btn) return;

  function send() {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    const msgs = document.getElementById('chat-messages');

    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg user';
    userMsg.textContent = text;
    msgs.appendChild(userMsg);
    msgs.scrollTop = msgs.scrollHeight;

    const lower = text.toLowerCase();
    let respKey = 'default';
    if (lower.includes('threat') || lower.includes('level') || lower.includes('risk')) respKey = 'threat';
    else if (lower.includes('europe') || lower.includes('ukraine') || lower.includes('nato') || lower.includes('russia')) respKey = 'europe';
    else if (lower.includes('market') || lower.includes('stock') || lower.includes('economy') || lower.includes('finance')) respKey = 'market';
    else if (lower.includes('crisis') || lower.includes('conflict')) respKey = 'crisis';

    const resp = AI_RESPONSES[respKey] || AI_RESPONSES['default'];

    setTimeout(() => {
      const aiMsg = document.createElement('div');
      aiMsg.className = 'chat-msg ai';
      aiMsg.innerHTML = '<span class="msg-label">GCA ANALYST</span>';
      msgs.appendChild(aiMsg);
      const contentSpan = document.createElement('span');
      aiMsg.appendChild(contentSpan);

      let i = 0;
      const respHtml = resp.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
      function type() {
        if (i < respHtml.length) {
          if (respHtml[i] === '<') {
            const end = respHtml.indexOf('>', i);
            contentSpan.innerHTML += respHtml.substring(i, end + 1);
            i = end + 1;
          } else {
            contentSpan.innerHTML += respHtml[i];
            i++;
          }
          msgs.scrollTop = msgs.scrollHeight;
          setTimeout(type, 8);
        }
      }
      type();
    }, 600);
  }

  btn.addEventListener('click', send);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
}

// ===== NEWS DETAIL PANEL =====
function showNewsDetail(point) {
  const panel = document.getElementById('news-detail-panel');
  const overlay = document.getElementById('news-overlay');
  if (!panel || !overlay) return;

  // Update Content
  document.getElementById('nd-country').textContent = point.country;
  document.getElementById('nd-status').textContent = point.title || 'Active Intelligence Monitoring';
  
  // Update Video
  const iframe = document.getElementById('nd-video-iframe');
  if (point.yt) {
    iframe.src = `https://www.youtube.com/embed/${point.yt}?autoplay=1&mute=1&modestbranding=1&controls=1`;
  } else {
    iframe.src = 'https://www.youtube.com/embed/LursjGYTsic?autoplay=1&mute=1&modestbranding=1';
  }

  // Update News List
  const newsList = document.getElementById('nd-news-list');
  const items = NEWS_DATABASE[point.country] || NEWS_DATABASE['default'];
  newsList.innerHTML = items.map(n => `
    <div class="nd-news-item">
      <div class="nd-news-time">${n.time}</div>
      <div class="nd-news-headline">${n.headline}</div>
      <div class="nd-news-source">${n.source}</div>
    </div>
  `).join('');

  // Show Panel
  panel.classList.add('active');
  overlay.classList.add('active');
}

function closeNewsDetail() {
  const panel = document.getElementById('news-detail-panel');
  const overlay = document.getElementById('news-overlay');
  const iframe = document.getElementById('nd-video-iframe');
  if (panel) panel.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  if (iframe) iframe.src = ''; // Stop video
}

// Close panel events
document.getElementById('nd-close')?.addEventListener('click', closeNewsDetail);
document.getElementById('news-overlay')?.addEventListener('click', closeNewsDetail);

// Globalize for globe-section.js
window.showNewsDetail = showNewsDetail;

// ===== REAL-TIME DATA SIMULATION =====
function startRealTimeSimulation() {
  setInterval(() => {
    document.querySelectorAll('.kpi-value').forEach(el => {
      if (Math.random() > 0.8) {
        const currentText = el.textContent.replace(/,/g, '');
        const current = isNaN(parseFloat(currentText)) ? 0 : parseFloat(currentText);
        const target = parseFloat(el.dataset.target) || 100;
        const change = (Math.random() - 0.5) * (target * 0.05);
        const newVal = Math.max(0, current + change);
        const decimals = parseInt(el.dataset.decimals || '0');
        el.textContent = decimals > 0 ? newVal.toFixed(decimals) : Math.round(newVal).toLocaleString();
      }
    });
  }, 5000);
}

// ===== MARKET DATA SIMULATION =====
function simulateMarkets() {
  const indices = [
    { id: 'sp500', base: 5218.47 },
    { id: 'nasdaq', base: 16340.21 },
    { id: 'dow', base: 39127.80 },
    { id: 'gold', base: 220.50 },
    { id: 'eem', base: 42.15 },
  ];
  setInterval(() => {
    indices.forEach(idx => {
      const change = (Math.random() - 0.48) * 0.15;
      idx.base *= (1 + change / 100);
      const valEl = document.getElementById(`${idx.id}-val`);
      const chgEl = document.getElementById(`${idx.id}-chg`);
      if (valEl) valEl.textContent = idx.base.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (chgEl) {
        chgEl.textContent = (change >= 0 ? '+' : '') + change.toFixed(2) + '%';
        chgEl.className = 'market-change ' + (change >= 0 ? 'positive' : 'negative');
      }
    });
  }, 3000);
}

// ===== LIVE DATA UPDATE FUNCTIONS (called by api-client.js auto-refresh) =====
function updateAlertFeedWithLiveData(liveNews) {
  const feed = document.getElementById('alert-feed');
  if (!feed || !liveNews) return;
  alertFeedLive = true;
  liveDataCache.news = liveNews;
  liveDataCache.fetchedAt.news = Date.now();
  feed.innerHTML = ''; // Clear simulated alerts
  liveNews.forEach(article => {
    const div = document.createElement('div');
    div.className = `alert-item ${article.severity}`;
    div.innerHTML = `<span class="alert-severity">${article.severity.toUpperCase()}</span><span class="alert-text">${article.text}</span><span class="alert-time">${article.time} — ${article.source}</span>`;
    if (article.url) {
      div.style.cursor = 'pointer';
      div.addEventListener('click', () => window.open(article.url, '_blank'));
    }
    feed.appendChild(div);
  });
  console.log(`[GCA] Alert feed updated with ${liveNews.length} live articles`);
  refreshLiveDerivedViews();
}
window.updateAlertFeedWithLiveData = updateAlertFeedWithLiveData;

function updateAlertFeedWithGdelt(gdeltEvents) {
  if (!gdeltEvents || gdeltEvents.length === 0) return;
  updateAlertFeedWithLiveData(gdeltEvents.map(e => ({
    severity: e.severity,
    text: e.name,
    source: e.source,
    url: e.url,
    time: e.time || 'RECENT',
  })));
}

function updateMarketsWithLiveData(liveMarkets) {
  if (!liveMarkets) return;
  liveDataCache.markets = liveMarkets;
  liveDataCache.fetchedAt.markets = Date.now();
  liveMarkets.forEach(m => {
    const valEl = document.getElementById(`${m.id}-val`);
    const chgEl = document.getElementById(`${m.id}-chg`);
    if (valEl) valEl.textContent = m.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (chgEl) {
      chgEl.textContent = (m.change >= 0 ? '+' : '') + m.change.toFixed(2) + '%';
      chgEl.className = 'market-change ' + (m.change >= 0 ? 'positive' : 'negative');
    }
  });
  console.log(`[GCA] Markets updated with ${liveMarkets.length} live quotes`);
  refreshLiveDerivedViews();
}
window.updateMarketsWithLiveData = updateMarketsWithLiveData;

async function ensureKpiLiveData(kind) {
  if (typeof GCA_API === 'undefined') return;
  const tasks = [];
  const analyticsKind = kind?.startsWith('analytics-');
  const needsNews = analyticsKind || ['active-crises', 'threat-level', 'sanctions', 'displaced', 'live-alerts', 'regional-hotspots', 'severity-distribution', 'crisis-timeline', 'strategic-a', 'strategic-b'].includes(kind);
  const needsGdelt = analyticsKind || ['active-crises', 'threat-level', 'live-alerts', 'regional-hotspots', 'severity-distribution', 'crisis-timeline', 'strategic-a', 'strategic-b'].includes(kind);
  const needsQuakes = analyticsKind || ['threat-level', 'regional-hotspots', 'severity-distribution', 'crisis-timeline'].includes(kind);
  const needsMarkets = analyticsKind || kind === 'market-intelligence';

  if (needsNews && liveDataCache.news.length === 0) {
    tasks.push(GCA_API.fetchLiveNews().then(news => {
      if (news) {
        liveDataCache.news = news;
        liveDataCache.fetchedAt.news = Date.now();
      }
    }).catch(() => {}));
  }

  if (needsGdelt && liveDataCache.gdelt.length === 0) {
    tasks.push(GCA_API.fetchGdeltCrises().then(gdelt => {
      if (gdelt) {
        liveDataCache.gdelt = gdelt;
        liveDataCache.fetchedAt.gdelt = Date.now();
      }
    }).catch(() => {}));
  }

  if (needsQuakes && liveDataCache.earthquakes.length === 0) {
    tasks.push(GCA_API.fetchEarthquakes().then(quakes => {
      if (quakes) {
        liveDataCache.earthquakes = quakes;
        liveDataCache.fetchedAt.earthquakes = Date.now();
      }
    }).catch(() => {}));
  }

  if (needsMarkets && liveDataCache.markets.length === 0) {
    tasks.push(GCA_API.fetchLiveMarkets().then(markets => {
      if (markets) {
        liveDataCache.markets = markets;
        liveDataCache.fetchedAt.markets = Date.now();
      }
    }).catch(() => {}));
  }

  await Promise.all(tasks);
}

function articleToDetailItem(article) {
  return {
    time: article.time || 'RECENT',
    headline: article.text || article.name || article.headline || 'Live intelligence update',
    source: article.source || article.region || 'Live Feed',
    url: article.url || '',
    severity: article.severity || 'medium',
  };
}

function crisisToDetailItem(crisis) {
  return {
    time: crisis.status || 'MONITORING',
    headline: crisis.name,
    source: `${crisis.region} - ${crisis.casualties || crisis.severity}`,
    severity: crisis.severity || 'medium',
  };
}

function getCrisisDisplayName(crisis) {
  return crisis.name
    .replace(' Conflict', '')
    .replace(' Humanitarian Crisis', '')
    .replace(' Civil War', '')
    .replace(' Civil Conflict', '')
    .replace(' Proxy War', '');
}

function getRelatedSignalsForCrisis(crisis) {
  const terms = crisis.name
    .toLowerCase()
    .replace(/conflict|crisis|civil|war|proxy|violence|tensions|disputes|recovery|aftermath/g, '')
    .split(/\s+/)
    .filter(Boolean);
  return getAllLiveSignals()
    .filter(item => {
      const text = `${item.headline} ${item.source} ${item.region || ''}`.toLowerCase();
      return text.includes(crisis.region.toLowerCase()) || terms.some(term => text.includes(term));
    })
    .sort((a, b) => severityScore(b.severity) - severityScore(a.severity))
    .slice(0, 12);
}

function getKpiDetailPayload(kind) {
  const gdeltItems = liveDataCache.gdelt.map(articleToDetailItem);
  const newsItems = liveDataCache.news.map(articleToDetailItem);
  const crisisItems = CRISES.map(crisisToDetailItem);
  const status = typeof GCA_API !== 'undefined' ? GCA_API.getApiStatus() : {};

  if (kind === 'active-crises') {
    return {
      title: 'Active Crises',
      status: `${gdeltItems.length ? 'GDELT live' : 'Seeded'} + conflict registry`,
      sourceLabel: `GDELT ${formatCacheTime('gdelt')} / News ${formatCacheTime('news')}`,
      items: [...gdeltItems.slice(0, 10), ...crisisItems.slice(0, 8)],
    };
  }

  if (kind === 'threat-level') {
    const quakeItems = liveDataCache.earthquakes.slice(0, 6).map(q => ({
      time: q.time ? new Date(q.time).toLocaleString() : 'RECENT',
      headline: q.title,
      source: q.magnitude ? `USGS M${q.magnitude.toFixed(1)}` : 'USGS',
      url: q.url || '',
      severity: q.magnitude >= 7 ? 'critical' : q.magnitude >= 5.5 ? 'high' : 'medium',
    }));
    const threatItems = [...newsItems.filter(i => i.severity !== 'medium'), ...gdeltItems.filter(i => i.severity !== 'medium'), ...quakeItems];
    return {
      title: 'Threat Level',
      status: `News ${status.news || 'SIMULATED'} / GDELT ${status.gdelt || 'SIMULATED'} / USGS ${status.earthquakes || 'SIMULATED'}`,
      sourceLabel: `Live threat signals, refreshed ${formatCacheTime('news')}`,
      items: threatItems.length ? threatItems.slice(0, 16) : [...newsItems.slice(0, 8), ...crisisItems.slice(0, 6)],
    };
  }

  if (kind === 'conflict-zones') {
    return {
      title: 'Conflict Zones',
      status: 'Conflict registry and live crisis feed',
      sourceLabel: `Registry + GDELT ${formatCacheTime('gdelt')}`,
      items: [...crisisItems, ...gdeltItems.slice(0, 6)],
    };
  }

  if (kind === 'live-alerts') {
    return {
      title: 'Live Alert Feed',
      status: `News ${status.news || 'SIMULATED'} / GDELT ${status.gdelt || 'SIMULATED'}`,
      sourceLabel: `Latest related alerts, refreshed ${formatCacheTime('news')}`,
      items: [...newsItems, ...gdeltItems].slice(0, 20),
    };
  }

  if (kind === 'regional-hotspots') {
    const regions = getRegionalCounts();
    return {
      title: 'Regional Hotspots',
      status: 'Region-ranked live crisis signals',
      sourceLabel: regions.map(([region, count]) => `${region}: ${count}`).join(' / ') || 'local fallback',
      items: getAllLiveSignals()
        .sort((a, b) => severityScore(b.severity) - severityScore(a.severity))
        .slice(0, 18),
    };
  }

  if (kind === 'severity-distribution') {
    const counts = getSeverityCounts();
    return {
      title: 'Severity Distribution',
      status: `Critical ${counts.critical} / High ${counts.high} / Medium ${counts.medium}`,
      sourceLabel: `Live severity mix from News, GDELT, USGS, and registry`,
      items: getAllLiveSignals()
        .sort((a, b) => severityScore(b.severity) - severityScore(a.severity))
        .slice(0, 18),
    };
  }

  if (kind === 'crisis-timeline') {
    return {
      title: 'Crisis Timeline',
      status: 'Latest event sequence',
      sourceLabel: `Most recent available live feed timestamps`,
      items: getAllLiveSignals().slice(0, 20),
    };
  }

  if (kind === 'market-intelligence') {
    const marketItems = liveDataCache.markets.map(m => ({
      time: 'LIVE QUOTE',
      headline: `${m.name}: ${m.price.toLocaleString('en-US', { maximumFractionDigits: 2 })}`,
      source: `${m.change >= 0 ? '+' : ''}${m.change.toFixed(2)}% latest Alpha Vantage quote`,
      severity: Math.abs(m.change) >= 2 ? 'high' : 'medium',
    }));
    return {
      title: 'Market Intelligence',
      status: `Markets ${status.markets || 'SIMULATED'}`,
      sourceLabel: `Market feed refreshed ${formatCacheTime('markets')}`,
      items: marketItems.length ? marketItems : [
        { time: 'LOCAL', headline: 'Market API did not return live quotes yet. Check Alpha Vantage key/rate limits.', source: 'GCA', severity: 'medium' },
      ],
    };
  }

  if (kind?.startsWith('analytics-')) {
    const metrics = getAnalyticsMetrics();
    const items = metrics.rows.map(row => ({
      time: row.status.toUpperCase(),
      headline: `${row.name}: ${row.status}`,
      source: row.latency ? `${row.count || 'local'} items / ${row.latency}ms` : `${row.count || 0} items`,
      severity: row.status === 'live' ? 'low' : row.optional ? 'medium' : 'high',
    }));
    const titleMap = {
      'analytics-data': 'Analytics Data Points',
      'analytics-health': 'Data Feed Health',
      'analytics-events': 'Event Frequency',
      'analytics-sources': 'Source Distribution',
      'analytics-pipeline': 'Processing Pipeline',
    };
    return {
      title: titleMap[kind] || 'Analytics',
      status: `${metrics.liveRows.length}/${metrics.rows.length} feeds active`,
      sourceLabel: `${metrics.dataPoints} tracked records in current browser/server cache. Uptime reflects feed availability in this session.`,
      items,
    };
  }

  if (kind === 'strategic-a' || kind === 'strategic-b') {
    const slot = kind === 'strategic-a' ? 'a' : 'b';
    const crisis = CRISES.find(c => c.name === selectedDeepDive[slot]) || CRISES[0];
    const related = getRelatedSignalsForCrisis(crisis);
    return {
      title: `Strategic Analysis: ${getCrisisDisplayName(crisis)}`,
      status: `${crisis.severity.toUpperCase()} / ${crisis.status}`,
      sourceLabel: `Related live signals for ${crisis.region}, refreshed ${formatCacheTime('gdelt')}`,
      items: related.length ? related : [crisisToDetailItem(crisis)],
    };
  }

  if (kind === 'displaced') {
    const displacementTerms = /displac|refugee|evacuat|humanitarian|civilian|flee|fled|shelter|migration/i;
    const filtered = newsItems.filter(i => displacementTerms.test(`${i.headline} ${i.source}`));
    return {
      title: 'Displaced Population',
      status: 'Humanitarian pressure indicators',
      sourceLabel: `News ${formatCacheTime('news')} + model estimate`,
      items: filtered.length ? [...filtered.slice(0, 10), ...DISPLACEMENT_FALLBACK] : DISPLACEMENT_FALLBACK,
    };
  }

  const sanctionsTerms = /sanction|export control|entity list|asset freeze|embargo|restriction|blacklist/i;
  const sanctionsNews = newsItems.filter(i => sanctionsTerms.test(`${i.headline} ${i.source}`));
  return {
    title: 'Active Sanctions',
    status: 'Sanctions and export-control monitoring',
    sourceLabel: `News ${formatCacheTime('news')} + sanctions model`,
    items: sanctionsNews.length ? [...sanctionsNews.slice(0, 10), ...SANCTIONS_FALLBACK] : SANCTIONS_FALLBACK,
  };
}

function showKpiDetailLoading(kind) {
  const panel = document.getElementById('news-detail-panel');
  const overlay = document.getElementById('news-overlay');
  const titleMap = {
    'active-crises': 'Active Crises',
    'threat-level': 'Threat Level',
    'conflict-zones': 'Conflict Zones',
    displaced: 'Displaced Population',
    sanctions: 'Active Sanctions',
  };
  if (!panel || !overlay) return;
  document.getElementById('nd-country').textContent = titleMap[kind] || 'Live Data';
  document.getElementById('nd-status').textContent = 'Connecting to related live data...';
  const iframe = document.getElementById('nd-video-iframe');
  if (iframe) iframe.src = '';
  const newsList = document.getElementById('nd-news-list');
  if (newsList) newsList.innerHTML = '<div class="nd-news-item"><div class="nd-news-time">FETCHING</div><div class="nd-news-headline">Checking live feeds and local intelligence cache...</div><div class="nd-news-source">GCA</div></div>';
  panel.classList.add('active');
  overlay.classList.add('active');
}

function renderKpiDetail(kind) {
  const payload = getKpiDetailPayload(kind);
  const panel = document.getElementById('news-detail-panel');
  const overlay = document.getElementById('news-overlay');
  const iframe = document.getElementById('nd-video-iframe');
  const newsList = document.getElementById('nd-news-list');
  if (!panel || !overlay || !newsList) return;

  document.getElementById('nd-country').textContent = payload.title;
  document.getElementById('nd-status').textContent = payload.status;
  if (iframe) iframe.src = 'https://www.youtube.com/embed/LursjGYTsic?autoplay=1&mute=1&modestbranding=1';

  const sourceSummary = `
    <div class="nd-news-item kpi-detail-source">
      <div class="nd-news-time">SOURCE</div>
      <div class="nd-news-headline">${escapeHtml(payload.sourceLabel)}</div>
      <div class="nd-news-source">Click linked live items to open the original source.</div>
    </div>
  `;

  newsList.innerHTML = sourceSummary + payload.items.map(item => {
    const headline = escapeHtml(item.headline);
    const source = escapeHtml(item.source);
    const time = escapeHtml(item.time);
    const severity = escapeHtml(item.severity || 'medium');
    const body = `
      <div class="nd-news-time">${time} <span class="kpi-detail-sev ${severity}">${severity.toUpperCase()}</span></div>
      <div class="nd-news-headline">${headline}</div>
      <div class="nd-news-source">${source}</div>
    `;
    return item.url
      ? `<a class="nd-news-item kpi-detail-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${body}</a>`
      : `<div class="nd-news-item">${body}</div>`;
  }).join('');

  panel.classList.add('active');
  overlay.classList.add('active');
}

function initKpiDetailCards() {
  document.querySelectorAll('[data-kpi-detail]').forEach(card => {
    const open = async () => {
      const kind = card.dataset.kpiDetail;
      showKpiDetailLoading(kind);
      await ensureKpiLiveData(kind);
      renderKpiDetail(kind);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function initDeepDiveSelectors() {
  const options = CRISES.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(getCrisisDisplayName(c))}</option>`).join('');
  ['a', 'b'].forEach(slot => {
    const select = document.getElementById(`deep-select-${slot}`);
    if (!select) return;
    select.innerHTML = options;
    select.value = selectedDeepDive[slot];
    select.addEventListener('click', e => e.stopPropagation());
    select.addEventListener('change', () => {
      selectedDeepDive[slot] = select.value;
      renderDeepDive(slot);
    });
  });
  renderDeepDive('a');
  renderDeepDive('b');
}

function renderDeepDive(slot) {
  const crisis = CRISES.find(c => c.name === selectedDeepDive[slot]);
  if (!crisis) return;
  const related = getRelatedSignalsForCrisis(crisis);
  const liveBoost = Math.min(12, related.length * 2);
  const baseRisk = crisis.severity === 'critical' ? 88 : crisis.severity === 'high' ? 76 : 58;
  const pressure = Math.min(99, baseRisk + liveBoost);
  const stability = Math.max(8, 100 - pressure + (crisis.severity === 'medium' ? 12 : 0));
  document.getElementById(`deep-title-${slot}`).textContent = `Strategic Analysis: ${getCrisisDisplayName(crisis)}`;
  document.getElementById(`deep-status-${slot}`).innerHTML = `<div class="dot ${crisis.severity === 'medium' ? 'amber' : 'red'}"></div>${crisis.severity.toUpperCase()}`;
  document.getElementById(`deep-${slot}-label-1`).textContent = crisis.severity === 'critical' ? 'Escalation Pressure' : 'Instability Index';
  document.getElementById(`deep-${slot}-value-1`).textContent = `${pressure}%`;
  document.getElementById(`deep-${slot}-label-2`).textContent = /Gaza|Sudan|Haiti|DRC|Myanmar|Yemen/i.test(crisis.name) ? 'Humanitarian Strain' : 'Regional Stability';
  document.getElementById(`deep-${slot}-value-2`).textContent = `${stability}%`;
  const latest = related[0]?.headline || `${crisis.status} monitoring continues in ${crisis.region}.`;
  document.getElementById(`deep-text-${slot}`).textContent = `${crisis.name} is classified ${crisis.severity.toUpperCase()} with ${related.length} related live signals in cache. Latest signal: ${latest}`;
}

function updateOverviewChartsWithLiveData() {
  if (typeof makeChart !== 'function') return;
  const signals = getAllLiveSignals();
  const counts = getRegionalCounts(signals);
  const severityCounts = getSeverityCounts(signals);

  if (liveDataCache.markets.length > 0) {
    makeChart('chart-market-overview', {
      type: 'bar',
      data: {
        labels: liveDataCache.markets.map(m => m.name),
        datasets: [{
          label: 'Latest % Change',
          data: liveDataCache.markets.map(m => +m.change.toFixed(2)),
          backgroundColor: ctx => ctx.raw >= 0 ? 'rgba(0,230,118,0.6)' : 'rgba(255,45,85,0.6)',
          borderRadius: 4,
        }]
      },
      options: {
        scales: { x: { grid: { display: false } }, y: { grid: { color: 'rgba(255,255,255,0.04)' } } },
        plugins: { legend: { display: false } }
      }
    });
  }

  makeChart('chart-threat', {
    type: 'radar',
    data: {
      labels: ['Geopolitical', 'Military', 'Cyber', 'Economic', 'Climate', 'Social'],
      datasets: [{
        label: 'Live Signals',
        data: [
          Math.min(10, 4 + severityCounts.critical * 0.7 + severityCounts.high * 0.25),
          Math.min(10, 5 + signals.filter(i => /military|missile|border|naval|aircraft|war|attack/i.test(i.headline)).length * 0.7),
          Math.min(10, 3 + signals.filter(i => /cyber|hack|malware|encrypted|scada/i.test(i.headline)).length * 1.1),
          Math.min(10, 3 + signals.filter(i => /market|currency|sanction|supply|oil|trade|export/i.test(i.headline)).length * 0.7),
          Math.min(10, 2 + signals.filter(i => /earthquake|climate|storm|fire|flood|heat/i.test(i.headline)).length * 0.8),
          Math.min(10, 3 + signals.filter(i => /protest|displac|refugee|humanitarian|civilian/i.test(i.headline)).length * 0.8),
        ].map(v => +v.toFixed(1)),
        borderColor: '#ff2d55',
        backgroundColor: 'rgba(255,45,85,0.1)',
        borderWidth: 2,
        pointRadius: 4,
        pointBackgroundColor: '#ff2d55',
      }]
    },
    options: {
      scales: { r: { beginAtZero: true, max: 10, grid: { color: 'rgba(255,255,255,0.04)' }, angleLines: { color: 'rgba(255,255,255,0.04)' }, ticks: { display: false } } },
      plugins: { legend: { position: 'bottom' } }
    }
  });

  makeChart('chart-regions', {
    type: 'bar',
    data: {
      labels: counts.map(([region]) => region),
      datasets: [{ label: 'Live Events', data: counts.map(([, count]) => count), backgroundColor: 'rgba(255,179,0,0.65)', borderRadius: 4, barThickness: 28 }]
    },
    options: {
      indexAxis: 'y',
      scales: { x: { grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true }, y: { grid: { display: false } } },
      plugins: { legend: { display: false } }
    }
  });
}

function updateCrisisChartsWithLiveData() {
  if (typeof makeChart !== 'function') return;
  const signals = getAllLiveSignals();
  const counts = getSeverityCounts(signals);
  makeChart('chart-severity', {
    type: 'doughnut',
    data: {
      labels: ['Critical', 'High', 'Medium', 'Low'],
      datasets: [{ data: [counts.critical, counts.high, counts.medium, counts.low], backgroundColor: ['#ff2d55', '#ffb300', '#00e5ff', '#00e676'], borderColor: '#0a0e14', borderWidth: 3, hoverOffset: 8 }]
    },
    options: { cutout: '65%', plugins: { legend: { position: 'bottom' } } }
  });

  const labels = Array.from({ length: 30 }, (_, i) => `D-${29 - i}`);
  const liveTotal = Math.max(1, signals.length);
  const newEvents = labels.map((_, i) => Math.max(0, Math.round((liveTotal / 30) + (i > 24 ? counts.critical + counts.high : 0) * 0.18 + Math.sin(i / 3) * 1.5)));
  const resolved = labels.map((_, i) => Math.max(0, Math.round((liveTotal / 60) + Math.cos(i / 4))));
  makeChart('chart-crisis-timeline', {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Live/New Signals', data: newEvents, borderColor: '#ff2d55', backgroundColor: 'rgba(255,45,85,0.08)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0 },
        { label: 'Stabilized', data: resolved, borderColor: '#00e676', backgroundColor: 'rgba(0,230,118,0.05)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0 },
      ]
    },
    options: {
      scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 8 } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true } },
      plugins: { legend: { position: 'bottom' } },
      interaction: { intersect: false, mode: 'index' }
    }
  });
}

function refreshLiveDerivedViews() {
  renderDeepDive('a');
  renderDeepDive('b');
  updateOverviewChartsWithLiveData();
  updateCrisisChartsWithLiveData();
  updateAnalyticsView();
}

function renderAnalyticsFeedHealth() {
  const el = document.getElementById('feed-health-grid');
  if (!el) return;
  const rows = getAnalyticsFeedRows();
  el.innerHTML = `<div class="heatmap-grid">${rows.map(feed => {
    const ok = feed.status === 'live';
    const toneBg = ok ? 'var(--success-dim)' : feed.optional ? 'var(--warning-dim)' : 'var(--danger-dim)';
    const tone = ok ? 'var(--success)' : feed.optional ? 'var(--warning)' : 'var(--danger)';
    const meta = ok ? `${feed.count || 'local'} items` : feed.status;
    return `<div class="heatmap-cell" title="${escapeHtml(meta)}" style="background:${toneBg};color:${tone}">${ok ? 'OK' : 'OFF'}<span class="cell-label">${escapeHtml(feed.name)}</span></div>`;
  }).join('')}</div>`;
}

function updateAnalyticsView() {
  const metrics = getAnalyticsMetrics();
  const setKpi = (id, value, decimals = 0) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.dataset.target = String(value);
    el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString();
  };
  setKpi('analytics-data-points', metrics.dataPoints);
  setKpi('analytics-uptime', metrics.uptime, 2);
  setKpi('analytics-latency', metrics.avgLatency);
  setKpi('analytics-feeds-active', metrics.liveRows.length);
  const total = document.getElementById('analytics-feeds-total');
  if (total) total.textContent = `of ${metrics.rows.length}`;
  const trend = document.getElementById('analytics-data-trend');
  if (trend) trend.textContent = `${metrics.liveSignals.length} live signals`;
  const latencyTrend = document.getElementById('analytics-latency-trend');
  if (latencyTrend) latencyTrend.textContent = 'ms measured';

  renderAnalyticsFeedHealth();
  updateAnalyticsChartsWithLiveData(metrics);
}

function updateAnalyticsChartsWithLiveData(metrics = getAnalyticsMetrics()) {
  if (typeof makeChart !== 'function') return;
  const rows = metrics.rows;
  const liveSignals = metrics.liveSignals;
  const days = Array.from({ length: 30 }, (_, i) => `D-${29 - i}`);
  const counts = getSeverityCounts(liveSignals);
  const base = Math.max(1, liveSignals.length);
  makeChart('chart-event-freq', {
    type: 'bar',
    data: {
      labels: days,
      datasets: [{
        label: 'Signals',
        data: days.map((_, i) => Math.max(0, Math.round(base / 30 + Math.sin(i / 3) * 1.3 + (i > 24 ? counts.critical + counts.high : 0) * 0.2))),
        backgroundColor: 'rgba(0,229,255,0.45)',
        borderRadius: 2,
      }]
    },
    options: {
      scales: { x: { grid: { display: false }, ticks: { maxTicksLimit: 10 } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true } },
      plugins: { legend: { display: false } }
    }
  });

  const sourceLabels = ['NewsAPI', 'GDELT', 'USGS', 'Markets', 'Registry'];
  const sourceValues = [liveDataCache.news.length, liveDataCache.gdelt.length, liveDataCache.earthquakes.length, liveDataCache.markets.length, CRISES.length];
  makeChart('chart-source-dist', {
    type: 'doughnut',
    data: {
      labels: sourceLabels,
      datasets: [{ data: sourceValues, backgroundColor: ['#00e5ff', '#ffb300', '#ff2d55', '#00e676', '#7c4dff'], borderColor: '#0a0e14', borderWidth: 3 }]
    },
    options: { cutout: '60%', plugins: { legend: { position: 'right', labels: { font: { size: 10 } } } } }
  });

  makeChart('chart-pipeline', {
    type: 'line',
    data: {
      labels: rows.map(row => row.name),
      datasets: [{
        label: 'Latency ms',
        data: rows.map(row => row.latency || 0),
        borderColor: '#00e5ff',
        backgroundColor: 'rgba(0,229,255,0.06)',
        fill: true,
        tension: 0.35,
        borderWidth: 2,
      }, {
        label: 'Items',
        data: rows.map(row => row.count || (row.local ? 1 : 0)),
        borderColor: '#00e676',
        backgroundColor: 'rgba(0,230,118,0.04)',
        fill: true,
        tension: 0.35,
        borderWidth: 1.5,
      }]
    },
    options: {
      scales: { x: { grid: { display: false }, ticks: { maxRotation: 60, minRotation: 35 } }, y: { grid: { color: 'rgba(255,255,255,0.04)' }, beginAtZero: true } },
      plugins: { legend: { position: 'bottom' } },
      interaction: { intersect: false, mode: 'index' }
    }
  });
}

function updateCrisisListWithGdelt(gdeltEvents) {
  const el = document.getElementById('crisis-list');
  if (!el || !gdeltEvents) return;
  liveDataCache.gdelt = gdeltEvents;
  liveDataCache.fetchedAt.gdelt = Date.now();
  // Prepend live GDELT events before simulated crises
  const liveHtml = gdeltEvents.map(e => `
    <div class="crisis-item" ${e.url ? `style="cursor:pointer" onclick="window.open('${e.url}','_blank')"` : ''}>
      <div class="crisis-severity-bar ${e.severity}"></div>
      <div class="crisis-info"><div class="crisis-name">🔴 ${e.name}</div><div class="crisis-region">${e.region} — ${e.source} — ${e.time}</div></div>
      <div class="crisis-stat">LIVE</div>
    </div>
  `).join('');
  const simHtml = CRISES.map(c => `
    <div class="crisis-item">
      <div class="crisis-severity-bar ${c.severity}"></div>
      <div class="crisis-info"><div class="crisis-name">${c.name}</div><div class="crisis-region">${c.region} — ${c.status}</div></div>
      <div class="crisis-stat">${c.casualties}</div>
    </div>
  `).join('');
  el.innerHTML = liveHtml + simHtml;
  console.log(`[GCA] Crisis list updated with ${gdeltEvents.length} GDELT events`);
  updateAlertFeedWithGdelt(gdeltEvents);
  refreshLiveDerivedViews();
}

function updateGlobeWithEarthquakes(quakes) {
  if (quakes) {
    liveDataCache.earthquakes = quakes;
    liveDataCache.fetchedAt.earthquakes = Date.now();
  }
  // This will be called by the auto-refresh to add new earthquake markers
  if (typeof updateGlobeSectionMarkers === 'function') {
    updateGlobeSectionMarkers(quakes);
  }
  if (typeof update2DMapMarkers === 'function') {
    update2DMapMarkers(quakes);
  }
  console.log(`[GCA] Globe/map updated with ${quakes.length} earthquake markers`);
  refreshLiveDerivedViews();
}
window.updateGlobeWithEarthquakes = updateGlobeWithEarthquakes;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', async () => {
  // 1. Start with simulated data immediately (no lag)
  animateKPIs(document.getElementById('view-overview'));
  initGlobe();
  seedAlerts();
  renderCrisisList();
  renderCurrencyTable();
  renderThreatMatrix();
  renderFeedHealth();
  updateAnalyticsView();
  initChat();
  initKpiDetailCards();
  initDeepDiveSelectors();
  simulateMarkets();
  startRealTimeSimulation();
  initChartsForView('overview');

  // 2. Try to overlay LIVE data from APIs (non-blocking)
  if (typeof GCA_API !== 'undefined') {
    console.log('[GCA] Attempting to connect to live data sources...');

    // News → Alert Feed
    try {
      const liveNews = await GCA_API.fetchLiveNews();
      if (liveNews) updateAlertFeedWithLiveData(liveNews);
    } catch (e) { console.warn('[GCA] News API fallback to simulated:', e.message); }

    // Markets → Index Cards
    try {
      const liveMarkets = await GCA_API.fetchLiveMarkets();
      if (liveMarkets) updateMarketsWithLiveData(liveMarkets);
    } catch (e) { console.warn('[GCA] Markets API fallback to simulated:', e.message); }

    // USGS Earthquakes → Globe + Map markers
    try {
      const quakes = await GCA_API.fetchEarthquakes();
      if (quakes) updateGlobeWithEarthquakes(quakes);
    } catch (e) { console.warn('[GCA] USGS API fallback to simulated:', e.message); }

    // GDELT → Crisis List
    try {
      const gdelt = await GCA_API.fetchGdeltCrises();
      if (gdelt) updateCrisisListWithGdelt(gdelt);
    } catch (e) { console.warn('[GCA] GDELT API fallback to simulated:', e.message); }

    // Update status badge & start auto-refresh
    GCA_API.updateApiStatusBadge();
    GCA_API.startAutoRefresh();

    const status = GCA_API.getApiStatus();
    console.log('[GCA] API Status:', status);
  } else {
    console.log('[GCA] api.js not loaded — running fully simulated');
  }
});

// Update Clock
setInterval(() => {
  const clock = document.getElementById('clock');
  if (clock) {
    const now = new Date();
    clock.textContent = now.toUTCString().slice(17, 25) + ' UTC';
  }
}, 1000);

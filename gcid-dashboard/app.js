/* ===== GCID App - Core + Globe ===== */

// State
let activeView = 'overview';
const chartsMap = {};
let globeInited = false;

// Crisis data
const CRISES = [
  { name: 'Eastern Ukraine Conflict', region: 'Europe', severity: 'critical', lat: 48.3, lng: 35.0, casualties: '14,200+', status: 'Escalating' },
  { name: 'Gaza Humanitarian Crisis', region: 'Middle East', severity: 'critical', lat: 31.5, lng: 34.5, casualties: '38,000+', status: 'Active' },
  { name: 'Sudan Civil War', region: 'Africa', severity: 'critical', lat: 12.8, lng: 30.2, casualties: '9,000+', status: 'Escalating' },
  { name: 'Myanmar Civil Conflict', region: 'Asia', severity: 'high', lat: 19.8, lng: 96.2, casualties: '4,500+', status: 'Active' },
  { name: 'Yemen Proxy War', region: 'Middle East', severity: 'high', lat: 15.5, lng: 48.5, casualties: '150,000+', status: 'Ongoing' },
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
  'threat': "**Current Global Threat Assessment**\n\nThe global threat index stands at 7.4/10 (ELEVATED). Key drivers:\n\n• **Geopolitical**: Eastern Europe and Middle East conflicts creating cascade instability\n• **Cyber**: State-sponsored attacks on critical infrastructure up 340% YoY\n• **Economic**: Sovereign debt stress in 14 emerging markets\n• **Climate**: Extreme weather events displacing 2.1M additional people this quarter\n\nRecommendation: Maintain heightened monitoring on NATO eastern flank and Indo-Pacific maritime corridors.",
  'europe': "**European Theater Analysis**\n\nCurrent risk level: HIGH (8.1/10)\n\n• Ukraine conflict entering attritional phase with increased drone warfare\n• Baltic states reporting elevated Russian naval activity\n• EU energy security improved but winter reserves at 78% capacity\n• Moldovan destabilization attempts detected via information operations\n\nKey watch: Upcoming NATO summit decisions on forward deployment.",
  'market': "**Market-Crisis Correlation Analysis**\n\nCurrent correlations detected:\n\n• Defense sector ETFs up 12.3% — correlated with escalation events\n• Energy commodities showing 0.87 correlation with Middle East tension index\n• VIX elevated at 22.4, suggesting institutional hedging activity\n• Emerging market bond spreads widening — capital flight indicators active\n\nConclusion: Markets pricing in sustained geopolitical premium. Recommend monitoring CNY/USD and Brent crude as leading indicators.",
  'default': "**Intelligence Summary**\n\nI've analyzed 2,847 data points across 30+ feeds in the last 24 hours. Key findings:\n\n• 3 new crisis escalation events detected\n• 47 active crises globally (8 critical, 15 high, 24 medium)\n• Military movement anomalies in 4 regions\n• Cyber threat indicators elevated across 12 nation-states\n\nWould you like me to drill down into any specific region, domain, or threat vector?"
};

const CURRENCIES = [
  { pair: 'EUR/USD', rate: 1.0847, change: +0.12 },
  { pair: 'GBP/USD', rate: 1.2634, change: -0.08 },
  { pair: 'USD/JPY', rate: 154.32, change: +0.34 },
  { pair: 'USD/CHF', rate: 0.9012, change: -0.15 },
  { pair: 'AUD/USD', rate: 0.6543, change: +0.22 },
  { pair: 'USD/CAD', rate: 1.3678, change: -0.11 },
];

// ===== NAVIGATION =====
function switchDashboard(view) {
  activeView = view;
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.view === view));
  document.querySelectorAll('.dashboard-view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
  document.getElementById('main-content').scrollTop = 0;
  animateKPIs(document.getElementById(`view-${view}`));
  initChartsForView(view);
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
function addAlert() {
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
  setInterval(addAlert, 8000);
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

    // Pick response
    const lower = text.toLowerCase();
    let resp = AI_RESPONSES['default'];
    if (lower.includes('threat') || lower.includes('level') || lower.includes('risk')) resp = AI_RESPONSES['threat'];
    else if (lower.includes('europe') || lower.includes('ukraine') || lower.includes('nato') || lower.includes('russia')) resp = AI_RESPONSES['europe'];
    else if (lower.includes('market') || lower.includes('stock') || lower.includes('economy') || lower.includes('finance')) resp = AI_RESPONSES['market'];

    // Typewriter
    setTimeout(() => {
      const aiMsg = document.createElement('div');
      aiMsg.className = 'chat-msg ai';
      aiMsg.innerHTML = '<span class="msg-label">GCID ANALYST</span>';
      msgs.appendChild(aiMsg);
      msgs.scrollTop = msgs.scrollHeight;

      let i = 0;
      const respText = resp.replace(/\*\*/g, '').replace(/\n/g, '<br>');
      const contentSpan = document.createElement('span');
      aiMsg.appendChild(contentSpan);

      function type() {
        if (i < respText.length) {
          if (respText[i] === '<') {
            const end = respText.indexOf('>', i);
            contentSpan.innerHTML += respText.substring(i, end + 1);
            i = end + 1;
          } else {
            contentSpan.innerHTML += respText[i];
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

// ===== MARKET DATA SIMULATION =====
function simulateMarkets() {
  const indices = [
    { id: 'sp500', base: 5218.47 },
    { id: 'nasdaq', base: 16340.21 },
    { id: 'dow', base: 39127.80 },
    { id: 'ftse', base: 8247.15 },
    { id: 'nikkei', base: 38902.50 },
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

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  animateKPIs(document.getElementById('view-overview'));
  initGlobe();
  seedAlerts();
  renderCrisisList();
  renderCurrencyTable();
  renderThreatMatrix();
  renderFeedHealth();
  initChat();
  simulateMarkets();
  initChartsForView('overview');
});

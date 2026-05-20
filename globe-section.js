/* ===================================================================
   GCA — Premium 3D Globe Section
   Cinematic military-grade geopolitical intelligence visualization
   Globe.gl + Three.js
   =================================================================== */

// ── Crisis Hotspot Dataset ──────────────────────────────────────────
const CRISIS_HOTSPOTS = [
  // WAR — Red
  { id: 'ua', lat: 48.38, lng: 35.04, country: 'Ukraine', title: 'Eastern Front Escalation', type: 'war', severity: 92, affected: '14.6M', color: '#ff2d55', radius: 1.8, yt: 'LursjGYTsic' },
  { id: 'ps', lat: 31.52, lng: 34.45, country: 'Palestine', title: 'Gaza Humanitarian Siege', type: 'war', severity: 96, affected: '2.3M', color: '#ff2d55', radius: 1.6, yt: 'gCNeDWCI0vo' },
  { id: 'sd', lat: 12.86, lng: 30.22, country: 'Sudan', title: 'Khartoum Civil War', type: 'war', severity: 88, affected: '9.1M', color: '#ff2d55', radius: 1.5, yt: 'JANOG1UYo8Y' },
  { id: 'mm', lat: 19.76, lng: 96.07, country: 'Myanmar', title: 'Junta Resistance War', type: 'war', severity: 78, affected: '4.5M', color: '#ff2d55', radius: 1.3, yt: 'LuKwFajn37U' },
  { id: 'ye', lat: 15.55, lng: 48.52, country: 'Yemen', title: 'Houthi Proxy Conflict', type: 'war', severity: 82, affected: '21.6M', color: '#ff2d55', radius: 1.4, yt: 'gCNeDWCI0vo' },
  { id: 'ir', lat: 35.69, lng: 51.39, country: 'Iran', title: 'Regional Escalation Watch', type: 'war', severity: 83, affected: '89M', color: '#ff2d55', radius: 1.35, yt: 'Ap-UM1O9RBU' },
  { id: 'cd', lat: -1.68, lng: 29.04, country: 'DR Congo', title: 'M23 Eastern Offensive', type: 'war', severity: 75, affected: '6.9M', color: '#ff2d55', radius: 1.2, yt: 'LuKwFajn37U' },
  { id: 'so', lat: 2.05, lng: 45.32, country: 'Somalia', title: 'Al-Shabaab Insurgency', type: 'war', severity: 70, affected: '3.8M', color: '#ff2d55', radius: 1.1, yt: 'JANOG1UYo8Y' },

  // ECONOMIC CRISIS — Orange
  { id: 'ar', lat: -34.6, lng: -58.38, country: 'Argentina', title: 'Hyperinflation Spiral', type: 'economic', severity: 84, affected: '46M', color: '#ff9500', radius: 1.5, yt: 'Ap-UM1O9RBU' },
  { id: 'tr', lat: 39.93, lng: 32.86, country: 'Turkey', title: 'Lira Currency Collapse', type: 'economic', severity: 72, affected: '85M', color: '#ff9500', radius: 1.3, yt: 'JANOG1UYo8Y' },
  { id: 'eg', lat: 30.04, lng: 31.24, country: 'Egypt', title: 'Foreign Reserve Crisis', type: 'economic', severity: 68, affected: '104M', color: '#ff9500', radius: 1.2, yt: 'gCNeDWCI0vo' },
  { id: 'pk', lat: 33.69, lng: 73.04, country: 'Pakistan', title: 'Sovereign Debt Stress', type: 'economic', severity: 74, affected: '230M', color: '#ff9500', radius: 1.4, yt: 'LuKwFajn37U' },
  { id: 'lk', lat: 6.93, lng: 79.84, country: 'Sri Lanka', title: 'Post-Default Recovery', type: 'economic', severity: 62, affected: '22M', color: '#ff9500', radius: 1.0, yt: 'gCNeDWCI0vo' },
  { id: 'ng', lat: 9.06, lng: 7.49, country: 'Nigeria', title: 'Naira Devaluation Crisis', type: 'economic', severity: 66, affected: '220M', color: '#ff9500', radius: 1.1, yt: 'LuKwFajn37U' },

  // CLIMATE DISASTER — Yellow
  { id: 'bd', lat: 23.81, lng: 90.41, country: 'Bangladesh', title: 'Monsoon Mega-Flooding', type: 'climate', severity: 80, affected: '18.3M', color: '#ffd60a', radius: 1.4, yt: 'gCNeDWCI0vo' },
  { id: 'br', lat: -3.12, lng: -60.02, country: 'Brazil', title: 'Amazon Deforestation Fire', type: 'climate', severity: 76, affected: '8.4M', color: '#ffd60a', radius: 1.5, yt: 'Ap-UM1O9RBU' },
  { id: 'au', lat: -33.87, lng: 151.21, country: 'Australia', title: 'Great Barrier Reef Bleaching', type: 'climate', severity: 64, affected: '2.1M', color: '#ffd60a', radius: 1.1, yt: 'JANOG1UYo8Y' },
  { id: 'ke', lat: -1.29, lng: 36.82, country: 'Kenya', title: 'East Africa Drought', type: 'climate', severity: 82, affected: '23M', color: '#ffd60a', radius: 1.5, yt: 'LuKwFajn37U' },
  { id: 'us-ca', lat: 36.78, lng: -119.42, country: 'USA (California)', title: 'Wildfire Season Extreme', type: 'climate', severity: 58, affected: '5.2M', color: '#ffd60a', radius: 1.0, yt: 'LursjGYTsic' },
  { id: 'in', lat: 28.61, lng: 77.21, country: 'India', title: 'Heatwave Emergency', type: 'climate', severity: 86, affected: '340M', color: '#ffd60a', radius: 1.8, yt: 'LuKwFajn37U' },

  // CYBER ATTACK — Cyan
  { id: 'us-dc', lat: 38.91, lng: -77.04, country: 'United States', title: 'Federal Infrastructure Breach', type: 'cyber', severity: 88, affected: '12M', color: '#00e5ff', radius: 1.5, yt: 'LursjGYTsic' },
  { id: 'de', lat: 52.52, lng: 13.41, country: 'Germany', title: 'Energy Grid SCADA Attack', type: 'cyber', severity: 82, affected: '38M', color: '#00e5ff', radius: 1.3, yt: 'LuKwFajn37U' },
  { id: 'tw', lat: 25.03, lng: 121.57, country: 'Taiwan', title: 'Semiconductor IP Theft', type: 'cyber', severity: 78, affected: '6M', color: '#00e5ff', radius: 1.2, yt: 'JANOG1UYo8Y' },
  { id: 'kr', lat: 37.57, lng: 126.98, country: 'South Korea', title: 'Financial System DDoS', type: 'cyber', severity: 72, affected: '28M', color: '#00e5ff', radius: 1.1, yt: 'LuKwFajn37U' },
  { id: 'gb', lat: 51.51, lng: -0.13, country: 'United Kingdom', title: 'NHS Ransomware Wave', type: 'cyber', severity: 76, affected: '56M', color: '#00e5ff', radius: 1.2, yt: 'JANOG1UYo8Y' },
];

// ── Type Labels ─────────────────────────────────────────────────────
const TYPE_LABELS = {
  war: 'ARMED CONFLICT',
  economic: 'ECONOMIC CRISIS',
  climate: 'CLIMATE DISASTER',
  cyber: 'CYBER ATTACK',
  earthquake: 'SEISMIC EVENT'
};

const TYPE_ICONS = {
  war: '⚔',
  economic: '📉',
  climate: '🌡',
  cyber: '🛡',
  earthquake: '🔴'
};

// ── Globe Initialization ────────────────────────────────────────────
let globeSectionInited = false;
let globeInstance = null;
let globeCountryLabels = [];

function initGlobeSection() {
  if (globeSectionInited) return;

  const container = document.getElementById('globe-section-container');
  if (!container) return;

  // Wait for container to have dimensions
  requestAnimationFrame(() => {
    requestAnimationFrame(() => _buildGlobeSection(container));
  });
}

function _buildGlobeSection(container) {
  if (globeSectionInited) return;
  globeSectionInited = true;

  const globeEl = document.getElementById('globe-mount');
  if (!globeEl) return;

  const w = globeEl.clientWidth || 800;
  const h = globeEl.clientHeight || 600;

  // ── Create Globe.gl Instance ────────────────────────────────────
  const globe = Globe()
    .globeImageUrl('//unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
    .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png')
    .backgroundImageUrl('//unpkg.com/three-globe/example/img/night-sky.png')
    .width(w)
    .height(h)
    .backgroundColor('rgba(0,0,0,0)')
    .atmosphereColor('#00bfff')
    .atmosphereAltitude(0.22)
    .showGraticules(true)

    // ── Hotspot Rings (ripple effect) ─────────────────────────────
    .ringsData(CRISIS_HOTSPOTS)
    .ringLat(d => d.lat)
    .ringLng(d => d.lng)
    .ringColor(d => () => d.color)
    .ringMaxRadius(d => d.radius * 3)
    .ringPropagationSpeed(d => d.severity > 80 ? 3 : 2)
    .ringRepeatPeriod(d => d.severity > 80 ? 600 : 1000)
    .ringAltitude(0.002)

    // ── Hotspot Points ────────────────────────────────────────────
    .pointsData(CRISIS_HOTSPOTS)
    .pointLat(d => d.lat)
    .pointLng(d => d.lng)
    .pointColor(d => d.color)
    .pointAltitude(d => d.severity / 600)
    .pointRadius(d => d.radius * 0.25)
    .pointsMerge(false)

    // ── Arc Connections (between related crises) ──────────────────
    .arcsData(_generateArcs())
    .arcColor(a => [a.srcColor, a.dstColor])
    .arcDashLength(0.4)
    .arcDashGap(0.2)
    .arcDashAnimateTime(2000)
    .arcStroke(0.3)
    .arcAltitudeAutoScale(0.4)

    // ── HTML Labels for countries and top crises ─────────────────
    .htmlElementsData(CRISIS_HOTSPOTS.filter(d => d.severity >= 80))
    .htmlLat(d => d.lat)
    .htmlLng(d => d.lng)
    .htmlAltitude(d => d.severity / 500 + 0.02)
    .htmlElement(d => {
      const el = document.createElement('div');
      el.className = d.kind === 'country' ? 'globe-html-label country-label' : 'globe-html-label';
      el.innerHTML = d.kind === 'country'
        ? `<span class="ghl-text">${d.country}</span>`
        : `<span class="ghl-dot" style="background:${d.color};box-shadow:0 0 8px ${d.color}"></span><span class="ghl-text">${d.country}</span>`;
      el.style.pointerEvents = 'none';
      return el;
    })

    (globeEl);

  globeInstance = globe;
  loadGlobeCountryLabels();

  // ── Customize Three.js Scene ────────────────────────────────────
  const scene = globe.scene();
  const renderer = globe.renderer();
  const camera = globe.camera();

  // Renderer quality
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  // Adjust globe material for cinematic look
  setTimeout(() => {
    const globeMesh = scene.children.find(c => c.type === 'Group');
    if (globeMesh) {
      globeMesh.traverse(child => {
        if (child.isMesh && child.material && child.material.type === 'MeshPhongMaterial') {
          child.material.shininess = 25;
          child.material.specular = new THREE.Color(0x1a3a5c);
        }
      });
    }
  }, 500);

  // Extra atmosphere ring
  const atmosRingGeo = new THREE.RingGeometry(1.01, 1.04, 128);
  const atmosRingMat = new THREE.MeshBasicMaterial({
    color: 0x00e5ff,
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide
  });
  const atmosRing = new THREE.Mesh(atmosRingGeo, atmosRingMat);
  atmosRing.rotation.x = Math.PI / 2;
  scene.add(atmosRing);

  // Second atmosphere ring tilted
  const atmosRing2 = atmosRing.clone();
  atmosRing2.rotation.x = Math.PI / 3;
  atmosRing2.rotation.z = Math.PI / 6;
  atmosRing2.material = atmosRingMat.clone();
  atmosRing2.material.opacity = 0.05;
  scene.add(atmosRing2);

  // ── Auto Rotation ───────────────────────────────────────────────
  const controls = globe.controls();
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.5;
  controls.enableDamping = true;
  controls.dampingFactor = 0.1;
  controls.minDistance = 130;
  controls.maxDistance = 500;
  controls.zoomSpeed = 0.8;

  // ── Tooltip System ──────────────────────────────────────────────
  const tooltip = document.getElementById('globe-section-tooltip');
  let hoveredPoint = null;

  globe.onPointHover(point => {
    if (point) {
      hoveredPoint = point;
      controls.autoRotate = false;
      const typeLabel = TYPE_LABELS[point.type] || point.type.toUpperCase();
      const icon = TYPE_ICONS[point.type] || '⚠';

      tooltip.innerHTML = `
        <div class="gst-header">
          <span class="gst-icon">${icon}</span>
          <span class="gst-type" style="color:${point.color}">${typeLabel}</span>
        </div>
        <div class="gst-country">${point.country}</div>
        <div class="gst-title">${point.title}</div>
        <div class="gst-stats">
          <div class="gst-stat">
            <span class="gst-stat-label">SEVERITY</span>
            <div class="gst-severity-bar">
              <div class="gst-severity-fill" style="width:${point.severity}%;background:${point.color}"></div>
            </div>
            <span class="gst-stat-value" style="color:${point.color}">${point.severity}%</span>
          </div>
          <div class="gst-stat">
            <span class="gst-stat-label">AFFECTED</span>
            <span class="gst-stat-value">${point.affected}</span>
          </div>
        </div>
      `;
      tooltip.classList.add('visible');
    } else {
      hoveredPoint = null;
      controls.autoRotate = true;
      tooltip.classList.remove('visible');
    }
  })
  .onPointClick(point => {
    if (point && typeof showNewsDetail === 'function') {
      showNewsDetail(point);
    }
  });

  // Move tooltip with mouse
  globeEl.addEventListener('mousemove', e => {
    if (hoveredPoint) {
      const rect = globeEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      tooltip.style.left = (x + 18) + 'px';
      tooltip.style.top = (y - 10) + 'px';
    }
  });

  // ── Resize Handler ──────────────────────────────────────────────
  const ro = new ResizeObserver(entries => {
    for (const entry of entries) {
      const nw = entry.contentRect.width;
      const nh = entry.contentRect.height;
      if (nw > 0 && nh > 0) {
        globe.width(nw).height(nh);
      }
    }
  });
  ro.observe(globeEl);

  // ── Legend Interactivity ────────────────────────────────────────
  const legendItems = document.querySelectorAll('.gs-legend-item');
  const activeFilters = new Set(['war', 'economic', 'climate', 'cyber']);

  legendItems.forEach(item => {
    item.addEventListener('click', () => {
      const type = item.dataset.type;
      if (activeFilters.has(type)) {
        activeFilters.delete(type);
        item.classList.add('dimmed');
      } else {
        activeFilters.add(type);
        item.classList.remove('dimmed');
      }
      const filtered = CRISIS_HOTSPOTS.filter(d => activeFilters.has(d.type));
      globe
        .pointsData(filtered)
        .ringsData(filtered)
        .htmlElementsData(filtered.filter(d => d.severity >= 80))
        .arcsData(_generateArcs().filter(a => activeFilters.has(a.srcType) && activeFilters.has(a.dstType)));
    });
  });

  // ── Stats Counter Animation ─────────────────────────────────────
  _animateStatCounters();
}

// ── Arc Generator ───────────────────────────────────────────────────
function _generateArcs() {
  const arcs = [];
  const wars = CRISIS_HOTSPOTS.filter(d => d.type === 'war');
  const cybers = CRISIS_HOTSPOTS.filter(d => d.type === 'cyber');

  // Connect wars
  for (let i = 0; i < wars.length - 1; i++) {
    if (wars[i].severity > 75 && wars[i + 1].severity > 75) {
      arcs.push({
        startLat: wars[i].lat, startLng: wars[i].lng,
        endLat: wars[i + 1].lat, endLng: wars[i + 1].lng,
        srcColor: wars[i].color + '90', dstColor: wars[i + 1].color + '90',
        srcType: wars[i].type, dstType: wars[i + 1].type
      });
    }
  }

  // Connect cybers to US hub
  const usHub = cybers.find(d => d.id === 'us-dc');
  if (usHub) {
    cybers.filter(d => d.id !== 'us-dc').forEach(c => {
      arcs.push({
        startLat: usHub.lat, startLng: usHub.lng,
        endLat: c.lat, endLng: c.lng,
        srcColor: '#00e5ff60', dstColor: c.color + '60',
        srcType: usHub.type, dstType: c.type
      });
    });
  }

  return arcs;
}

// ── Stat Counter Animation ──────────────────────────────────────────
function _animateStatCounters() {
  document.querySelectorAll('.gs-stat-number').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimals || '0');
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      const val = target * eased;
      el.textContent = (decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString()) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// ── Live Earthquake Marker Update ───────────────────────────────────
// Called by app.js → updateGlobeWithEarthquakes when USGS data arrives
async function loadGlobeCountryLabels() {
  if (!globeInstance) return;
  try {
    const world = await fetch('https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson').then(r => r.json());
    globeCountryLabels = world.features.map(feature => {
      const centroid = d3.geoCentroid(feature);
      const name = feature.properties?.name || feature.properties?.NAME || 'Unknown';
      return {
        id: `country-${name}`,
        kind: 'country',
        lat: centroid[1],
        lng: centroid[0],
        country: name,
        color: '#00e5ff',
        severity: 0,
      };
    }).filter(d => Number.isFinite(d.lat) && Number.isFinite(d.lng));
    refreshGlobeSectionData();
  } catch (error) {
    console.warn('[GCA Globe] Country label load failed:', error.message);
  }
}

function refreshGlobeSectionData(extraMarkers = []) {
  if (!globeInstance) return;
  const allMarkers = [...CRISIS_HOTSPOTS, ...extraMarkers];
  globeInstance
    .pointsData(allMarkers)
    .ringsData(allMarkers)
    .htmlElementsData([...globeCountryLabels, ...allMarkers.filter(d => d.severity >= 80)]);
}

function updateGlobeSectionMarkers(earthquakeData) {
  if (!globeInstance || !earthquakeData) return;

  // Convert earthquake data to globe-compatible format
  const quakeMarkers = earthquakeData.map((q, i) => ({
    id: `eq-${i}`,
    lat: q.lat,
    lng: q.lng,
    country: q.country || 'Unknown',
    title: q.title || `M${q.magnitude} Earthquake`,
    type: 'earthquake',
    severity: q.severity || (q.magnitude >= 7 ? 100 : q.magnitude >= 5.5 ? 80 : 50),
    affected: q.magnitude ? `M${q.magnitude.toFixed(1)}` : 'N/A',
    color: q.color || '#ff2d55',
    radius: q.magnitude ? Math.max(0.8, q.magnitude / 5) : 1.0,
    yt: null,
  }));

  refreshGlobeSectionData(quakeMarkers);

  console.log(`[GCA Globe] Added ${quakeMarkers.length} earthquake markers (total: ${CRISIS_HOTSPOTS.length + quakeMarkers.length})`);
}
window.updateGlobeSectionMarkers = updateGlobeSectionMarkers;

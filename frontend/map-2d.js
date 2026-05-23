/**
 * GCA — Strategic 2D Map Module
 * Uses D3.js to render a tactical world map with pulsing markers.
 * Supports live earthquake data injection via update2DMapMarkers().
 */

const MAP_DATA_URL = 'https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson';

// ── Store references for live updates ────────────────────────────────
let _mapG = null;
let _mapProjection = null;

async function init2DMap() {
    const container = document.getElementById('map-2d-container');
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create SVG
    const svg = d3.select('#map-2d-container')
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .attr('viewBox', `0 0 ${width} ${height}`)
        .style('background', '#0a0e14');

    const g = svg.append('g');

    // Projection & Path
    const projection = d3.geoMercator()
        .scale(width / 6)
        .translate([width / 2, height / 1.5]);

    const path = d3.geoPath().projection(projection);

    // Store references for live earthquake updates
    _mapG = g;
    _mapProjection = projection;

    // Zoom behavior
    const zoom = d3.zoom()
        .scaleExtent([1, 8])
        .on('zoom', (event) => {
            g.attr('transform', event.transform);
        });

    svg.call(zoom);

    try {
        // Load map data
        const world = await d3.json(MAP_DATA_URL);

        // Draw countries
        g.selectAll('path')
            .data(world.features)
            .enter()
            .append('path')
            .attr('d', path)
            .attr('fill', '#1a2230')
            .attr('stroke', 'rgba(0, 229, 255, 0.2)')
            .attr('stroke-width', 0.5)
            .on('mouseover', function() {
                d3.select(this).attr('fill', '#253245').attr('stroke', 'rgba(0, 229, 255, 0.5)');
            })
            .on('mouseout', function() {
                d3.select(this).attr('fill', '#1a2230').attr('stroke', 'rgba(0, 229, 255, 0.2)');
            });

        // Add country labels from the same GeoJSON. Labels scale with zoom because
        // they live in the map group alongside the country paths.
        g.selectAll('.country-name-label')
            .data(world.features)
            .enter()
            .append('text')
            .attr('class', 'country-name-label')
            .attr('transform', d => {
                const centroid = path.centroid(d);
                return Number.isFinite(centroid[0]) && Number.isFinite(centroid[1])
                    ? `translate(${centroid[0]}, ${centroid[1]})`
                    : 'translate(-9999,-9999)';
            })
            .attr('text-anchor', 'middle')
            .attr('fill', 'rgba(240,244,248,0.7)')
            .attr('font-size', '7px')
            .attr('font-family', 'var(--font-mono)')
            .attr('paint-order', 'stroke')
            .attr('stroke', 'rgba(4,6,8,0.95)')
            .attr('stroke-width', 2.5)
            .style('pointer-events', 'none')
            .text(d => d.properties?.name || d.properties?.NAME || '');

        // Add Pulsing Crisis Markers (from globe-section.js CRISIS_HOTSPOTS)
        renderPulsingMarkers(g, projection);

    } catch (error) {
        console.error('Error loading map data:', error);
        container.innerHTML = `<div style="color:var(--danger); padding:20px; font-family:var(--font-mono)">ERROR LOADING TACTICAL OVERLAY: ${error.message}</div>`;
    }
}

function renderPulsingMarkers(g, projection) {
    // CRISIS_HOTSPOTS is available globally from globe-section.js
    if (typeof CRISIS_HOTSPOTS === 'undefined') return;

    const markers = g.selectAll('.crisis-marker')
        .data(CRISIS_HOTSPOTS)
        .enter()
        .append('g')
        .attr('class', 'crisis-marker')
        .attr('transform', d => {
            const [x, y] = projection([d.lng, d.lat]);
            return `translate(${x}, ${y})`;
        });

    // Pulse Ring
    markers.append('circle')
        .attr('r', 0)
        .attr('fill', 'none')
        .attr('stroke', d => d.color)
        .attr('stroke-width', 2)
        .style('opacity', 0.8)
        .append('animate')
        .attr('attributeName', 'r')
        .attr('from', 2)
        .attr('to', 15)
        .attr('dur', '2s')
        .attr('repeatCount', 'indefinite');

    markers.append('circle')
        .attr('r', 0)
        .attr('fill', 'none')
        .attr('stroke', d => d.color)
        .attr('stroke-width', 1)
        .style('opacity', 0.8)
        .append('animate')
        .attr('attributeName', 'opacity')
        .attr('from', 0.8)
        .attr('to', 0)
        .attr('dur', '2s')
        .attr('repeatCount', 'indefinite');

    // Center Dot
    markers.append('circle')
        .attr('r', 3)
        .attr('fill', d => d.color)
        .style('cursor', 'pointer')
        .on('click', (event, d) => {
            if (typeof showNewsDetail === 'function') {
                showNewsDetail(d);
            }
        })
        .append('title')
        .text(d => `${d.country}: ${d.title}`);

    // Labels for high severity
    markers.filter(d => d.severity >= 90)
        .append('text')
        .attr('dy', -10)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', '10px')
        .attr('font-family', 'var(--font-mono)')
        .style('pointer-events', 'none')
        .text(d => d.country.toUpperCase());
}

// ── Live Earthquake Marker Update ────────────────────────────────────
// Called by app.js → updateGlobeWithEarthquakes → update2DMapMarkers
function update2DMapMarkers(earthquakeData) {
    if (!_mapG || !_mapProjection || !earthquakeData) return;

    // Remove old earthquake markers
    _mapG.selectAll('.earthquake-marker').remove();

    const eqMarkers = _mapG.selectAll('.earthquake-marker')
        .data(earthquakeData)
        .enter()
        .append('g')
        .attr('class', 'earthquake-marker')
        .attr('transform', d => {
            const [x, y] = _mapProjection([d.lng, d.lat]);
            return `translate(${x}, ${y})`;
        });

    // Pulse Ring
    eqMarkers.append('circle')
        .attr('r', 0)
        .attr('fill', 'none')
        .attr('stroke', d => d.color || '#ff2d55')
        .attr('stroke-width', 2)
        .style('opacity', 0.8)
        .append('animate')
        .attr('attributeName', 'r')
        .attr('from', 3)
        .attr('to', 20)
        .attr('dur', '1.5s')
        .attr('repeatCount', 'indefinite');

    // Fade animation
    eqMarkers.append('circle')
        .attr('r', 0)
        .attr('fill', 'none')
        .attr('stroke', d => d.color || '#ff2d55')
        .attr('stroke-width', 1)
        .style('opacity', 0.8)
        .append('animate')
        .attr('attributeName', 'opacity')
        .attr('from', 0.8)
        .attr('to', 0)
        .attr('dur', '1.5s')
        .attr('repeatCount', 'indefinite');

    // Center Dot (scaled by magnitude)
    eqMarkers.append('circle')
        .attr('r', d => d.magnitude ? Math.max(3, d.magnitude / 2) : 4)
        .attr('fill', d => d.color || '#ff2d55')
        .style('cursor', 'pointer')
        .on('click', (event, d) => {
            if (typeof showNewsDetail === 'function') {
                showNewsDetail(d);
            }
        })
        .append('title')
        .text(d => `${d.country}: ${d.title}`);

    // Labels for large earthquakes (M6+)
    eqMarkers.filter(d => d.magnitude && d.magnitude >= 6)
        .append('text')
        .attr('dy', -12)
        .attr('text-anchor', 'middle')
        .attr('fill', '#ff2d55')
        .attr('font-size', '10px')
        .attr('font-family', 'var(--font-mono)')
        .attr('font-weight', 'bold')
        .style('pointer-events', 'none')
        .text(d => `M${d.magnitude.toFixed(1)}`);

    console.log(`[GCA 2D Map] Added ${earthquakeData.length} earthquake markers`);
}
window.update2DMapMarkers = update2DMapMarkers;

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(init2DMap, 500);
});

/**
 * GCA — Strategic 2D Map Module
 * Uses D3.js to render a tactical world map with pulsing markers.
 */

const MAP_DATA_URL = 'https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson';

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

        // Add Pulsing Markers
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

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure container has dimensions
    setTimeout(init2DMap, 500);
});

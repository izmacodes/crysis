/* ===== GCID Charts Module ===== */

const chartDefaults = {
  color: '#7a8a9e',
  borderColor: 'rgba(0,229,255,0.15)',
  gridColor: 'rgba(255,255,255,0.04)',
  font: { family: "'Inter', sans-serif", size: 11 }
};

Chart.defaults.color = chartDefaults.color;
Chart.defaults.font.family = chartDefaults.font.family;
Chart.defaults.font.size = chartDefaults.font.size;
Chart.defaults.plugins.legend.labels.boxWidth = 12;
Chart.defaults.plugins.legend.labels.padding = 16;

const chartInstances = {};

function makeChart(id, config) {
  if (chartInstances[id]) { chartInstances[id].destroy(); }
  const canvas = document.getElementById(id);
  if (!canvas) return null;
  chartInstances[id] = new Chart(canvas, config);
  return chartInstances[id];
}

function genLabels(n, prefix) {
  const labels = [];
  for (let i = n; i >= 1; i--) labels.push(prefix ? `${prefix}${i}` : `${i}`);
  return labels;
}

function genData(n, min, max, trend) {
  const data = [];
  let v = min + Math.random() * (max - min) * 0.5;
  for (let i = 0; i < n; i++) {
    v += (Math.random() - 0.45) * (max - min) * 0.08;
    if (trend === 'up') v += (max - min) * 0.005;
    if (trend === 'down') v -= (max - min) * 0.003;
    v = Math.max(min, Math.min(max, v));
    data.push(+v.toFixed(1));
  }
  return data;
}

function gradientFill(ctx, color1, color2) {
  const g = ctx.createLinearGradient(0, 0, 0, 280);
  g.addColorStop(0, color1);
  g.addColorStop(1, color2);
  return g;
}

// ===== OVERVIEW CHARTS =====
function initOverviewCharts() {
  // Market Intelligence - Line
  const hours = [];
  for (let i = 0; i < 24; i++) hours.push(`${String(i).padStart(2,'0')}:00`);
  makeChart('chart-market-overview', {
    type: 'line',
    data: {
      labels: hours,
      datasets: [{
        label: 'Market Index',
        data: genData(24, 5180, 5260, 'up'),
        borderColor: '#00e5ff', borderWidth: 2, tension: 0.3, pointRadius: 0,
        fill: { target: 'origin', above: 'rgba(0,229,255,0.06)' }
      }]
    },
    options: {
      scales: {
        x: { display: false },
        y: { grid: { color: chartDefaults.gridColor }, border: { color: 'transparent' } }
      },
      plugins: { legend: { display: false } }
    }
  });

  // Threat Assessment - Radar
  makeChart('chart-threat', {
    type: 'radar',
    data: {
      labels: ['Geopolitical', 'Military', 'Cyber', 'Economic', 'Climate', 'Social'],
      datasets: [{
        label: 'Current',
        data: [8.2, 7.6, 7.9, 6.4, 5.8, 6.1],
        borderColor: '#ff2d55',
        backgroundColor: 'rgba(255,45,85,0.1)',
        borderWidth: 2, pointRadius: 4,
        pointBackgroundColor: '#ff2d55'
      }, {
        label: '30d Avg',
        data: [7.5, 7.2, 6.8, 6.1, 5.5, 5.9],
        borderColor: '#00e5ff',
        backgroundColor: 'rgba(0,229,255,0.05)',
        borderWidth: 2, pointRadius: 3,
        pointBackgroundColor: '#00e5ff'
      }]
    },
    options: {
      scales: {
        r: {
          beginAtZero: true, max: 10,
          grid: { color: chartDefaults.gridColor },
          angleLines: { color: chartDefaults.gridColor },
          pointLabels: { font: { size: 10 } },
          ticks: { display: false }
        }
      },
      plugins: { legend: { position: 'bottom' } }
    }
  });

  // Regional Hotspots - Bar
  makeChart('chart-regions', {
    type: 'bar',
    data: {
      labels: ['Middle East', 'E. Europe', 'Sub-Saharan', 'S. Asia', 'E. Asia', 'Americas'],
      datasets: [{
        label: 'Crisis Events',
        data: [42, 38, 35, 22, 18, 14],
        backgroundColor: [
          'rgba(255,45,85,0.7)', 'rgba(255,45,85,0.6)',
          'rgba(255,179,0,0.7)', 'rgba(255,179,0,0.6)',
          'rgba(0,229,255,0.6)', 'rgba(0,229,255,0.5)'
        ],
        borderColor: 'transparent', borderRadius: 4,
        barThickness: 28
      }]
    },
    options: {
      indexAxis: 'y',
      scales: {
        x: { grid: { color: chartDefaults.gridColor }, border: { color: 'transparent' } },
        y: { grid: { display: false }, border: { color: 'transparent' } }
      },
      plugins: { legend: { display: false } }
    }
  });

  // Ukraine Deep Dive - Line
  makeChart('chart-ua-deep', {
    type: 'line',
    data: {
      labels: genLabels(12, 'H-'),
      datasets: [{
        label: 'Tension',
        data: genData(12, 85, 95, 'up'),
        borderColor: '#ff2d55', borderWidth: 2, tension: 0.4, pointRadius: 0, fill: true,
        backgroundColor: 'rgba(255,45,85,0.1)'
      }]
    },
    options: {
      scales: { x: { display: false }, y: { display: false } },
      plugins: { legend: { display: false } },
      maintainAspectRatio: false
    }
  });

  // Palestine Deep Dive - Line
  makeChart('chart-ps-deep', {
    type: 'line',
    data: {
      labels: genLabels(12, 'H-'),
      datasets: [{
        label: 'Instability',
        data: genData(12, 90, 98, 'up'),
        borderColor: '#ff2d55', borderWidth: 2, tension: 0.4, pointRadius: 0, fill: true,
        backgroundColor: 'rgba(255,45,85,0.1)'
      }]
    },
    options: {
      scales: { x: { display: false }, y: { display: false } },
      plugins: { legend: { display: false } },
      maintainAspectRatio: false
    }
  }
);
}

// ===== CRISIS CHARTS =====
function initCrisisCharts() {
  // Severity Doughnut
  makeChart('chart-severity', {
    type: 'doughnut',
    data: {
      labels: ['Critical', 'High', 'Medium', 'Low'],
      datasets: [{
        data: [8, 15, 24, 12],
        backgroundColor: ['#ff2d55', '#ffb300', '#00e5ff', '#00e676'],
        borderColor: '#0a0e14', borderWidth: 3,
        hoverOffset: 8
      }]
    },
    options: {
      cutout: '65%',
      plugins: { legend: { position: 'bottom' } }
    }
  });

  // Crisis Timeline - Line
  const days = [];
  for (let i = 30; i >= 1; i--) days.push(`Day -${i}`);
  makeChart('chart-crisis-timeline', {
    type: 'line',
    data: {
      labels: days,
      datasets: [{
        label: 'New Events',
        data: genData(30, 2, 12, 'up'),
        borderColor: '#ff2d55', backgroundColor: 'rgba(255,45,85,0.08)',
        fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0
      }, {
        label: 'Resolved',
        data: genData(30, 1, 8),
        borderColor: '#00e676', backgroundColor: 'rgba(0,230,118,0.05)',
        fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0
      }]
    },
    options: {
      scales: {
        x: { grid: { display: false }, border: { color: 'transparent' }, ticks: { maxTicksLimit: 8 } },
        y: { grid: { color: chartDefaults.gridColor }, border: { color: 'transparent' }, beginAtZero: true }
      },
      plugins: { legend: { position: 'bottom' } },
      interaction: { intersect: false, mode: 'index' }
    }
  });
}

// ===== MARKET CHARTS =====
function initMarketCharts() {
  const hours = [];
  for (let i = 0; i < 48; i++) hours.push(`${String(Math.floor(i/2) % 24).padStart(2,'0')}:${i%2===0?'00':'30'}`);

  makeChart('chart-market-main', {
    type: 'line',
    data: {
      labels: hours,
      datasets: [{
        label: 'S&P 500',
        data: genData(48, 5180, 5260, 'up'),
        borderColor: '#00e5ff', borderWidth: 2,
        tension: 0.3, pointRadius: 0,
        fill: { target: 'origin', above: 'rgba(0,229,255,0.06)' }
      }, {
        label: 'NASDAQ (scaled)',
        data: genData(48, 5150, 5280),
        borderColor: '#00e676', borderWidth: 1.5,
        tension: 0.3, pointRadius: 0, borderDash: [4, 3]
      }]
    },
    options: {
      scales: {
        x: { grid: { display: false }, border: { color: 'transparent' }, ticks: { maxTicksLimit: 12 } },
        y: { grid: { color: chartDefaults.gridColor }, border: { color: 'transparent' } }
      },
      plugins: { legend: { position: 'top' } },
      interaction: { intersect: false, mode: 'index' }
    }
  });

  // Sectors - Horizontal Bar
  makeChart('chart-sectors', {
    type: 'bar',
    data: {
      labels: ['Defense', 'Energy', 'Tech', 'Healthcare', 'Finance', 'Materials', 'Utilities', 'Consumer'],
      datasets: [{
        label: '% Change',
        data: [3.2, 2.1, 1.4, 0.8, 0.3, -0.4, -0.9, -1.5],
        backgroundColor: d => d.raw >= 0 ? 'rgba(0,230,118,0.6)' : 'rgba(255,45,85,0.6)',
        borderRadius: 3, barThickness: 18
      }]
    },
    options: {
      indexAxis: 'y',
      scales: {
        x: { grid: { color: chartDefaults.gridColor }, border: { color: 'transparent' } },
        y: { grid: { display: false }, border: { color: 'transparent' } }
      },
      plugins: { legend: { display: false } }
    }
  });

  // Commodities
  makeChart('chart-commodities', {
    type: 'bar',
    data: {
      labels: ['Crude Oil', 'Gold', 'Natural Gas', 'Silver', 'Copper', 'Wheat'],
      datasets: [{
        label: 'Price Change %',
        data: [2.4, 1.1, -1.8, 0.7, -0.5, 3.1],
        backgroundColor: d => d.raw >= 0 ? 'rgba(0,229,255,0.5)' : 'rgba(255,45,85,0.5)',
        borderRadius: 4, barThickness: 24
      }]
    },
    options: {
      scales: {
        x: { grid: { display: false }, border: { color: 'transparent' } },
        y: { grid: { color: chartDefaults.gridColor }, border: { color: 'transparent' } }
      },
      plugins: { legend: { display: false } }
    }
  });
}

// ===== AI CHARTS =====
function initAICharts() {
  makeChart('chart-risk', {
    type: 'polarArea',
    data: {
      labels: ['Conflict', 'Cyber', 'Economic', 'Climate', 'Health', 'Nuclear'],
      datasets: [{
        data: [8.2, 7.9, 6.4, 5.8, 4.2, 3.5],
        backgroundColor: [
          'rgba(255,45,85,0.5)', 'rgba(255,100,50,0.5)',
          'rgba(255,179,0,0.5)', 'rgba(0,229,255,0.4)',
          'rgba(0,230,118,0.4)', 'rgba(120,100,255,0.4)'
        ],
        borderColor: '#0a0e14', borderWidth: 2
      }]
    },
    options: {
      scales: { r: { grid: { color: chartDefaults.gridColor }, ticks: { display: false } } },
      plugins: { legend: { position: 'right', labels: { font: { size: 10 } } } }
    }
  });
}

// ===== ANALYTICS CHARTS =====
function initAnalyticsCharts() {
  const days = [];
  for (let i = 30; i >= 1; i--) days.push(`D-${i}`);

  makeChart('chart-event-freq', {
    type: 'bar',
    data: {
      labels: days,
      datasets: [{
        label: 'Events',
        data: genData(30, 20, 80),
        backgroundColor: 'rgba(0,229,255,0.4)',
        borderRadius: 2, barThickness: 8
      }]
    },
    options: {
      scales: {
        x: { grid: { display: false }, border: { color: 'transparent' }, ticks: { maxTicksLimit: 10 } },
        y: { grid: { color: chartDefaults.gridColor }, border: { color: 'transparent' }, beginAtZero: true }
      },
      plugins: { legend: { display: false } }
    }
  });

  makeChart('chart-source-dist', {
    type: 'doughnut',
    data: {
      labels: ['OSINT', 'SIGINT', 'GEOINT', 'HUMINT', 'FININT', 'CYBINT'],
      datasets: [{
        data: [35, 22, 18, 12, 8, 5],
        backgroundColor: ['#00e5ff', '#00b8d4', '#ffb300', '#ff2d55', '#00e676', '#7c4dff'],
        borderColor: '#0a0e14', borderWidth: 3
      }]
    },
    options: {
      cutout: '60%',
      plugins: { legend: { position: 'right', labels: { font: { size: 10 } } } }
    }
  });

  makeChart('chart-pipeline', {
    type: 'line',
    data: {
      labels: Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`),
      datasets: [{
        label: 'Ingestion Rate',
        data: genData(24, 400, 1200),
        borderColor: '#00e5ff', borderWidth: 2, tension: 0.4, pointRadius: 0,
        fill: { target: 'origin', above: 'rgba(0,229,255,0.06)' }
      }, {
        label: 'Processing Rate',
        data: genData(24, 380, 1150),
        borderColor: '#00e676', borderWidth: 1.5, tension: 0.4, pointRadius: 0, borderDash: [3, 3]
      }]
    },
    options: {
      scales: {
        x: { grid: { display: false }, border: { color: 'transparent' }, ticks: { maxTicksLimit: 8 } },
        y: { grid: { color: chartDefaults.gridColor }, border: { color: 'transparent' } }
      },
      plugins: { legend: { position: 'bottom' } },
      interaction: { intersect: false, mode: 'index' }
    }
  });
}

// ===== VIEW ROUTER =====
function initChartsForView(view) {
  // Small delay to let DOM render
  setTimeout(() => {
    switch (view) {
      case 'overview': initOverviewCharts(); break;
      case 'crisis': initCrisisCharts(); break;
      case 'markets': initMarketCharts(); break;
      case 'ai': initAICharts(); break;
      case 'analytics': initAnalyticsCharts(); break;
      case 'livenews': break; // no charts needed
    }
  }, 50);
}

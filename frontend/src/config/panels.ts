import type { PanelConfig, MapLayers } from '@/types';

// ============================================
// GLOBAL CRISIS INTELLIGENCE DASHBOARD (GCID)
// ============================================
export const FULL_PANELS: Record<string, PanelConfig> = {
  map: { name: 'Global Map', enabled: true, priority: 1 },
  'live-news': { name: 'Live News', enabled: true, priority: 1 },
  cii: { name: 'Country Instability', enabled: true, priority: 1 },
  'strategic-risk': { name: 'Strategic Risk Overview', enabled: true, priority: 1 },
  intel: { name: 'Intel Feed', enabled: true, priority: 1 },
  'gdelt-intel': { name: 'Live Intelligence', enabled: true, priority: 1 },
  'ucdp-events': { name: 'UCDP Conflict Events', enabled: true, priority: 2 },
  displacement: { name: 'UNHCR Displacement', enabled: true, priority: 2 },
  'security-advisories': { name: 'Security Advisories', enabled: true, priority: 2 },
  'latest-brief': { name: 'Latest Brief', enabled: true, priority: 1 },
  'crisis-assistant': { name: 'Crisis Assistant', enabled: true, priority: 1 },
};

export const FULL_MAP_LAYERS: MapLayers = {
  conflicts: true,
  hotspots: true,
  nuclear: true,
  sanctions: true,
  weather: true,
  natural: true,
  outages: true,
  military: true,
  ucdpEvents: true,
  displacement: true,
  iranAttacks: true,
  gpsJamming: false,
  satellites: false,
  bases: false,
  cables: false,
  pipelines: false,
  ais: false,
  irradiators: false,
  radiationWatch: false,
  economic: false,
  waterways: false,
  cyberThreats: false,
  datacenters: false,
  protests: false,
  flights: false,
  spaceports: false,
  minerals: false,
  fires: false,
  climate: false,
  startupHubs: false,
  cloudRegions: false,
  accelerators: false,
  techHQs: false,
  techEvents: false,
  stockExchanges: false,
  financialCenters: false,
  centralBanks: false,
  commodityHubs: false,
  gulfInvestments: false,
  positiveEvents: false,
  kindness: false,
  happiness: false,
  speciesRecovery: false,
  renewableInstallations: false,
  tradeRoutes: false,
  ciiChoropleth: false,
  resilienceScore: false,
  dayNight: false,
  miningSites: false,
  processingPlants: false,
  commodityPorts: false,
  webcams: false,
  diseaseOutbreaks: false,
};

export const PANEL_CATEGORY_MAP: Record<string, { labelKey: string; panelKeys: string[] }> = {
  core: {
    labelKey: 'header.panelCatCore',
    panelKeys: ['map', 'live-news', 'latest-brief'],
  },
  intelligence: {
    labelKey: 'header.panelCatIntelligence',
    panelKeys: ['cii', 'strategic-risk', 'intel', 'gdelt-intel'],
  },
  dataTracking: {
    labelKey: 'header.panelCatDataTracking',
    panelKeys: ['ucdp-events', 'displacement', 'security-advisories'],
  },
};

export const STORAGE_KEYS = {
  panels: 'gcid-panels',
  monitors: 'gcid-monitors',
  mapLayers: 'gcid-layers',
  disabledFeeds: 'gcid-disabled-feeds',
} as const;

export const MONITOR_COLORS = [
  '#44ff88', '#ff8844', '#4488ff', '#ff44ff', '#ffff44',
  '#ff4444', '#44ffff', '#88ff44', '#ff88ff', '#88ffff',
];

export const FREE_MAX_PANELS = 6;
export const FREE_MAX_SOURCES = 8;

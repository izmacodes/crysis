export { SITE_VARIANT } from './variant';

export {
  IDLE_PAUSE_MS,
  REFRESH_INTERVALS,
  MONITOR_COLORS,
  STORAGE_KEYS,
} from './variants/base';

export {
  FEEDS,
  INTEL_SOURCES,
  SOURCE_TIERS,
  getSourceTier,
  SOURCE_TYPES,
  getSourceType,
  ALERT_KEYWORDS,
  ALERT_EXCLUSIONS,
  LAYER_TO_SOURCE,
} from './feeds';

import {
  FULL_PANELS,
  FULL_MAP_LAYERS,
  PANEL_CATEGORY_MAP,
} from './panels';

export {
  FULL_PANELS as ALL_PANELS,
  FULL_MAP_LAYERS as DEFAULT_MAP_LAYERS,
  FULL_MAP_LAYERS as MOBILE_DEFAULT_MAP_LAYERS,
  PANEL_CATEGORY_MAP,
};

export {
  INTEL_HOTSPOTS,
  CONFLICT_ZONES,
  MILITARY_BASES,
  NUCLEAR_FACILITIES,
  STRATEGIC_WATERWAYS,
  ECONOMIC_CENTERS,
  SANCTIONED_COUNTRIES,
  SANCTIONED_COUNTRIES_ALPHA2,
  SPACEPORTS,
  CRITICAL_MINERALS,
  MAP_URLS,
  UNDERSEA_CABLES,
} from './geo';

export {
  AI_DATA_CENTERS,
} from './ai-datacenters';

export {
  STARTUP_HUBS,
  ACCELERATORS,
  TECH_HQS,
  CLOUD_REGIONS,
} from './tech-geo';

export {
  STOCK_EXCHANGES,
  FINANCIAL_CENTERS,
  CENTRAL_BANKS,
  COMMODITY_HUBS,
} from './finance-geo';

export {
  GAMMA_IRRADIATORS,
} from './irradiators';

export {
  PIPELINES,
  PIPELINE_COLORS,
} from './pipelines';

export {
  PORTS,
} from './ports';

export {
  GULF_INVESTMENTS,
} from './gulf-fdi';

export {
  MINING_SITES,
  PROCESSING_PLANTS,
  COMMODITY_PORTS,
} from './commodity-geo';

export {
  ENTITY_REGISTRY,
  getEntityById,
} from './entities';

// Default panel sets
export const DEFAULT_PANELS = ['map', 'live-news', 'insights', 'cii', 'strategic-risk', 'intel', 'gdelt-intel', 'latest-brief'];
export const VARIANT_DEFAULTS = { full: DEFAULT_PANELS };

/**
 * Returns the effective panel configuration for a given ID.
 */
export function getEffectivePanelConfig(id: string): import('@/types').PanelConfig {
  return (FULL_PANELS as any)[id] || { name: id, enabled: false };
}

import type { InternetOutage, SocialUnrestEvent, MilitaryFlight, MilitaryFlightCluster, MilitaryVessel, MilitaryVesselCluster, USNIFleetReport, PanelConfig, MapLayers, NewsItem, MarketData, ClusteredEvent, CyberThreat, Monitor } from '@/types';
import type { IranEvent } from '@/generated/client/worldmonitor/conflict/v1/service_client';
import type { SanctionsPressureResult } from '@/services/sanctions-pressure';
import type { RadiationWatchResult } from '@/services/radiation';
import type { SecurityAdvisory } from '@/services/security-advisories';
import type { Earthquake } from '@/services/earthquakes';

export interface IntelligenceCache {
  thermalEscalation?: import('@/services/thermal-escalation').ThermalEscalationWatch;
  outages?: InternetOutage[];
  protests?: { events: SocialUnrestEvent[]; sources: { acled: number; gdelt: number } };
  military?: { flights: MilitaryFlight[]; flightClusters: MilitaryFlightCluster[]; vessels: MilitaryVessel[]; vesselClusters: MilitaryVesselCluster[] };
  earthquakes?: Earthquake[];
  usniFleet?: USNIFleetReport;
  iranEvents?: IranEvent[];
  orefAlerts?: { alertCount: number; historyCount24h: number };
  advisories?: SecurityAdvisory[];
  sanctions?: SanctionsPressureResult;
  radiation?: RadiationWatchResult;
  imageryScenes?: Array<{ id: string; satellite: string; datetime: string; resolutionM: number; mode: string; geometryGeojson: string; previewUrl: string; assetUrl: string }>;
  flightDelays?: any[];
  aircraftPositions?: any[];
}

export interface AppContext {
  map: import('@/components').MapContainer | null;
  readonly isMobile: boolean;
  readonly isDesktopApp: boolean;
  readonly container: HTMLElement;

  panels: Record<string, import('@/components').Panel>;
  newsPanels: Record<string, import('@/components').NewsPanel>;
  panelSettings: Record<string, PanelConfig>;

  mapLayers: MapLayers;

  allNews: NewsItem[];
  newsByCategory: Record<string, NewsItem[]>;
  latestMarkets: MarketData[];
  latestPredictions: any[]; // PredictionMarket was in prediction service
  latestClusters: ClusteredEvent[];
  intelligenceCache: IntelligenceCache;
  cyberThreatsCache: CyberThreat[] | null;

  disabledSources: Set<string>;
  currentTimeRange: import('@/components').TimeRange;

  inFlight: Set<string>;
  seenGeoAlerts: Set<string>;
  monitors: Monitor[];
  correlationEngine: any;
  exportPanel: any;
  statusPanel: any;
  pizzintIndicator: any;
  tvMode: {
    active: boolean;
    updatePanelKeys: (keys: string[]) => void;
    toggle: (force?: boolean) => void;
    destroy: () => void;
  } | null;

  signalModal: import('@/components').SignalModal | null;
  searchModal: import('@/components').SearchModal | null;
  findingsBadge: import('@/components').IntelligenceGapBadge | null;
  breakingBanner: import('@/components/BreakingNewsBanner').BreakingNewsBanner | null;
  playbackControl: import('@/components').PlaybackControl | null;
  unifiedSettings: import('@/components/UnifiedSettings').UnifiedSettings | null;
  llmStatusIndicator: import('@/components').LlmStatusIndicator | null;
  countryDeepDive: any | null;
  countryBriefPage: import('@/components/CountryBriefPage').CountryBriefPage | null;
  authModal: import('@/components/AuthLauncher').AuthLauncher | null;
  authHeaderWidget: import('@/components/AuthHeaderWidget').AuthHeaderWidget | null;
  countryTimeline: any;

  isDestroyed: boolean;
  isPlaybackMode: boolean;
  isIdle: boolean;
  initialLoadComplete: boolean;
  resolvedLocation: 'global' | 'america' | 'mena' | 'eu' | 'asia' | 'latam' | 'africa' | 'oceania';

  currentPage: 'global' | 'intelligence' | 'conflict' | 'systems';
  initialUrlState: import('@/utils').ParsedMapUrlState | null;
  readonly PANEL_ORDER_KEY: string;
  readonly PANEL_SPANS_KEY: string;
}

export interface AppModule {
  init(): void | Promise<void>;
  destroy(): void;
}

export interface CountryBriefSignals {
  criticalNews: number;
  protests: number;
  activeStrikes: number;
  militaryFlights: number;
  militaryVessels: number;
  militaryFlightsInCountry: number;
  militaryVesselsInCountry: number;
  outages: number;
  earthquakes: number;
  orefSirens: number;
  orefHistory24h: number;
  aviationDisruptions: number;
  travelAdvisories: number;
  travelAdvisoryMaxLevel: string | null;
  gpsJammingHexes: number;
  aisDisruptions: number;
  satelliteFires: number;
  radiationAnomalies: number;
  temporalAnomalies: number;
  cyberThreats: number;
  conflictEvents: number;
  thermalEscalations: number;
  sanctionsDesignations: number;
  sanctionsNewDesignations: number;
  displacementOutflow: number;
  climateStress: number;
  isTier1: boolean;
  [key: string]: any;
}

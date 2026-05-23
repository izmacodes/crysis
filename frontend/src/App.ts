import { MapContainer, CrisisAssistant, CrisisRiskModal, TickerPanel, SignalBarPanel, SidebarAlertsPanel } from '@/components';
import { DataLoaderManager } from '@/app/data-loader';
import { PanelLayoutManager } from '@/app/panel-layout';
import { AppContext } from '@/app/app-context';
import { CrisisRiskAnalysisService } from '@/services/crisisRiskAnalysis';
import { 
  DEFAULT_PANELS, 
  DEFAULT_MAP_LAYERS,
  STORAGE_KEYS,
  getEffectivePanelConfig
} from '@/config';
import { loadFromStorage, isMobileDevice } from '@/utils';

export class App {
  private state: AppContext;
  private dataLoader: DataLoaderManager;
  private panelLayout: PanelLayoutManager;

  constructor(container: HTMLElement) {
    const isMobile = isMobileDevice();
    
    // Initialize state
    this.state = {
      container,
      isMobile,
      isDesktopApp: false, // Default to web
      map: null,
      panels: {},
      newsPanels: {},
      panelSettings: loadFromStorage(STORAGE_KEYS.panels, this.getDefaultPanelSettings()),
      mapLayers: loadFromStorage(STORAGE_KEYS.mapLayers, DEFAULT_MAP_LAYERS),
      allNews: [],
      newsByCategory: {},
      latestMarkets: [],
      latestPredictions: [],
      latestClusters: [],
      intelligenceCache: {},
      cyberThreatsCache: null,
      disabledSources: new Set(),
      currentTimeRange: '24h',
      inFlight: new Set(),
      seenGeoAlerts: new Set(),
      monitors: [],
      correlationEngine: null,
      exportPanel: null,
      statusPanel: null,
      pizzintIndicator: null,
      tvMode: null,
      signalModal: null,
      searchModal: null,
      findingsBadge: null,
      breakingBanner: null,
      playbackControl: null,
      unifiedSettings: null,
      llmStatusIndicator: null,
      countryDeepDive: null,
      countryBriefPage: null,
      authModal: null,
      authHeaderWidget: null,
      countryTimeline: null,
      isDestroyed: false,
      isPlaybackMode: false,
      isIdle: false,
      initialLoadComplete: false,
      resolvedLocation: 'global',
      currentPage: 'global',
      initialUrlState: null,
      PANEL_ORDER_KEY: 'gcid-panel-order',
      PANEL_SPANS_KEY: 'gcid-panel-spans',
    };

    // Initialize Managers
    this.dataLoader = new DataLoaderManager(this.state);
    this.panelLayout = new PanelLayoutManager(this.state, {
      openCountryStory: (code, name) => console.log('Open story', code, name),
      openCountryBrief: (code) => console.log('Open brief', code),
      loadAllData: () => this.dataLoader.loadNews(),
      updateMonitorResults: () => {}
    });
  }

  private getDefaultPanelSettings(): Record<string, any> {
    const settings: Record<string, any> = {};
    DEFAULT_PANELS.forEach(key => {
      settings[key] = { ...getEffectivePanelConfig(key), enabled: true };
    });
    return settings;
  }

  public async init(): Promise<void> {
    console.log('[GCID] Initializing...');

    // 1. Render Layout
    this.panelLayout.init();
    this.panelLayout.onPageChange(this.state.currentPage || 'global');

    // 2. Initialize Map
    const mapContainer = document.getElementById('mapContainer');
    if (mapContainer) {
      this.state.map = new MapContainer(mapContainer, {
        zoom: 2,
        pan: { x: 0, y: 0 },
        view: 'global',
        layers: this.state.mapLayers,
        timeRange: '24h'
      });
    }

    // 3. Load Data
    await this.dataLoader.init();

    // 3a. Initialize Bars
    const tickerBar = document.getElementById('tickerBar');
    if (tickerBar) tickerBar.appendChild(new TickerPanel().getElement());
    const signalBar = document.getElementById('signalBar');
    if (signalBar) signalBar.appendChild(new SignalBarPanel().getElement());

    // 3b. Initialize Sidebar Alerts
    const sidebarAlertsMount = document.getElementById('sidebarAlertsContent');
    if (sidebarAlertsMount) {
      const sidebarAlerts = new SidebarAlertsPanel();
      sidebarAlertsMount.appendChild(sidebarAlerts.getElement());
      
      // Wire up data loader to update sidebar alerts
      const originalLoadNews = this.dataLoader.loadNews.bind(this.dataLoader);
      this.dataLoader.loadNews = async () => {
        await originalLoadNews();
        sidebarAlerts.update(this.state.allNews);
        return;
      };
    }

    // 4. Initialize Assistant
    const assistant = new CrisisAssistant();
    assistant.mount(document.body);

    // 5. Initialize Risk Analysis
    const riskService = CrisisRiskAnalysisService.getInstance();
    const riskModal = new CrisisRiskModal();

    if (this.state.map) {
      this.state.map.setOnRiskAnalysis((event: any) => {
        console.log('[GCID] Analyzing risk for event:', event);
        const analysis = riskService.analyzeEvent({
          country: event.country || event.location || 'Unknown',
          lat: event.lat,
          lon: event.lon,
          type: event.type || 'Hotspot'
        });
        
        riskModal.open({
          country: analysis.level.toUpperCase(), // Using level as country name for mock
          deaths: Math.floor(analysis.score * 10), // Mock data
          date: new Date().toISOString(),
          actors: 'State & Non-State Elements',
          lat: event.lat,
          lon: event.lon
        });
      });
    }

    console.log('[GCID] Ready.');
  }
}

// Entry point
document.addEventListener('DOMContentLoaded', () => {
  const appContainer = document.getElementById('app');
  if (appContainer) {
    const app = new App(appContainer);
    void app.init();
  }
});

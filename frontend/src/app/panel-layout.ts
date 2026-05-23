import { h } from '@/utils/dom-utils';
import type { AppContext, AppModule } from '@/app/app-context';
import { clearAllPendingCalls } from '@/app/pending-panel-data';
import { debounce } from '@/utils';
import { t } from '@/services/i18n';
import { PageId, PAGE_PANELS } from '@/config/pages';

export interface PanelLayoutManagerCallbacks {
  openCountryStory: (code: string, name: string) => void;
  openCountryBrief: (code: string) => void;
  loadAllData: () => Promise<void>;
  updateMonitorResults: () => void;
}

export class PanelLayoutManager implements AppModule {
  private ctx: AppContext;
  private panelDragCleanupHandlers: Array<() => void> = [];
  private readonly applyTimeRangeFilterDebounced: (() => void) & { cancel(): void };

  constructor(ctx: AppContext, _callbacks: PanelLayoutManagerCallbacks) {
    this.ctx = ctx;
    this.applyTimeRangeFilterDebounced = debounce(() => {
      this.applyTimeRangeFilterToNewsPanels();
    }, 120);
  }

  init(): void {
    this.renderLayout();
    this.fetchGitHubStars();
  }

  destroy(): void {
    clearAllPendingCalls();
    this.applyTimeRangeFilterDebounced.cancel();
    this.panelDragCleanupHandlers.forEach((cleanup) => cleanup());
    this.panelDragCleanupHandlers = [];
    window.removeEventListener('resize', this.ensureCorrectZones);
  }

  public onPageChange(page: string): void {
    document.body.setAttribute('data-page', page);
    this.ctx.currentPage = page as any;
    this.updatePanelVisibility();
    const grid = document.getElementById('panelsGrid');
    if (grid) grid.scrollTop = 0;
    
    if (page === 'intelligence') {
      this.renderIntelligencePage();
    }
  }

  private renderIntelligencePage(): void {
    const mainContent = document.getElementById('mainContent');
    if (!mainContent) return;
    
    // Check if already rendered
    let container = document.getElementById('intelPageContainer');
    if (!container) {
      container = h('div', { id: 'intelPageContainer', className: 'intel-page-container' },
        h('div', { id: 'newsVideoMount', className: 'news-video-container' }),
        h('div', { id: 'newsChannelsMount', className: 'news-channels-container' },
          h('div', { className: 'channels-header' }, 'CHANNELS'),
          h('div', { id: 'channelsList' })
        ),
        h('div', { id: 'countryIntelMount', className: 'country-intel-container' })
      );
      mainContent.appendChild(container);
    }
    
    const liveNews = this.ctx.panels['live-news'] as any;
    const videoMount = document.getElementById('newsVideoMount');
    const channelsMount = document.getElementById('channelsList');
    
    if (liveNews && videoMount && channelsMount) {
      liveNews.mountToExternal(videoMount, channelsMount);
    }
    
    // Mount CountryBriefPage if available
    if (this.ctx.countryBriefPage) {
      const intelMount = document.getElementById('countryIntelMount');
      if (intelMount) {
        intelMount.appendChild(this.ctx.countryBriefPage.getElement());
        this.ctx.countryBriefPage.toggle(true);
      }
    }
  }

  private updatePanelVisibility(): void {
    const page = this.ctx.currentPage || 'global';
    const allowedPanels = new Set(PAGE_PANELS[page as PageId] || []);

    Object.entries(this.ctx.panels).forEach(([key, panel]) => {
      const isAllowedOnPage = allowedPanels.has(key);
      const configEnabled = this.ctx.panelSettings[key]?.enabled !== false;
      panel.toggle(isAllowedOnPage && configEnabled);
    });

    this.ensureCorrectZones();
  }

  private async fetchGitHubStars(): Promise<void> {
    try {
      const response = await fetch('https://api.github.com/repos/koala73/gcid-platform');
      if (!response.ok) return;
      const data = await response.json();
      const starsEl = document.getElementById('githubStars');
      if (starsEl) {
        const count = data.stargazers_count;
        const k = Math.round(count / 1000);
        starsEl.textContent = `${k}k`;
      }
    } catch (e) {
      // ignore
    }
  }

  renderLayout(): void {
    this.ctx.container.innerHTML = `
      ${this.ctx.isDesktopApp ? '<div class="tauri-titlebar" data-tauri-drag-region></div>' : ''}
      <div class="header">
        <div class="header-left">
          <button class="hamburger-btn" id="hamburgerBtn" aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <span class="logo">GLOBAL CRISIS ANALYSIS</span>
          <span class="logo-mobile">GCID</span>
          <span class="version">v${__APP_VERSION__}</span>
          <a href="https://github.com/koala73/gcid-platform" target="_blank" rel="noopener" class="github-link" title="${t('header.viewOnGitHub')}">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
            <span class="github-stars" id="githubStars"></span>
          </a>
          <div class="status-indicator">
            <span class="status-dot"></span>
            <span>${t('header.live')}</span>
          </div>
          <div class="region-selector">
            <select id="regionSelect" class="region-select">
              <option value="global">${t('components.deckgl.views.global')}</option>
              <option value="america">${t('components.deckgl.views.americas')}</option>
              <option value="mena">${t('components.deckgl.views.mena')}</option>
              <option value="eu">${t('components.deckgl.views.europe')}</option>
              <option value="asia">${t('components.deckgl.views.asia')}</option>
              <option value="latam">${t('components.deckgl.views.latam')}</option>
              <option value="africa">${t('components.deckgl.views.africa')}</option>
              <option value="oceania">${t('components.deckgl.views.oceania')}</option>
            </select>
          </div>
        </div>
        <div class="header-right">
          <button class="search-btn" id="searchBtn"><kbd>⌘K</kbd> ${t('header.search')}</button>
          <span id="unifiedSettingsMount"></span>
        </div>
      </div>
      <div class="app-container">
        <aside class="sidebar" id="sidebar">
          <nav class="sidebar-nav">
            <button class="sidebar-item ${this.ctx.currentPage === 'global' ? 'active' : ''}" data-page="global" title="Global Overview">
              <span class="sidebar-icon">🌐</span>
              <span class="sidebar-label">Global</span>
            </button>
            <button class="sidebar-item ${this.ctx.currentPage === 'intelligence' ? 'active' : ''}" data-page="intelligence" title="Intelligence & News">
              <span class="sidebar-icon">📡</span>
              <span class="sidebar-label">Intelligence</span>
            </button>
            <button class="sidebar-item ${this.ctx.currentPage === 'conflict' ? 'active' : ''}" data-page="conflict" title="Conflict & Military">
              <span class="sidebar-icon">⚔️</span>
              <span class="sidebar-label">Conflict</span>
            </button>
            <button class="sidebar-item ${this.ctx.currentPage === 'systems' ? 'active' : ''}" data-page="systems" title="Systems & Disaster">
              <span class="sidebar-icon">⚙️</span>
              <span class="sidebar-label">Systems</span>
            </button>
          </nav>
          <div class="sidebar-footer">
            <button class="sidebar-item" id="sidebarSettingsBtn" title="${t('header.settings')}">
              <span class="sidebar-icon">⚙️</span>
              <span class="sidebar-label">Settings</span>
            </button>
          </div>
        </aside>
        <div class="main-content" id="mainContent">
          <div class="top-bars">
            <div class="ticker-bar" id="tickerBar"></div>
            <div class="signal-bar" id="signalBar"></div>
          </div>
          <div class="map-section-wrapper">
            <div class="map-section" id="mapSection">
              <div class="panel-header">
                <div class="panel-header-left">
                  <span class="panel-title">${t('panels.map')}</span>
                </div>
                <span class="header-clock" id="headerClock" translate="no"></span>
                <div class="map-header-actions">
                  <div class="map-dimension-toggle" id="mapDimensionToggle">
                    <button class="map-dim-btn active" data-mode="flat" title="2D Map">2D</button>
                    <button class="map-dim-btn" data-mode="globe" title="3D Globe">3D</button>
                  </div>
                  <button class="map-pin-btn" id="mapFullscreenBtn" title="Fullscreen">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>
                  </button>
                </div>
              </div>
              <div class="map-container" id="mapContainer"></div>
              <div class="map-resize-handle" id="mapResizeHandle"></div>
              <div class="map-bottom-grid" id="mapBottomGrid"></div>
            </div>
            <aside class="map-sidebar-right" id="mapSidebarRight">
              <div class="sidebar-alerts-header">LIVE ALERTS</div>
              <div id="sidebarAlertsContent"></div>
            </aside>
          </div>
          <div class="panels-grid" id="panelsGrid"></div>
        </div>
      </div>
      <footer class="site-footer">
        <div class="site-footer-brand">
          <div class="site-footer-brand-text">
            <span class="site-footer-name">GLOBAL CRISIS ANALYSIS</span>
            <span class="site-footer-sub">v${__APP_VERSION__}</span>
          </div>
        </div>
        <nav>
          <a href="https://status.gcid-intelligence.com/" target="_blank" rel="noopener">Status</a>
          <a href="https://github.com/koala73/gcid-platform" target="_blank" rel="noopener">GitHub</a>
        </nav>
        <span class="site-footer-copy">&copy; ${new Date().getFullYear()} GLOBAL CRISIS ANALYSIS</span>
      </footer>
    `;

    void this.createPanels();
    this.setupEvents();
  }

  private async createPanels(): Promise<void> {
    const grid = document.getElementById('panelsGrid');
    if (!grid) return;

    this.ctx.panels['live-news'] = new (await import('@/components')).LiveNewsPanel();
    this.ctx.panels['cii'] = new (await import('@/components')).CIIPanel();
    this.ctx.panels['strategic-risk'] = new (await import('@/components')).StrategicRiskPanel();
    this.ctx.panels['latest-brief'] = new (await import('@/components')).LatestBriefPanel();
    this.ctx.panels['ucdp-events'] = new (await import('@/components')).UcdpEventsPanel();
    this.ctx.panels['displacement'] = new (await import('@/components')).DisplacementPanel();
    this.ctx.panels['security-advisories'] = new (await import('@/components')).SecurityAdvisoriesPanel();

    const order = ['live-news', 'latest-brief', 'cii', 'strategic-risk', 'ucdp-events', 'displacement', 'security-advisories'];

    order.forEach(key => {
      const panel = this.ctx.panels[key];
      if (panel) {
        const el = panel.getElement();
        this.makeDraggable(el, key);
        grid.appendChild(el);
      }
    });

    this.updatePanelVisibility();
  }

  private setupEvents(): void {
    const hamburger = document.getElementById('hamburgerBtn');
    const sidebar = document.getElementById('sidebar');
    hamburger?.addEventListener('click', () => {
      sidebar?.classList.toggle('collapsed');
    });

    const sidebarItems = document.querySelectorAll('.sidebar-item[data-page]');
    sidebarItems.forEach(item => {
      item.addEventListener('click', () => {
        const page = (item as HTMLElement).dataset.page;
        if (page) {
          this.ctx.currentPage = page as any;
          this.onPageChange(page);
          sidebarItems.forEach(i => i.classList.toggle('active', i === item));
        }
      });
    });

    const regionSelect = document.getElementById('regionSelect') as HTMLSelectElement;
    regionSelect?.addEventListener('change', () => {
      this.ctx.map?.setView(regionSelect.value as any);
    });

    const searchBtn = document.getElementById('searchBtn');
    searchBtn?.addEventListener('click', () => {
      this.ctx.searchModal?.open();
    });

    const dimToggle = document.getElementById('mapDimensionToggle');
    dimToggle?.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest('.map-dim-btn');
      if (!btn) return;
      const mode = (btn as HTMLElement).dataset.mode;
      if (mode === 'globe') {
        this.ctx.map?.switchToGlobe();
      } else {
        this.ctx.map?.switchToFlat();
      }
      dimToggle.querySelectorAll('.map-dim-btn').forEach(b => b.classList.toggle('active', b === btn));
    });

    const fullscreenBtn = document.getElementById('mapFullscreenBtn');
    fullscreenBtn?.addEventListener('click', () => {
      const mapSection = document.getElementById('mapSection');
      if (!document.fullscreenElement) {
        mapSection?.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    });

    window.addEventListener('resize', () => this.ensureCorrectZones());
  }

  private makeDraggable(el: HTMLElement, key: string): void {
    // Basic drag handle support if needed, but for now we'll keep it static or simple
    el.setAttribute('data-panel', key);
  }

  private ensureCorrectZones = debounce(() => {
    this.ctx.map?.resize();
  }, 100);

  private applyTimeRangeFilterToNewsPanels(): void {
    // Logic for news filtering
  }
}

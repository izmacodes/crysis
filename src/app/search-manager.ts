import type { AppContext, AppModule } from '@/app/app-context';
import { SearchModal, type SearchResult } from '@/components/SearchModal';
import { CIIPanel } from '@/components/CIIPanel';
import { CountryIntelManager } from '@/app/country-intel';
import { TIER1_COUNTRIES } from '@/config/countries';
import { calculateCII } from '@/services/country-instability';
import {
  INTEL_HOTSPOTS,
  CONFLICT_ZONES,
  MILITARY_BASES,
} from '@/config';
import {
  TECH_HQS,
  STARTUP_HUBS,
} from '@/config/tech-geo';
import { type Command } from '@/config/commands';
import { SITE_VARIANT } from '@/config';
import { t } from '@/services/i18n';
import { trackSearchResultSelected } from '@/services/analytics';
import type { NewsItem } from '@/types';

export class SearchManager implements AppModule {
  private ctx: AppContext;
  private boundKeydownHandler: ((e: KeyboardEvent) => void) | null = null;
  private highlightTimers: Map<HTMLElement, any> = new Map();

  constructor(ctx: AppContext) {
    this.ctx = ctx;
  }

  init(): void {
    this.setupSearchModal();
  }

  destroy(): void {
    if (this.boundKeydownHandler) {
      document.removeEventListener('keydown', this.boundKeydownHandler);
      this.boundKeydownHandler = null;
    }
  }

  private setupSearchModal(): void {
    const searchOptions = SITE_VARIANT === 'tech'
      ? { placeholder: t('modals.search.placeholderTech') }
      : SITE_VARIANT === 'happy'
        ? { placeholder: 'Search or type a command...' }
        : SITE_VARIANT === 'finance'
          ? { placeholder: t('modals.search.placeholderFinance') }
          : { placeholder: t('modals.search.placeholder') };
    this.ctx.searchModal = new SearchModal(this.ctx.container, searchOptions);

    if (SITE_VARIANT === 'tech') {
      this.ctx.searchModal.registerSource('techhq', TECH_HQS.map((c: any) => ({
        id: c.id,
        title: c.company,
        subtitle: `${c.type} ${c.city}`.trim(),
        data: c,
      })));

      this.ctx.searchModal.registerSource('startup', STARTUP_HUBS.map((s: any) => ({
        id: s.id,
        title: s.name,
        subtitle: `${s.tier} ${s.city}`.trim(),
        data: s,
      })));
    } else if (SITE_VARIANT !== 'happy') {
      this.ctx.searchModal.registerSource('hotspot', INTEL_HOTSPOTS.map(h => ({
        id: h.id,
        title: h.name,
        subtitle: `${h.subtext || ''} ${h.keywords?.join(' ') || ''} ${h.description || ''}`.trim(),
        data: h,
      })));

      this.ctx.searchModal.registerSource('conflict', CONFLICT_ZONES.map(c => ({
        id: c.id,
        title: c.name,
        subtitle: `${c.parties?.join(' ') || ''} ${c.keywords?.join(' ') || ''} ${c.description || ''}`.trim(),
        data: c,
      })));

      this.ctx.searchModal.registerSource('base', MILITARY_BASES.map(b => ({
        id: b.id,
        title: b.name,
        subtitle: `${b.type} ${b.description || ''}`.trim(),
        data: b,
      })));
    }

    this.ctx.searchModal.registerSource('country', this.buildCountrySearchItems());

    this.ctx.searchModal.setActivePanels(
      Object.entries(this.ctx.panelSettings).filter(([, v]) => v.enabled).map(([k]) => k)
    );
    this.ctx.searchModal.setOnSelect((result) => this.handleSearchResult(result));
    this.ctx.searchModal.setOnCommand((cmd: Command) => this.handleCommand(cmd));

    this.boundKeydownHandler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (this.ctx.searchModal?.isOpen()) {
          this.ctx.searchModal.close();
        } else {
          this.updateSearchIndex();
          this.ctx.searchModal?.open();
        }
      }
    };
    document.addEventListener('keydown', this.boundKeydownHandler);
  }

  private handleSearchResult(result: SearchResult): void {
    trackSearchResultSelected(result.type);
    switch (result.type) {
      case 'news': {
        const item = result.data as NewsItem;
        let targetPanelId = 'politics';
        let targetPanel = this.ctx.newsPanels['politics'] ?? null;
        for (const [panelId, panel] of Object.entries(this.ctx.newsPanels)) {
          if (panel.hasNewsItem(item.link)) {
            targetPanelId = panelId;
            targetPanel = panel;
            break;
          }
        }
        this.scrollToPanel(targetPanelId);
        if (targetPanel) {
          setTimeout(() => targetPanel!.scrollToNewsItem(item.link), 300);
        }
        break;
      }
      case 'hotspot': {
        const hotspot = result.data as any;
        this.ctx.map?.setView('global');
        setTimeout(() => { this.ctx.map?.triggerHotspotClick(hotspot.id); }, 300);
        break;
      }
      case 'conflict': {
        const conflict = result.data as any;
        this.ctx.map?.setView('global');
        setTimeout(() => { this.ctx.map?.triggerConflictClick(conflict.id); }, 300);
        break;
      }
      case 'base': {
        const base = result.data as any;
        this.ctx.map?.setView('global');
        setTimeout(() => { this.ctx.map?.triggerBaseClick(base.id); }, 300);
        break;
      }
      case 'country': {
        const country = result.data as { code: string; name: string };
        const score = (this.ctx.panels.cii as CIIPanel | undefined)?.getScores().find(s => s.code === country.code) || null;
        this.ctx.countryDeepDive?.show(country.name, country.code, score, {
          criticalNews: 0,
          protests: 0,
          militaryFlights: 0,
          militaryFlightsInCountry: 0,
          militaryVessels: 0,
          militaryVesselsInCountry: 0,
          outages: 0,
          aisDisruptions: 0,
          satelliteFires: 0,
          radiationAnomalies: 0,
          temporalAnomalies: 0,
          cyberThreats: 0,
          earthquakes: 0,
          displacementOutflow: 0,
          climateStress: 0,
          conflictEvents: 0,
          activeStrikes: 0,
          travelAdvisories: 0,
          orefSirens: 0,
          orefHistory24h: 0,
          aviationDisruptions: 0,
          gpsJammingHexes: 0,
          travelAdvisoryMaxLevel: null,
          isTier1: false,
          thermalEscalations: 0,
          sanctionsDesignations: 0,
          sanctionsNewDesignations: 0,
        });
        break;
      }
      case 'techhq':
      case 'startup': {
        const data = result.data as any;
        this.ctx.map?.setView('global');
        setTimeout(() => { this.ctx.map?.setCenter(data.lon, data.lat); }, 300);
        break;
      }
      default:
        this.ctx.map?.setView('global');
        break;
    }
  }

  private handleCommand(cmd: Command | string): void {
    const action = typeof cmd === 'string' ? cmd.toLowerCase().trim() : cmd.id.toLowerCase();
    if (action === 'dark' || action === 'light') {
      // Theme switching logic handled in UnifiedSettings or similar
    } else if (action === 'reset') {
      this.ctx.map?.setView('global');
    }
  }

  private scrollToPanel(id: string): void {
    const el = document.querySelector(`[data-panel="${id}"]`) as HTMLElement;
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('search-highlight');
    if (this.highlightTimers.has(el)) {
      clearTimeout(this.highlightTimers.get(el));
    }
    this.highlightTimers.set(el, setTimeout(() => {
      el.classList.remove('search-highlight');
      this.highlightTimers.delete(el);
    }, 3100));
  }

  updateSearchIndex(): void {
    if (!this.ctx.searchModal) return;

    this.ctx.searchModal.setActivePanels(
      Object.entries(this.ctx.panelSettings).filter(([, v]) => v.enabled).map(([k]) => k)
    );
    this.ctx.searchModal.registerSource('country', this.buildCountrySearchItems());

    const newsItems = this.ctx.allNews.slice(0, 500).map(n => ({
      id: n.link,
      title: n.title,
      subtitle: n.source,
      data: n,
    }));
    this.ctx.searchModal.registerSource('news', newsItems);
  }

  private buildCountrySearchItems(): { id: string; title: string; subtitle: string; data: { code: string; name: string } }[] {
    const panelScores = (this.ctx.panels.cii as CIIPanel | undefined)?.getScores() ?? [];
    const scores = panelScores.length > 0 ? panelScores : calculateCII();
    const ciiByCode = new Map(scores.map((score) => [score.code, score]));
    return Object.entries(TIER1_COUNTRIES).map(([code, name]) => {
      const score = ciiByCode.get(code);
      return {
        id: code,
        title: `${CountryIntelManager.toFlagEmoji(code)} ${name}`,
        subtitle: score ? `CII: ${score.score}/100 • ${score.level}` : 'Country Brief',
        data: { code, name },
      };
    });
  }
}

import type { AppContext, AppModule } from '@/app/app-context';
import type { NewsItem } from '@/types';
import { FEEDS } from '@/config';
import {
  fetchCategoryFeeds,
  fetchEarthquakes,
  fetchWeatherAlerts,
  fetchProtestEvents,
  fetchUcdpEvents,
} from '@/services';

export class DataLoaderManager implements AppModule {
  private ctx: AppContext;
  private refreshInterval: any;

  constructor(ctx: AppContext) {
    this.ctx = ctx;
  }

  init(): void {
    this.loadInitialData();
    this.startRefreshCycle();
  }

  destroy(): void {
    if (this.refreshInterval) clearInterval(this.refreshInterval);
  }

  private async loadInitialData(): Promise<void> {
    await Promise.all([
      this.loadNews(),
      this.loadIntelligenceSignals(),
    ]);
  }

  private startRefreshCycle(): void {
    this.refreshInterval = setInterval(() => {
      this.loadNews();
      this.loadIntelligenceSignals();
    }, 300000); // 5 minutes
  }

  public async loadNews(): Promise<void> {
    const results: Record<string, NewsItem[]> = {};
    const allNews: NewsItem[] = [];

    await Promise.all(Object.entries(FEEDS).map(async ([category, feeds]) => {
      const items = await fetchCategoryFeeds(feeds);
      results[category] = items;
      allNews.push(...items);
      
      const panel = this.ctx.newsPanels[category];
      if (panel) panel.renderNews(items);
    }));

    this.ctx.allNews = allNews.sort((a: NewsItem, b: NewsItem) => b.pubDate.getTime() - a.pubDate.getTime());
    this.ctx.newsByCategory = results;

    if (this.ctx.panels['live-news']) {
      (this.ctx.panels['live-news'] as any).renderNews(this.ctx.allNews.slice(0, 50));
    }
  }

  public async loadIntelligenceSignals(): Promise<void> {
    const [protestData, earthquakes, weather] = await Promise.all([
      fetchProtestEvents(),
      fetchEarthquakes(),
      fetchWeatherAlerts(),
    ]);

    const protests = protestData.events;

    this.ctx.intelligenceCache = {
      protests: { events: protests, sources: protestData.sources },
      earthquakes,
    };

    if (this.ctx.map) {
      this.ctx.map.setProtests(protests);
      this.ctx.map.setEarthquakes(earthquakes);
      this.ctx.map.setWeatherAlerts(weather);
    }
  }

  public async loadUcdpEvents(): Promise<void> {
    const response = await fetchUcdpEvents();
    const events = Array.isArray(response) ? response : (response as any).events ?? [];
    if (this.ctx.map) this.ctx.map.setUcdpEvents(events);
  }
}

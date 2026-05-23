import { isMobileDevice } from '@/utils';
import { MapComponent } from './Map';
import { DeckGLMap, type CountryClickPayload } from './DeckGLMap';
import { GlobeMap } from './GlobeMap';
import type {
  MapLayers,
  NewsItem,
  InternetOutage,
  SocialUnrestEvent,
  UcdpGeoEvent,
  CyberThreat,
} from '@/types';
import type { DisplacementFlow } from '@/services/displacement';
import type { Earthquake } from '@/services/earthquakes';
import type { WeatherAlert } from '@/services/weather';

export type TimeRange = '1h' | '6h' | '24h' | '48h' | '7d' | 'all';
export type MapView = 'global' | 'america' | 'mena' | 'eu' | 'asia' | 'latam' | 'africa' | 'oceania';

export interface MapContainerState {
  zoom: number;
  pan: { x: number; y: number };
  view: MapView;
  layers: MapLayers;
  timeRange: TimeRange;
}

export class MapContainer {
  private container: HTMLElement;
  private isMobile: boolean;
  private deckGLMap: DeckGLMap | null = null;
  private _svgMap: MapComponent | null = null;
  private globeMap: GlobeMap | null = null;
  private initialState: MapContainerState;
  private useDeckGL: boolean;
  private useGlobe: boolean;
  private onRiskAnalysis?: (event: any) => void;
  private _onCountryClick?: (p: CountryClickPayload) => void;

  constructor(container: HTMLElement, initialState: MapContainerState) {
    this.container = container;
    this.initialState = initialState;
    this.isMobile = isMobileDevice();
    this.useDeckGL = !this.isMobile;
    this.useGlobe = false;

    this.init();
  }

  private init(): void {
    this.container.innerHTML = '';
    if (this.useDeckGL) {
      this.deckGLMap = new DeckGLMap(this.container, {
        ...this.initialState,
        onCountryClick: (p: CountryClickPayload) => this.handleCountryClick(p),
        onRiskAnalysis: (e: any) => this.onRiskAnalysis?.(e),
      });
    } else {
      this._svgMap = new MapComponent(this.container, {
        ...this.initialState,
        onCountryClick: (p: CountryClickPayload) => this.handleCountryClick(p),
      });
    }
  }

  public switchToGlobe(): void {
    if (this.useGlobe) return;
    this.useGlobe = true;
    this.container.innerHTML = '';
    this.globeMap = new GlobeMap(this.container, this.initialState);
  }

  public switchToFlat(): void {
    if (!this.useGlobe) return;
    this.useGlobe = false;
    this.init();
  }

  private handleCountryClick(payload: CountryClickPayload): void {
    console.log('[Map] Country clicked:', payload);
    this._onCountryClick?.(payload);
  }

  public onCountryClicked(callback: (p: CountryClickPayload) => void): void {
    this._onCountryClick = callback;
  }

  public setView(view: MapView): void {
    if (this.deckGLMap) this.deckGLMap.setView(view);
    if (this.globeMap) this.globeMap.setView(view);
  }

  public resize(): void {
    this.deckGLMap?.resize();
    this.globeMap?.resize();
  }

  // Data setters
  public setNews(items: NewsItem[]): void {
    this.deckGLMap?.setNews(items);
    this.globeMap?.setNews(items);
  }

  public setOutages(items: InternetOutage[]): void {
    this.deckGLMap?.setOutages(items);
    this.globeMap?.setOutages(items);
  }

  public setProtests(items: SocialUnrestEvent[]): void {
    this.deckGLMap?.setProtests(items);
    this.globeMap?.setProtests(items);
  }

  public setEarthquakes(items: Earthquake[]): void {
    this.deckGLMap?.setEarthquakes(items);
    this.globeMap?.setEarthquakes(items);
  }

  public setUcdpEvents(items: UcdpGeoEvent[]): void {
    this.deckGLMap?.setUcdpEvents(items);
    this.globeMap?.setUcdpEvents(items);
  }

  public setDisplacementFlows(items: DisplacementFlow[]): void {
    this.deckGLMap?.setDisplacementFlows(items);
    this.globeMap?.setDisplacementFlows(items);
  }

  public setWeatherAlerts(items: WeatherAlert[]): void {
    this.deckGLMap?.setWeatherAlerts(items);
    this.globeMap?.setWeatherAlerts(items);
  }

  public setCyberThreats(items: CyberThreat[]): void {
    this.deckGLMap?.setCyberThreats(items);
    this.globeMap?.setCyberThreats(items);
  }

  // search-manager.ts and MapRef requirements
  public isDeckGLActive(): boolean {
    return !!this.deckGLMap;
  }

  public enableLayer(layerId: string): void {
    (this.deckGLMap as any)?.enableLayer(layerId);
    (this._svgMap as any)?.enableLayer(layerId);
    (this.globeMap as any)?.enableLayer(layerId);
  }

  public setLayers(layers: MapLayers): void {
    this.deckGLMap?.setLayers(layers);
    this._svgMap?.setLayers(layers);
    this.globeMap?.setLayers(layers);
  }

  public setTimeRange(range: TimeRange): void {
    this.deckGLMap?.setTimeRange(range);
    this._svgMap?.setTimeRange(range);
    this.globeMap?.setTimeRange(range);
  }

  public setCenter(lon: number, lat: number): void {
    this.deckGLMap?.setCenter(lon, lat);
    this.globeMap?.setCenter(lon, lat);
  }

  public highlightRoute(routeIds: string[]): void {
    this.deckGLMap?.highlightRoute(routeIds);
  }

  public clearHighlightedRoute(): void {
    this.deckGLMap?.clearHighlightedRoute();
  }

  public triggerHotspotClick(id: string): void {
    this.deckGLMap?.triggerHotspotClick(id);
  }

  public triggerConflictClick(id: string): void {
    this.deckGLMap?.triggerConflictClick(id);
  }

  public triggerBaseClick(id: string): void {
    this.deckGLMap?.triggerBaseClick(id);
  }

  public get isGlobeMode(): boolean {
    return this.useGlobe;
  }

  public setIsResizing(isResizing: boolean): void {
    this.deckGLMap?.setIsResizing(isResizing);
  }

  public setLayerLoading(layerId: keyof MapLayers, loading: boolean): void {
    this.deckGLMap?.setLayerLoading(layerId as any, loading);
  }

  public reloadBasemap(): void {
    this.deckGLMap?.reloadBasemap();
  }

  public getHotspotLevels(): Record<string, string> {
    return this.deckGLMap?.getHotspotLevels() ?? {};
  }

  public setHotspotLevels(levels: Record<string, string>): void {
    this.deckGLMap?.setHotspotLevels(levels);
  }

  public setOnLayerChange(cb: (layer: keyof MapLayers, enabled: boolean, source?: string) => void): void {
    this.deckGLMap?.setOnLayerChange(cb);
  }

  public setOnAircraftPositionsUpdate(cb: (positions: any[]) => void): void {
    this.deckGLMap?.setOnAircraftPositionsUpdate(cb);
  }

  public render(): void {
    this.deckGLMap?.render();
  }

  public setRenderPaused(paused: boolean): void {
    this.deckGLMap?.setRenderPaused(paused);
  }

  public onStateChanged(cb: (state: any) => void): void {
    this.deckGLMap?.setOnStateChange(cb);
  }

  public getState(): any {
    return this.deckGLMap?.getState() || {};
  }

  public getCenter(): { lat: number; lon: number } | null {
    return this.deckGLMap?.getCenter() || null;
  }

  public setBypassRoutes(corridors: Array<{ fromPort: [number, number]; toPort: [number, number] }>): void {
    this.deckGLMap?.setBypassRoutes(corridors);
  }

  public clearBypassRoutes(): void {
    this.deckGLMap?.clearBypassRoutes();
  }

  public zoomToRoutes(routeIds: string[]): void {
    this.deckGLMap?.zoomToRoutes(routeIds);
  }

  public flashAssets(type: string, ids: string[]): void {
    this.deckGLMap?.flashAssets(type as any, ids);
    this.globeMap?.flashAssets(type, ids);
  }

  public setOnRiskAnalysis(cb: (event: any) => void): void {
    this.onRiskAnalysis = cb;
    if (this.deckGLMap) this.deckGLMap.setOnRiskAnalysis(cb);
  }

  public highlightCountry(code: string | null): void {
    (this.deckGLMap as any)?.highlightCountry?.(code);
  }

  public fitCountry(code: string): void {
    (this.deckGLMap as any)?.fitCountry?.(code);
  }

  public clearCountryHighlight(): void {
    (this.deckGLMap as any)?.clearCountryHighlight?.();
  }

  public destroy(): void {
    this.deckGLMap?.destroy();
    this.globeMap?.destroy();
    this._svgMap?.destroy();
  }
}

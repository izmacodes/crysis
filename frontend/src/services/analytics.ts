declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: Record<string, unknown>) => void;
      identify: (data: Record<string, unknown>) => void;
    };
  }
}

const EVENTS = {
  'search-used': true,
  'country-selected': true,
  'map-layer-toggle': true,
  'panel-toggle': true,
  'settings-open': true,
  'theme-changed': true,
  'widget-ai-generate': true,
} as const;

export type UmamiEvent = keyof typeof EVENTS | (string & {});

export function track(event: string, data?: Record<string, unknown>): void {
  window.umami?.track(event, data);
}

export async function initAnalytics(): Promise<void> {}
export function identifyUser(_userId: string, _plan: string): void {}
export function clearIdentity(): void {}
export function initAuthAnalytics(): void {}
export function destroyAuthAnalytics(): void {}

export function trackSignIn(_method: string): void {}
export function trackSignUp(_method: string): void {}
export function trackSignOut(): void {}
export function trackGateHit(_feature: string): void {}

export function trackSearchUsed(queryLength: number, resultCount: number): void {
  track('search-used', { queryLength, resultCount });
}

export function trackCountrySelected(code: string, name?: string, source?: string): void {
  track('country-selected', { code, name, source });
}

export function trackMapLayerToggle(layerId: string, enabled: boolean): void {
  track('map-layer-toggle', { layerId, enabled });
}

export function trackPanelToggled(panelId: string, enabled: boolean): void {
  track('panel-toggle', { panelId, enabled });
}

export function trackThemeChanged(theme: string): void {
  track('theme-changed', { theme });
}

// Dummy exports for missing members
export function trackLanguageChange(_language: string): void {}
export function trackFeatureToggle(_featureId: string, _enabled: boolean): void {}
export function trackLLMUsage(_provider: string, _model: string, _cached: boolean): void {}
export function trackLLMFailure(_lastProvider: string): void {}
export function trackPanelResized(_panelId: string, _span: number): void {}
export function trackWebcamSelected(_webcamId: string, _city?: string, _mode?: string): void {}
export function trackWebcamRegionFiltered(_region: string): void {}
export function trackFindingClicked(_findingId: string, _source: string, _type: string, _priority: string): void {}
export function trackSearchResultSelected(type: string): void {
  track('search-result-selected', { type });
}

export function trackMapViewChange(view: string): void {
  track('map-view-change', { view });
}

export function trackDownloadClicked(type: string): void {
  track('download-clicked', { type });
}

export function trackPanelView(panelId: string): void {
  track('panel-view', { panelId });
}

export function trackVariantSwitch(from: string, to?: string): void {
  track('variant-switch', { from, to });
}

export function trackUpdateShown(currentVersion: string, remoteVersion: string): void {
  track('update-shown', { currentVersion, remoteVersion });
}

export function trackUpdateClicked(version: string): void {
  track('update-clicked', { version });
}

export function trackUpdateDismissed(version: string): void {
  track('update-dismissed', { version });
}


export function trackCountryBriefOpened(code: string): void {
  track('country-brief-opened', { code });
}

import type { ResilienceRankingItem } from '@/services/resilience';

export const RESILIENCE_CHOROPLETH_COLORS: Record<string, number[]> = {
  high: [0, 255, 0],
  medium: [255, 255, 0],
  low: [255, 0, 0],
  none: [128, 128, 128],
};

export interface ResilienceMapValue {
  score: number;
  level: string;
  overallScore: number;
  serverLevel: string;
  lowConfidence: boolean;
}

export function buildResilienceChoroplethMap(items: ResilienceRankingItem[], greyedOut: ResilienceRankingItem[] = []): Map<string, ResilienceMapValue> {
  const map = new Map<string, ResilienceMapValue>();
  items.forEach(item => {
    const score = item.overallScore ?? 0;
    let level = 'low';
    if (score >= 70) level = 'high';
    else if (score >= 40) level = 'medium';
    map.set(item.countryCode, { 
      score, 
      level, 
      overallScore: score, 
      serverLevel: level, 
      lowConfidence: false 
    });
  });
  greyedOut.forEach(item => {
    map.set(item.countryCode, { 
      score: item.overallScore ?? 0, 
      level: 'none', 
      overallScore: item.overallScore ?? 0, 
      serverLevel: 'none', 
      lowConfidence: true 
    });
  });
  return map;
}

export function normalizeExclusiveChoropleths(layers: any, previousLayers: any): any {
  const choroplethLayers = ['resilienceScore', 'ciiChoropleth', 'happinessScore'];
  const newLayers = { ...layers };
  
  if (previousLayers) {
    const enabledLayer = choroplethLayers.find(l => layers[l] && !previousLayers[l]);
    if (enabledLayer) {
      choroplethLayers.forEach(l => {
        if (l !== enabledLayer) newLayers[l] = false;
      });
    }
  }
  
  return newLayers;
}

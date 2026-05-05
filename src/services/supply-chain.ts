// Stub: supply chain service
export interface SectorExposureSummary {
  hs2: string;
  label: string;
  annualImportsUsd: number;
  chokepointShare: number;
  primaryChokepointId: string;
  primaryChokepointName: string;
  exposureScore: number;
  dependencyFlag: string;
}

export interface GetChokepointStatusResponse {
  chokepoints: any[];
}

export interface GetCountryChokepointIndexResponse {
  score: number;
  level: string;
  trend: string;
}

export type TransitDayCount = any;

export interface ChokepointHistoryResponse {
  history: any[];
}

export async function fetchSectorExposure(_iso2: string): Promise<SectorExposureSummary[]> {
  return [];
}

export async function fetchBypassOptions(_cpId: string, _type: string, _days: number): Promise<any> {
  return { options: [] };
}

export async function fetchChokepointStatus(): Promise<GetChokepointStatusResponse> {
  return { chokepoints: [] };
}

export async function fetchChokepointHistory(_cpId: string): Promise<ChokepointHistoryResponse> {
  return { history: [] };
}

export async function fetchRouteExplorerLane(_options: { fromIso2: string; toIso2: string; hs2: string; cargoType?: string }): Promise<any> {
  return null;
}

export async function fetchRouteImpact(_options: { fromIso2: string; toIso2: string; hs2: string }): Promise<any> {
  return null;
}

export async function fetchMultiSectorCostShock(_iso2: string): Promise<any> {
  return null;
}

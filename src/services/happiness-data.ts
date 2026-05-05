// Stub: happiness data service
export interface HappinessScore { countryCode: string; score: number; }
export interface HappinessData { scores: HappinessScore[]; year: number; source: string; }
export async function fetchHappinessData(): Promise<HappinessData> { 
  return { scores: [], year: new Date().getFullYear(), source: 'World Happiness Report (Stub)' }; 
}

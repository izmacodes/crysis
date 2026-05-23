// Stub: energy service
export interface CountryEnergyProfileData {
  importShare: number;
  strategicReservesDays: number | null;
  shockResilienceScore: number;
  primaryEnergyMix: Record<string, number>;
  exposedChokepoints: Array<{ name: string; importShare: number; riskLevel: string }>;
  mixAvailable: boolean;
  jodiOilAvailable: boolean;
  ieaStocksAvailable: boolean;
  jodiGasAvailable: boolean;
  gasStorageAvailable: boolean;
  electricityAvailable: boolean;
  emberAvailable: boolean;
  sprAvailable: boolean;
  [key: string]: any;
}

export async function fetchCountryEnergyProfile(_countryCode: string): Promise<CountryEnergyProfileData | null> {
  return null;
}

export async function fetchMultiSectorCostShock(_iso2: string, _cp: string, _days: number, _opts?: any): Promise<any> {
  return { sectors: [] };
}

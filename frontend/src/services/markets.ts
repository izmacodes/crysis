// Stub: markets service
export interface PredictionMarket {
  id: string;
  title: string;
  yesPrice: number;
  noPrice: number;
  volume: number;
  endDate?: string | Date;
  url?: string;
}

export interface StockIndexData {
  available: boolean;
  indexName: string;
  price: string;
  currency: string;
  weekChangePercent: string;
}

export async function fetchPredictionMarkets(_countryCode: string): Promise<PredictionMarket[]> {
  return [];
}

export async function fetchStockIndex(_countryCode: string): Promise<StockIndexData> {
  return { available: false, indexName: '', price: '', currency: '', weekChangePercent: '' };
}

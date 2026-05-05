// Stub: positive events geo service
export interface PositiveEvent {
  id: string;
  lat: number;
  lon: number;
  title: string;
  category: string;
  timestamp?: string | number | Date;
  count?: number;
}

export type PositiveGeoEvent = PositiveEvent;

export async function fetchPositiveEvents(): Promise<PositiveEvent[]> {
  return [];
}

// Stub: kindness data service
export interface KindnessEvent {
  id: string;
  lat: number;
  lon: number;
  title: string;
  timestamp?: string | number | Date;
  type?: string;
}
export type KindnessPoint = KindnessEvent;
export async function fetchKindnessData(): Promise<KindnessPoint[]> { return []; }

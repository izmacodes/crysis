export interface PositionSample {
  icao24: string;
  callsign: string;
  lat: number;
  lon: number;
  altitudeFt: number;
  groundSpeedKts: number;
  trackDeg: number;
  observedAt: number;
  onGround: boolean;
}

export interface AirportDelayAlert {
  id: string;
  iata: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
  severity: 'low' | 'moderate' | 'high' | 'critical' | 'normal';
  delayType: 'departure' | 'arrival' | 'closure' | 'general';
  avgDelayMinutes: number;
  reason?: string;
  updatedAt?: string | number;
}

export async function fetchAircraftPositions(_options?: {
  swLat?: number; swLon?: number;
  neLat?: number; neLon?: number;
  callsign?: string;
}): Promise<PositionSample[]> {
  return [];
}

export async function fetchAirportDelays(): Promise<AirportDelayAlert[]> {
  return [];
}

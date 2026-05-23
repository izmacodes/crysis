// Stub: renewable installations service
export interface RenewableInstallation { id: string; lat: number; lon: number; type: string; capacity: number; }
export async function fetchRenewableInstallations(): Promise<RenewableInstallation[]> { return []; }

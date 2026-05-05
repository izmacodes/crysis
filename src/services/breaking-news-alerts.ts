export interface BreakingAlert {
  id: string;
  title: string;
  summary: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  timestamp: Date;
  source: string;
  origin?: string;
}

export interface AlertSettings {
  enabled: boolean;
  soundEnabled: boolean;
  minSeverity: string;
}

const _settings: AlertSettings = { enabled: true, soundEnabled: false, minSeverity: 'medium' };

export function getAlertSettings(): AlertSettings {
  return { ..._settings };
}

export function updateAlertSettings(partial: Partial<AlertSettings>): void {
  Object.assign(_settings, partial);
}

export async function getAlertSubscriptions(): Promise<any[]> {
  return [];
}

export async function toggleAlertSubscription(_type: string, _enabled: boolean): Promise<void> {}
export async function testAlertDispatch(): Promise<void> {}

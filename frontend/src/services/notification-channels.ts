export type ChannelType = 'telegram' | 'slack' | 'email' | 'discord' | 'webhook' | 'web_push';
export type Sensitivity = 'all' | 'high' | 'critical';
export type QuietHoursOverride = 'critical_only' | 'silence_all' | 'batch_on_wake';
export type DigestMode = 'realtime' | 'daily' | 'twice_daily' | 'weekly';

export interface NotificationChannel {
  channelType: ChannelType;
  verified: boolean;
  linkedAt: number;
}

export interface AlertRule {
  variant: string;
  enabled: boolean;
}

export interface ChannelsData {
  channels: NotificationChannel[];
  alertRules: AlertRule[];
}

export async function getChannelsData(): Promise<ChannelsData> {
  return { channels: [], alertRules: [] };
}

export async function createPairingToken(): Promise<{ token: string; expiresAt: number }> {
  return { token: '', expiresAt: 0 };
}

export async function setEmailChannel(_email: string): Promise<void> {}
export async function setSlackChannel(_webhookEnvelope: string): Promise<void> {}
export async function setWebhookChannel(_webhookUrl: string, _label?: string): Promise<void> {}
export async function deleteChannel(_channelType: ChannelType): Promise<void> {}
export async function saveAlertRules(_rules: AlertRule): Promise<void> {}

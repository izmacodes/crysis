export function isProUser(): boolean {
  return true; // Everyone is "Pro" in GCID (no gating)
}

export function isWidgetFeatureEnabled(): boolean {
  return true;
}

export function isProWidgetEnabled(): boolean {
  return true;
}

export function getWidgetAgentKey(): string {
  return '';
}

export function getProWidgetKey(): string {
  return '';
}

export function getBrowserTesterKey(): string {
  return '';
}

export interface CustomWidgetSpec {
  id: string;
  name: string;
  title: string;
  html: string;
  prompt: string;
  tier: 'basic' | 'pro';
  accentColor: string | null;
  conversationHistory: { role: 'user' | 'assistant'; content: string }[];
  createdAt: number;
  updatedAt: number;
  icon?: string;
  description?: string;
}

const widgetStore = new Map<string, CustomWidgetSpec>();

export function saveWidget(spec: CustomWidgetSpec): void {
  widgetStore.set(spec.id, spec);
}

export function getWidget(id: string): CustomWidgetSpec | undefined {
  return widgetStore.get(id);
}

export function deleteWidget(id: string): void {
  widgetStore.delete(id);
}

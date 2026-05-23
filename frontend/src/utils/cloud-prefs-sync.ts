export function isCloudSyncEnabled(): boolean {
  return false;
}

export async function onSignIn(_userId: string, _variant: string): Promise<void> {
  // Disabled
}

export function onSignOut(): void {
  // Disabled
}

export function onPrefChange(_variant: string): void {
  // Disabled
}

export async function syncNow(): Promise<void> {
  // Disabled
}

export function getSyncState(): string {
  return 'signed-out';
}

export function getLastSyncAt(): number {
  return 0;
}

export function install(_variant: string): void {
  // Disabled
}

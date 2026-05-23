export interface ApiKey {
  id: string;
  label: string;
  prefix: string;
  createdAt: number;
}

export async function getApiKeys(): Promise<ApiKey[]> {
  return [];
}

export async function createApiKey(_label: string): Promise<{ key: string }> {
  throw new Error('API key creation is disabled in this version.');
}

export async function revokeApiKey(_id: string): Promise<void> {}

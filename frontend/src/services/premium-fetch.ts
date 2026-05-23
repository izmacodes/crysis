export const premiumFetch: typeof globalThis.fetch = (input, init?) => {
  return fetch(input, init);
};

export async function getPremiumAuthHeaders(): Promise<Record<string, string>> {
  return {};
}

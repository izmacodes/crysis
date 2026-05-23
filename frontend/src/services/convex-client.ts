import type { ConvexClient } from 'convex/browser';

type ConvexApi = any;

let client: ConvexClient | null = null;
let apiRef: ConvexApi | null = null;

export async function getConvexClient(): Promise<ConvexClient | null> {
  if (client) return client;
  const convexUrl = import.meta.env.VITE_CONVEX_URL;
  if (!convexUrl) return null;

  const { ConvexClient: CC } = await import('convex/browser');
  try {
    client = new CC(convexUrl);
  } catch (err) {
    console.warn('[convex-client] ConvexClient constructor rejected:', (err as Error).message);
    return null;
  }
  return client;
}

export async function waitForConvexAuth(_timeoutMs = 10_000): Promise<boolean> {
  return true;
}

export async function getConvexApi(): Promise<ConvexApi | null> {
  if (apiRef) return apiRef;
  try {
    const { api } = await import('../../../convex/_generated/api');
    apiRef = api;
  } catch {
    apiRef = null;
  }
  return apiRef;
}

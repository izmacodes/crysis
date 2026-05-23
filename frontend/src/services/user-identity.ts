const ANON_KEY = 'wm-anon-id';

export function getOrCreateAnonId(): string {
  try {
    let id = localStorage.getItem(ANON_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(ANON_KEY, id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export function getUserId(): string | null {
  return getOrCreateAnonId();
}

export function hasUserIdentity(): boolean {
  return false;
}

export interface AuthUser {
  id: string;
  role: string;
  email?: string;
}

export interface AuthSession {
  isSignedIn: boolean;
  user: AuthUser | null;
  isLoaded: boolean;
  isPending?: boolean;
}

export function getAuthState(): AuthSession {
  return {
    isSignedIn: false,
    user: null,
    isLoaded: true,
  };
}

export function subscribeAuthState(callback: (state: AuthSession) => void): () => void {
  callback(getAuthState());
  return () => {};
}

export async function initAuthState(): Promise<void> {}

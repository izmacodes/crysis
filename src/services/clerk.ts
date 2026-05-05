// Stub: Clerk auth service (premium dependency removed)
export function useUser(): { user: null; isSignedIn: false } {
  return { user: null, isSignedIn: false };
}

export async function getClerkToken(): Promise<string | null> {
  return null;
}

export function clearClerkTokenCache(): void {}

export function openSignIn(): void {
  console.log('[Clerk] Sign in opened');
}

export function openUserProfile(): void {
  console.log('[Clerk] User profile opened');
}

export function mountUserButton(el: HTMLElement): () => void {
  el.innerHTML = '<div class="user-btn-stub">👤</div>';
  return () => {
    el.innerHTML = '';
  };
}

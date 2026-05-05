// Stub: referral service (premium dependency removed)
export interface ReferralProfile {
  code: string;
  url: string;
  invites: number;
  conversions: number;
}

export async function getReferralProfile(): Promise<ReferralProfile | null> {
  return null;
}

export async function shareReferral(_profile: ReferralProfile): Promise<'shared' | 'copied' | 'error'> {
  return 'error';
}

export function trackReferralShare(_source: string): void {}

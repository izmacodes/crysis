const ENV = (() => {
  try {
    return import.meta.env ?? {};
  } catch {
    return {} as Record<string, string | undefined>;
  }
})();

const WS_API_URL = ENV.VITE_WS_API_URL || '';
const DEFAULT_WEB_API_URL = 'https://api.worldmonitor.app';
const DEFAULT_LOCAL_API_PORT = 46123;
const FORCE_DESKTOP_RUNTIME = ENV.VITE_DESKTOP_RUNTIME === '1';

let _resolvedPort: number | null = null;

export async function resolveLocalApiPort(): Promise<number> {
  if (_resolvedPort !== null) return _resolvedPort;
  return DEFAULT_LOCAL_API_PORT;
}

export function getLocalApiPort(): number {
  return _resolvedPort ?? DEFAULT_LOCAL_API_PORT;
}

export function isDesktopRuntime(): boolean {
  if (FORCE_DESKTOP_RUNTIME) return true;
  if (typeof window === 'undefined') return false;
  return '__TAURI_INTERNALS__' in window || '__TAURI__' in window;
}

export function getApiBaseUrl(): string {
  if (!isDesktopRuntime()) return '';
  return `http://127.0.0.1:${getLocalApiPort()}`;
}

export function getConfiguredWebApiBaseUrl(): string {
  if (WS_API_URL) return WS_API_URL.replace(/\/$/, '');
  return DEFAULT_WEB_API_URL;
}

export function getRemoteApiBaseUrl(): string {
  return getConfiguredWebApiBaseUrl();
}

export function getCanonicalApiOrigin(): string {
  return getConfiguredWebApiBaseUrl() || DEFAULT_WEB_API_URL;
}

export function toRuntimeUrl(path: string): string {
  if (!path.startsWith('/')) return path;
  const baseUrl = getApiBaseUrl();
  return baseUrl ? `${baseUrl}${path}` : path;
}

export function toApiUrl(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = isDesktopRuntime() ? getApiBaseUrl() : getConfiguredWebApiBaseUrl();
  return `${base}${path}`;
}

export function installRuntimeFetchPatch(): void {}
export function installWebApiRedirect(): void {}

// Polling types
export type SmartPollReason = 'interval' | 'resume' | 'manual' | 'startup';

export interface SmartPollContext {
  signal?: AbortSignal;
  reason: SmartPollReason;
  isHidden: boolean;
}

export interface SmartPollLoopHandle {
  stop: () => void;
  trigger: () => void;
  isActive: () => boolean;
}

export class VisibilityHub {
  private callbacks: Set<() => void> = new Set();
  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          this.callbacks.forEach(cb => cb());
        }
      });
    }
  }
  public onVisible(cb: () => void): void {
    this.callbacks.add(cb);
  }
  public destroy(): void {
    this.callbacks.clear();
  }
}

export interface SmartPollOptions {
  intervalMs: number;
  runImmediately?: boolean;
  pauseWhenHidden?: boolean;
  refreshOnVisible?: boolean;
  jitterFraction?: number;
  maxBackoffMultiplier?: number;
  visibilityHub?: VisibilityHub;
  onError?: (e: any) => void;
}

export function startSmartPollLoop(
  poll: (ctx: SmartPollContext) => Promise<boolean | void> | boolean | void,
  opts: SmartPollOptions
): SmartPollLoopHandle {
  let active = true;
  let timerId: any = null;

  const schedule = () => {
    if (!active) return;
    const jitter = opts.jitterFraction ? (Math.random() * opts.jitterFraction * opts.intervalMs) : 0;
    timerId = setTimeout(async () => {
      try {
        await poll({ reason: 'interval', isHidden: false });
      } catch (e) {
        opts.onError?.(e);
      }
      schedule();
    }, opts.intervalMs + jitter);
  };

  if (opts.runImmediately) {
    const res = poll({ reason: 'startup', isHidden: false });
    if (res instanceof Promise) {
      void res.then(schedule).catch(e => { opts.onError?.(e); schedule(); });
    } else {
      schedule();
    }
  } else {
    schedule();
  }

  if (opts.visibilityHub && opts.refreshOnVisible) {
    opts.visibilityHub.onVisible(() => {
      if (active) void poll({ reason: 'resume', isHidden: false });
    });
  }

  return {
    stop: () => { active = false; if (timerId) clearTimeout(timerId); },
    trigger: () => { void poll({ reason: 'manual', isHidden: false }); },
    isActive: () => active
  };
}

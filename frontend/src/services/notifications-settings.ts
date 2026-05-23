export interface NotificationsSettingsHost {
  isSignedIn?: boolean;
}

export interface NotificationsSettingsResult {
  html: string;
  attach: (container: HTMLElement) => () => void;
}

export function renderNotificationsSettings(_host: NotificationsSettingsHost): NotificationsSettingsResult {
  return {
    html: '<div class="wm-pref-group-content">Real-time notifications are currently unavailable in this version of the dashboard.</div>',
    attach(_container: HTMLElement): () => void {
      return () => {};
    }
  };
}

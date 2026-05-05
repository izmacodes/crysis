import { h, replaceChildren } from '@/utils/dom-utils';
import { formatTime } from '@/utils';
import type { NewsItem } from '@/types';

export class SidebarAlertsPanel {
  private element: HTMLElement;
  private content: HTMLElement;

  constructor() {
    this.content = h('div', { className: 'sidebar-alerts-list' });
    this.element = h('div', { className: 'sidebar-alerts-container' },
      h('div', { className: 'sidebar-alerts-header' }, 
        h('span', {}, 'LIVE ALERTS'),
        h('span', { className: 'alert-pulse' })
      ),
      this.content
    );
  }

  public getElement(): HTMLElement {
    return this.element;
  }

  public update(items: NewsItem[]): void {
    const alertItems = items.slice(0, 15).map(item => h('div', { className: 'sidebar-alert-item' },
      h('div', { className: 'sidebar-alert-meta' },
        h('span', { className: 'sidebar-alert-source' }, item.source),
        h('span', { className: 'sidebar-alert-time' }, formatTime(item.pubDate))
      ),
      h('div', { className: 'sidebar-alert-title' }, item.title)
    ));

    replaceChildren(this.content, ...alertItems);
  }

  public destroy(): void {}
}

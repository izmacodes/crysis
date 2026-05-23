import { h, replaceChildren } from '@/utils/dom-utils';

export interface SignalCounter {
  label: string;
  value: string | number;
  color?: string;
}

export class SignalBarPanel {
  private element: HTMLElement;

  constructor() {
    this.element = h('div', { className: 'signal-bar-inner' });
    this.renderInitial();
  }

  public getElement(): HTMLElement {
    return this.element;
  }

  private renderInitial(): void {
    const mockCounters: SignalCounter[] = [
      { label: 'Active Signals', value: 2 },
      { label: 'Convergence', value: 1 },
      { label: 'Global Stress', value: 0 },
      { label: 'CII Avg', value: '68/100' },
    ];
    this.update(mockCounters);
  }

  public update(counters: SignalCounter[]): void {
    const items = counters.map(c => h('div', { className: 'signal-counter' },
      h('span', { className: 'signal-counter-label' }, c.label),
      h('span', { className: 'signal-counter-value', style: c.color ? `color: ${c.color}` : '' }, String(c.value))
    ));
    replaceChildren(this.element, ...items);
  }

  public destroy(): void {}
}

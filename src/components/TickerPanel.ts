import { h, replaceChildren } from '@/utils/dom-utils';

export interface TickerSymbol {
  symbol: string;
  price: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
}

export class TickerPanel {
  private element: HTMLElement;

  constructor() {
    this.element = h('div', { className: 'ticker-bar-inner' });
    this.renderInitial();
  }

  public getElement(): HTMLElement {
    return this.element;
  }

  private renderInitial(): void {
    const mockSymbols: TickerSymbol[] = [
      { symbol: 'OIL', price: '72.33', change: '+1.2%', trend: 'up' },
      { symbol: 'GOLD', price: '2314.12', change: '-0.5%', trend: 'down' },
      { symbol: 'BTC', price: '64,120', change: '+2.1%', trend: 'up' },
      { symbol: 'USD/EUR', price: '0.92', change: '+0.1%', trend: 'up' },
      { symbol: 'S&P 500', price: '5,123', change: '-0.2%', trend: 'down' },
      { symbol: 'GAS', price: '2.84', change: '-1.8%', trend: 'down' },
    ];

    this.update(mockSymbols);
  }

  public update(symbols: TickerSymbol[]): void {
    const items = symbols.map(s => h('div', { className: 'ticker-item' },
      h('span', { className: 'ticker-symbol' }, s.symbol),
      h('span', { className: 'ticker-price' }, s.price),
      h('span', { className: `ticker-change ${s.trend}` }, s.change)
    ));

    // Duplicate for infinite scroll effect if needed, but for now simple flex
    replaceChildren(this.element, ...items);
  }

  public destroy(): void {}
}

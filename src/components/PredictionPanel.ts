import { Panel, PanelOptions } from './Panel';
import { h, replaceChildren } from '@/utils/dom-utils';
import { t } from '@/services/i18n';

export interface PredictionMarket {
  id: string;
  title: string;
  yesPrice: number;
  noPrice: number;
  volume: number;
  endDate?: string | Date;
  url?: string;
}

export class PredictionPanel extends Panel {
  constructor(options: Partial<PanelOptions> = {}) {
    super({
      id: 'polymarket',
      title: t('panels.polymarket') || 'Prediction Markets',
      className: 'prediction-panel',
      ...options
    });
  }

  public renderPredictions(predictions: PredictionMarket[]): void {
    if (!predictions || predictions.length === 0) {
      this.showEmpty(t('common.noData') || 'No prediction markets available');
      return;
    }

    const items = predictions.map(p => h('div', { className: 'prediction-item' },
      h('div', { className: 'prediction-main' },
        h('div', { className: 'prediction-title' }, p.title),
        h('div', { className: 'prediction-stats' },
          h('div', { className: 'prediction-chance' }, 
            h('span', { className: 'chance-label' }, 'CHANCE'),
            h('span', { className: 'chance-value' }, `${Math.round(p.yesPrice * 100)}%`)
          ),
          h('div', { className: 'prediction-volume' }, 
            h('span', { className: 'volume-label' }, 'VOLUME'),
            h('span', { className: 'volume-value' }, `$${(p.volume / 1e6).toFixed(1)}M`)
          )
        )
      ),
      h('div', { className: 'prediction-visual' },
        h('div', { className: 'prediction-bar' },
          h('div', { className: 'prediction-bar-fill', style: `width: ${p.yesPrice * 100}%` })
        )
      )
    ));

    replaceChildren(this.content, ...items);
    this.setErrorState(false);
  }

  private showEmpty(message: string): void {
    replaceChildren(this.content, h('div', { className: 'panel-empty' }, message));
  }
}

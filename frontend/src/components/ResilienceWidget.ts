export interface ResilienceScoreResponse {
  countryCode: string;
  overallScore: number;
  level: string;
  serverLevel: string;
  lowConfidence: boolean;
  dimensions?: Array<{
    name: string;
    score: number;
  }>;
}

export class ResilienceWidget {
  private el: HTMLElement;

  constructor(_countryCode?: string) {
    this.el = document.createElement('div');
    this.el.className = 'cdp-resilience-widget';
    this.el.innerHTML = '<div class="cdp-resilience-loading">Loading resilience...</div>';
  }

  public getElement(): HTMLElement {
    return this.el;
  }

  public update(data: ResilienceScoreResponse): void {
    const score = data.overallScore ?? 0;
    const level = data.level || 'low';
    
    this.el.innerHTML = `
      <div class="cdp-resilience-header">
        <span class="cdp-resilience-title">Resilience Score</span>
        <span class="cdp-resilience-value">${score.toFixed(1)}</span>
      </div>
      <div class="cdp-resilience-bar">
        <div class="cdp-resilience-fill cdp-resilience-${level}" style="width: ${score}%"></div>
      </div>
      <div class="cdp-resilience-dimensions">
        ${((data as any).dimensions || []).map((d: any) => `
          <div class="cdp-resilience-dim">
            <span class="cdp-resilience-dim-name">${d.name}</span>
            <span class="cdp-resilience-dim-score">${(d.score ?? 0).toFixed(0)}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  public destroy(): void {
    this.el.remove();
  }
}

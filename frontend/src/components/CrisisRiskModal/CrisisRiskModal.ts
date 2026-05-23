import './CrisisRiskModal.css';

export interface CrisisEvent {
  country: string;
  deaths: number;
  date: string;
  actors: string;
  lat: number;
  lon: number;
}

export class CrisisRiskModal {
  private element: HTMLElement;
  private overlay: HTMLElement;

  constructor() {
    this.overlay = document.createElement('div');
    this.overlay.className = 'crisis-risk-overlay';
    
    this.element = document.createElement('div');
    this.element.className = 'crisis-risk-modal';
    
    this.overlay.appendChild(this.element);
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.close();
    });
  }

  public open(event: CrisisEvent): void {
    document.body.appendChild(this.overlay);
    this.render(event);
    requestAnimationFrame(() => this.overlay.classList.add('open'));
  }

  public close(): void {
    this.overlay.classList.remove('open');
    setTimeout(() => this.overlay.remove(), 300);
  }

  private render(event: CrisisEvent): void {
    this.element.innerHTML = `
      <div class="crisis-modal-header">
        <div class="crisis-badge">CRISIS RISK ANALYSIS</div>
        <button class="crisis-close">&times;</button>
      </div>
      <div class="crisis-modal-body">
        <div class="crisis-event-summary">
          <h2>${event.country} Conflict Intensity</h2>
          <div class="crisis-stats">
            <div class="crisis-stat">
              <label>Estimated Deaths</label>
              <span>${event.deaths}</span>
            </div>
            <div class="crisis-stat">
              <label>Actors</label>
              <span>${event.actors}</span>
            </div>
            <div class="crisis-stat">
              <label>Location</label>
              <span>${event.lat.toFixed(2)}, ${event.lon.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div class="crisis-analysis-section">
          <h3>Intelligence Assessment</h3>
          <div class="crisis-risk-meter">
            <div class="meter-bar" style="width: 78%"></div>
            <span class="meter-label">HIGH ESCALATION RISK (78%)</span>
          </div>
          <p class="crisis-analysis-text">
            Current conflict trajectory indicates a high probability of regional spillover within 14-21 days. 
            Nearby supply chains are currently being re-evaluated by major logistics providers. 
            <strong>Recommendation:</strong> Secure alternative routes for energy and tech-grade silicon shipments.
          </p>
        </div>

        <div class="crisis-nearby-impact">
          <h3>Nearby Regional Risk</h3>
          <ul class="nearby-list">
            <li>
              <span class="nearby-region">Neighboring Borders</span>
              <span class="risk-badge risk-high">High Risk</span>
            </li>
            <li>
              <span class="nearby-region">Logistics Hubs (500km)</span>
              <span class="risk-badge risk-med">Medium Risk</span>
            </li>
            <li>
              <span class="nearby-region">Offshore Energy Assets</span>
              <span class="risk-badge risk-low">Low Risk</span>
            </li>
          </ul>
        </div>
      </div>
    `;

    this.element.querySelector('.crisis-close')?.addEventListener('click', () => this.close());
  }
}

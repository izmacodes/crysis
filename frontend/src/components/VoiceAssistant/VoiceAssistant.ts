import './VoiceAssistant.css';

export class VoiceAssistant {
  private element: HTMLElement;
  private bubble: HTMLElement;
  private menu: HTMLElement;
  private isOpen = false;
  private languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ta', name: 'Tamil' },
    { code: 'te', name: 'Telugu' },
    { code: 'ml', name: 'Malayalam' },
    { code: 'ur', name: 'Urdu' },
    { code: 'ks', name: 'Kashmiri' }
  ];

  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'voice-assistant-container';
    
    this.bubble = document.createElement('div');
    this.bubble.className = 'voice-assistant-bubble';
    this.bubble.innerHTML = `
      <div class="voice-assistant-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
          <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
          <line x1="12" y1="19" x2="12" y2="23"/>
          <line x1="8" y1="23" x2="16" y2="23"/>
        </svg>
      </div>
      <div class="voice-assistant-label">Hello Bestie</div>
    `;

    this.menu = document.createElement('div');
    this.menu.className = 'voice-assistant-menu';
    this.menu.innerHTML = `
      <div class="voice-assistant-header">
        <h3>How can I help you today?</h3>
        <p>Select your language to start</p>
      </div>
      <div class="voice-assistant-languages">
        ${this.languages.map(lang => `
          <button class="lang-btn" data-lang="${lang.code}">
            ${lang.name}
          </button>
        `).join('')}
      </div>
    `;

    this.element.appendChild(this.bubble);
    this.element.appendChild(this.menu);

    this.bubble.addEventListener('click', () => this.toggle());
    this.menu.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest('.lang-btn');
      if (btn) {
        const lang = (btn as HTMLElement).dataset.lang;
        this.startVoiceSession(lang!);
      }
    });

    document.body.appendChild(this.element);
  }

  private toggle() {
    this.isOpen = !this.isOpen;
    this.element.classList.toggle('open', this.isOpen);
  }

  private startVoiceSession(lang: string) {
    console.log(`[VoiceAssistant] Starting session in ${lang}`);
    this.bubble.classList.add('listening');
    // Implementation for actual voice/AI logic would go here
    // For now, we simulate a response
    setTimeout(() => {
      this.bubble.classList.remove('listening');
      this.toggle();
    }, 3000);
  }
}

import { assistantService } from '@/services/assistantService';

/**
 * Floating Crisis Assistant component ("Hello Bestie").
 */
export class CrisisAssistant {
  private element: HTMLElement;
  private chatVisible = false;

  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'crisis-assistant-wrapper';
    this.render();
  }

  private render() {
    this.element.innerHTML = `
      <div class="assistant-trigger" id="assistantTrigger">
        <span class="assistant-icon">🤖</span>
        <span class="assistant-pulse"></span>
      </div>
      <div class="assistant-chat-window ${this.chatVisible ? 'visible' : ''}" id="assistantChat">
        <div class="chat-header">
          <span>GCID Operational Assistant</span>
          <button id="closeChat">×</button>
        </div>
        <div class="chat-messages" id="chatMessages">
          <div class="message assistant">Hello bestie! Operational readiness is 100%. What's on your radar?</div>
        </div>
        <div class="chat-input-area">
          <input type="text" id="chatInput" placeholder="Analyze current situation...">
          <button id="sendChat">Send</button>
        </div>
      </div>
    `;

    this.setupEvents();
    this.injectStyles();
  }

  private setupEvents() {
    const trigger = this.element.querySelector('#assistantTrigger');
    const closeBtn = this.element.querySelector('#closeChat');
    const sendBtn = this.element.querySelector('#sendChat');
    const input = this.element.querySelector('#chatInput') as HTMLInputElement;

    trigger?.addEventListener('click', () => this.toggleChat());
    closeBtn?.addEventListener('click', () => this.toggleChat());
    
    sendBtn?.addEventListener('click', () => this.handleSend());
    input?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleSend();
    });
  }

  private toggleChat() {
    this.chatVisible = !this.chatVisible;
    const chat = this.element.querySelector('#assistantChat');
    chat?.classList.toggle('visible', this.chatVisible);
  }

  private async handleSend() {
    const input = this.element.querySelector('#chatInput') as HTMLInputElement;
    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    this.addMessage('user', text);

    // Get AI response
    const response = await assistantService.sendMessage(text);
    this.addMessage('assistant', response);
  }

  private addMessage(role: 'user' | 'assistant', content: string) {
    const messages = this.element.querySelector('#chatMessages');
    if (!messages) return;

    const div = document.createElement('div');
    div.className = `message ${role}`;
    div.textContent = content;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  private injectStyles() {
    if (document.getElementById('assistant-styles')) return;
    const style = document.createElement('style');
    style.id = 'assistant-styles';
    style.textContent = `
      .crisis-assistant-wrapper {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 10000;
        font-family: var(--font-inter);
      }
      .assistant-trigger {
        width: 56px;
        height: 56px;
        background: var(--accent);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(0,0,0,0.5), 0 0 0 2px var(--border);
        transition: transform 0.2s;
        position: relative;
      }
      .assistant-trigger:hover { transform: scale(1.05); }
      .assistant-icon { font-size: 24px; }
      .assistant-pulse {
        position: absolute;
        inset: -4px;
        border: 2px solid var(--accent);
        border-radius: 50%;
        animation: assistant-pulse 2s infinite;
        opacity: 0;
      }
      @keyframes assistant-pulse {
        0% { transform: scale(0.8); opacity: 0.5; }
        100% { transform: scale(1.3); opacity: 0; }
      }
      .assistant-chat-window {
        position: absolute;
        bottom: 72px;
        right: 0;
        width: 320px;
        height: 400px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 12px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        opacity: 0;
        transform: translateY(20px) scale(0.95);
        pointer-events: none;
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        box-shadow: 0 12px 48px rgba(0,0,0,0.6);
      }
      .assistant-chat-window.visible {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }
      .chat-header {
        padding: 12px 16px;
        background: var(--bg-secondary);
        border-bottom: 1px solid var(--border);
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-weight: 600;
        font-size: 13px;
        color: var(--text);
      }
      #closeChat { background: none; border: none; color: var(--text-dim); cursor: pointer; font-size: 18px; }
      .chat-messages {
        flex: 1;
        padding: 16px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .message {
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 12px;
        max-width: 85%;
        line-height: 1.4;
      }
      .message.assistant {
        background: var(--bg-secondary);
        color: var(--text);
        align-self: flex-start;
        border: 1px solid var(--border-subtle);
      }
      .message.user {
        background: var(--accent);
        color: #fff;
        align-self: flex-end;
      }
      .chat-input-area {
        padding: 12px;
        background: var(--bg-secondary);
        border-top: 1px solid var(--border);
        display: flex;
        gap: 8px;
      }
      #chatInput {
        flex: 1;
        background: var(--bg);
        border: 1px solid var(--border);
        border-radius: 4px;
        padding: 6px 10px;
        color: var(--text);
        font-size: 12px;
      }
      #sendChat {
        background: var(--accent);
        color: #fff;
        border: none;
        border-radius: 4px;
        padding: 6px 12px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  public mount(parent: HTMLElement) {
    parent.appendChild(this.element);
  }
}

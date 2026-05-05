/**
 * Service for the global Crisis Assistant ("Hello Bestie").
 * Handles chat interactions and intelligence retrieval.
 */
export class AssistantService {
  private static instance: AssistantService;
  private chatHistory: Array<{ role: 'user' | 'assistant'; content: string }> = [];

  private constructor() {}

  public static getInstance(): AssistantService {
    if (!AssistantService.instance) {
      AssistantService.instance = new AssistantService();
    }
    return AssistantService.instance;
  }

  public async sendMessage(message: string): Promise<string> {
    this.chatHistory.push({ role: 'user', content: message });
    
    // Simulate AI response for now (operational logic)
    // In production, this would call a backend LLM endpoint
    const response = await this.generateOperationalResponse(message);
    
    this.chatHistory.push({ role: 'assistant', content: response });
    return response;
  }

  private async generateOperationalResponse(message: string): Promise<string> {
    const msg = message.toLowerCase();
    if (msg.includes('risk') || msg.includes('threat')) {
      return "Current global threat level is ELEVATED. Key hotspots: Middle East, Eastern Europe. I recommend monitoring the Strategic Risk panel.";
    }
    if (msg.includes('news') || msg.includes('happening')) {
      return "Recent high-severity alerts detected in the Indo-Pacific. Analyzing potential impact on maritime supply chains...";
    }
    return "Operational assistant ready. How can I help you analyze current global dynamics, bestie?";
  }

  public getHistory() {
    return this.chatHistory;
  }
}

export const assistantService = AssistantService.getInstance();

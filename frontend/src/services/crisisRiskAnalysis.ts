/**
 * Service for analyzing crisis risk impact on-the-fly.
 */
export interface RiskImpactResult {
  score: number;
  level: 'low' | 'medium' | 'high' | 'critical';
  impacts: string[];
  recommendations: string[];
}

export class CrisisRiskAnalysisService {
  private static instance: CrisisRiskAnalysisService;

  private constructor() {}

  public static getInstance(): CrisisRiskAnalysisService {
    if (!CrisisRiskAnalysisService.instance) {
      CrisisRiskAnalysisService.instance = new CrisisRiskAnalysisService();
    }
    return CrisisRiskAnalysisService.instance;
  }

  public analyzeEvent(eventData: any): RiskImpactResult {
    // Simple heuristic-based risk scoring
    const severity = eventData.severity || 5;
    const type = eventData.type || 'conflict';
    
    let score = severity * 1.5;
    if (type === 'military' || type === 'nuclear') score += 10;
    
    let level: RiskImpactResult['level'] = 'low';
    if (score > 25) level = 'critical';
    else if (score > 15) level = 'high';
    else if (score > 8) level = 'medium';

    return {
      score,
      level,
      impacts: [
        `Potential disruption to local infrastructure within 50km.`,
        `Regional instability index increased by ${(score / 10).toFixed(1)}%.`,
        `Cross-border displacement risk: ${level === 'critical' ? 'HIGH' : 'MODERATE'}.`
      ],
      recommendations: [
        "Deploy satellite monitoring for target area.",
        "Update regional contingency plans.",
        "Alert secondary response teams."
      ]
    };
  }
}

export const crisisRiskAnalysis = CrisisRiskAnalysisService.getInstance();

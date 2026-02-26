export interface TradeEvaluation {
    recommendation: 'accept' | 'reject' | 'neutral';
    netProjectionImpact: Record<string, number>;
    riskFactors: string[];
}

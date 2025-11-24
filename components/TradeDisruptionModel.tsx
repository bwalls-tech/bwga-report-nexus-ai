import React, { useState, useEffect } from 'react';

interface TradeDisruptionMetrics {
  currentTradeVolume: number;
  tariffImpact: number;
  alternativeMarketPotential: number;
  diversificationIndex: number;
  riskScore: number;
}

interface TradeDisruptionAnalysis {
  disruptionType: 'tariff' | 'geopolitical' | 'supply_chain' | 'economic';
  affectedMarkets: string[];
  metrics: TradeDisruptionMetrics;
  recommendations: string[];
  opportunityScore: number;
}

export class TradeDisruptionAnalyzer {
  // Mathematical model for trade disruption analysis
  static calculateDisruptionImpact(
    currentTradeVolume: number,
    tariffRate: number,
    alternativeMarkets: string[],
    marketDiversification: number
  ): TradeDisruptionAnalysis {
    // Core disruption calculation using economic elasticity
    const priceElasticity = -1.5; // Typical trade elasticity
    const tariffImpact = currentTradeVolume * (tariffRate / 100) * Math.abs(priceElasticity);

    // Diversification potential using Herfindahl-Hirschman Index (HHI) inverse
    const diversificationIndex = Math.min(100, marketDiversification * 10);

    // Risk assessment using volatility metrics
    const riskScore = Math.min(100, (tariffRate * 2) + (100 - diversificationIndex));

    // Alternative market potential calculation
    const alternativeMarketPotential = currentTradeVolume * (diversificationIndex / 100) * 0.8;

    // Opportunity score based on disruption and diversification potential
    const opportunityScore = Math.min(100, (alternativeMarketPotential / currentTradeVolume) * 100);

    return {
      disruptionType: 'tariff',
      affectedMarkets: alternativeMarkets,
      metrics: {
        currentTradeVolume,
        tariffImpact,
        alternativeMarketPotential,
        diversificationIndex,
        riskScore
      },
      recommendations: this.generateRecommendations(tariffRate, diversificationIndex, alternativeMarkets),
      opportunityScore
    };
  }

  // Enhanced tariff offset analysis for government-to-government trade
  static calculateTariffOffsetStrategies(
    tariffRate: number,
    tradeVolume: number,
    countryOfOrigin: string,
    targetCountry: string
  ): {
    offsetMechanisms: Array<{
      name: string;
      description: string;
      potentialSavings: number;
      feasibility: 'High' | 'Medium' | 'Low';
      requirements: string[];
    }>;
    totalPotentialOffset: number;
    netEffectiveRate: number;
  } {
    const mechanisms = [];

    // Free Trade Agreement benefits
    if (this.hasFreeTradeAgreement(countryOfOrigin, targetCountry)) {
      const savings = tradeVolume * (tariffRate / 100) * 0.9; // 90% reduction
      mechanisms.push({
        name: 'Free Trade Agreement Utilization',
        description: 'Leverage existing FTA for tariff elimination or reduction',
        potentialSavings: savings,
        feasibility: 'High',
        requirements: ['FTA ratification', 'Rules of origin compliance', 'Certificate of origin']
      });
    }

    // Duty drawback programs
    const drawbackSavings = tradeVolume * (tariffRate / 100) * 0.85;
    mechanisms.push({
      name: 'Duty Drawback Program',
      description: 'Recover duties paid on imported materials used in export production',
      potentialSavings: drawbackSavings,
      feasibility: 'Medium',
      requirements: ['Export production', 'Material traceability', 'Customs registration']
    });

    // Temporary importation under bond
    const tibSavings = tradeVolume * (tariffRate / 100) * 0.95;
    mechanisms.push({
      name: 'Temporary Importation Under Bond',
      description: 'Import goods duty-free for processing and re-export',
      potentialSavings: tibSavings,
      feasibility: 'Medium',
      requirements: ['Re-export commitment', 'Bond posting', 'Processing facility']
    });

    // Special economic zones
    const sezSavings = tradeVolume * (tariffRate / 100) * 0.8;
    mechanisms.push({
      name: 'Special Economic Zone Benefits',
      description: 'Utilize SEZ incentives for reduced or eliminated tariffs',
      potentialSavings: sezSavings,
      feasibility: 'High',
      requirements: ['SEZ location', 'Business registration', 'Export orientation']
    });

    // Export credit facilities
    const ecfSavings = tradeVolume * (tariffRate / 100) * 0.3;
    mechanisms.push({
      name: 'Export Credit Financing',
      description: 'Access government-backed export financing to offset costs',
      potentialSavings: ecfSavings,
      feasibility: 'Medium',
      requirements: ['Credit application', 'Export contract', 'Bank partnership']
    });

    const totalPotentialOffset = mechanisms.reduce((sum, mech) => sum + mech.potentialSavings, 0);
    const netEffectiveRate = Math.max(0, tariffRate - (totalPotentialOffset / tradeVolume * 100));

    return {
      offsetMechanisms: mechanisms,
      totalPotentialOffset,
      netEffectiveRate
    };
  }

  // Check for FTA relationships (simplified - would need real database)
  private static hasFreeTradeAgreement(countryA: string, countryB: string): boolean {
    // This would be replaced with actual FTA database lookup
    const majorFTAs = [
      ['United States', 'Canada', 'Mexico'], // USMCA
      ['European Union', 'United Kingdom'], // EU-UK TCA
      ['China', 'Australia'], // China-Australia FTA
      ['Japan', 'Australia'], // JAEPA
      ['Singapore', 'Australia'], // SAFTA
      ['South Korea', 'Australia'], // KAFTA
      ['China', 'New Zealand'], // China-New Zealand FTA
      ['Japan', 'New Zealand'], // JP-NZ EPA
      ['Australia', 'New Zealand'], // ANZCERTA
    ];

    return majorFTAs.some(fta => fta.includes(countryA) && fta.includes(countryB));
  }

  private static generateRecommendations(
    tariffRate: number,
    diversificationIndex: number,
    alternativeMarkets: string[]
  ): string[] {
    const recommendations = [];

    if (tariffRate > 15) {
      recommendations.push("High tariff barriers detected. Consider immediate market diversification strategies.");
    }

    if (diversificationIndex < 30) {
      recommendations.push("Low market diversification. Prioritize development of alternative export markets.");
    }

    if (alternativeMarkets.length > 0) {
      recommendations.push(`Focus on emerging markets: ${alternativeMarkets.slice(0, 3).join(', ')}`);
    }

    recommendations.push("Implement hedging strategies for currency and commodity price volatility.");
    recommendations.push("Strengthen regional trade agreements and bilateral partnerships.");

    return recommendations;
  }

  // Advanced predictive modeling for future trade scenarios
  static predictTradeScenarios(
    baseVolume: number,
    disruptionProbability: number,
    timeHorizon: number
  ): { optimistic: number; pessimistic: number; expected: number } {
    const growthRate = 0.03; // 3% annual growth assumption
    const disruptionMultiplier = 1 - (disruptionProbability * 0.5);

    const optimistic = baseVolume * Math.pow(1 + growthRate + 0.02, timeHorizon);
    const pessimistic = baseVolume * Math.pow(1 + growthRate - 0.05, timeHorizon) * disruptionMultiplier;
    const expected = baseVolume * Math.pow(1 + growthRate, timeHorizon) * (1 - disruptionProbability * 0.3);

    return { optimistic, pessimistic, expected };
  }
}

export const TradeDisruptionDisplay: React.FC<{
  analysis: TradeDisruptionAnalysis;
  showTariffOffsets?: boolean;
  tariffOffsetData?: any;
}> = ({ analysis, showTariffOffsets = false, tariffOffsetData }) => {
  const { metrics, recommendations, opportunityScore } = analysis;

  return (
    <div className="trade-disruption-analysis bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-gray-900">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
        <span className="text-black">📊</span>
        Trade Disruption Analysis
      </h3>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Current Trade Volume</h4>
            <p className="text-2xl font-bold text-gray-900">
              ${(metrics.currentTradeVolume / 1000000).toFixed(1)}M
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="text-xs font-bold text-red-500 uppercase mb-2">Tariff Impact</h4>
            <p className="text-2xl font-bold text-red-600">
              -${(metrics.tariffImpact / 1000000).toFixed(1)}M
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Diversification Index</h4>
            <p className="text-2xl font-bold text-gray-900">
              {metrics.diversificationIndex.toFixed(1)}%
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h4 className="text-xs font-bold text-yellow-600 uppercase mb-2">Risk Score</h4>
            <p className="text-2xl font-bold text-yellow-600">
              {metrics.riskScore.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      {showTariffOffsets && tariffOffsetData && (
        <div className="mb-6 p-6 bg-gray-50 rounded-lg border border-gray-200">
          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-green-600">💰</span>
            Tariff Offset Mechanisms
          </h4>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-4 rounded border border-gray-200">
              <div className="text-sm text-gray-500">Total Potential Offset</div>
              <div className="text-xl font-bold text-green-600">
                ${(tariffOffsetData.totalPotentialOffset / 1000000).toFixed(1)}M
              </div>
            </div>
            <div className="bg-white p-4 rounded border border-gray-200">
              <div className="text-sm text-gray-500">Net Effective Rate</div>
              <div className="text-xl font-bold text-blue-600">
                {tariffOffsetData.netEffectiveRate.toFixed(1)}%
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {tariffOffsetData.offsetMechanisms.map((mechanism: any, index: number) => (
              <div key={index} className="flex justify-between items-center p-3 bg-white rounded border border-gray-200">
                <div>
                  <div className="text-sm font-bold text-gray-900">{mechanism.name}</div>
                  <div className="text-xs text-gray-500">{mechanism.description}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-green-600">
                    ${(mechanism.potentialSavings / 1000000).toFixed(1)}M
                  </div>
                  <div className={`text-xs px-2 py-1 rounded font-bold inline-block mt-1 ${
                    mechanism.feasibility === 'High' ? 'bg-green-100 text-green-800' :
                    mechanism.feasibility === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {mechanism.feasibility}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-6">
        <h4 className="text-lg font-bold text-gray-900 mb-3">Opportunity Assessment</h4>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Market Diversification Potential</span>
            <span className="text-lg font-bold text-blue-600">{opportunityScore.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${opportunityScore}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-bold text-gray-900 mb-3">Strategic Recommendations</h4>
        <ul className="space-y-2">
          {recommendations.map((rec, index) => (
            <li key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className="text-blue-500 mt-1">•</span>
              <span className="text-sm text-gray-700 font-medium">{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// Interactive Wrapper for War Room Simulator
export const TradeDisruptionWidget: React.FC<{
    initialVolume?: number;
    initialTariff?: number;
    originCountry?: string;
    targetCountry?: string;
    mode?: 'widget' | 'simulator';
}> = ({ 
    initialVolume = 50000000, 
    initialTariff = 15, 
    originCountry = "China", 
    targetCountry = "USA",
    mode = 'widget'
}) => {
    const [tradeVolume, setTradeVolume] = useState(initialVolume);
    const [tariffRate, setTariffRate] = useState(initialTariff);
    const [analysis, setAnalysis] = useState<any>(null);
    const [tariffData, setTariffData] = useState<any>(null);

    useEffect(() => {
        const disruption = TradeDisruptionAnalyzer.calculateDisruptionImpact(
            tradeVolume,
            tariffRate,
            ['Vietnam', 'India', 'Mexico', 'Poland'],
            35
        );
        
        const offsets = TradeDisruptionAnalyzer.calculateTariffOffsetStrategies(
            tariffRate,
            tradeVolume,
            originCountry,
            targetCountry
        );

        setAnalysis(disruption);
        setTariffData(offsets);
    }, [tradeVolume, tariffRate, originCountry, targetCountry]);

    if (!analysis) return null;

    return (
        <div className={`${mode === 'simulator' ? 'bg-white p-6 rounded-2xl shadow-lg border border-gray-200' : ''}`}>
            {mode === 'simulator' && (
                <div className="mb-8 pb-6 border-b border-gray-200">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <span className="animate-pulse text-red-500">●</span> War Room: Trade Simulator
                    </h3>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Tariff Rate Scenario: <span className="text-blue-600">{tariffRate}%</span>
                            </label>
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={tariffRate} 
                                onChange={(e) => setTariffRate(Number(e.target.value))}
                                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-blue-600"
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1 font-medium">
                                <span>Free Trade</span>
                                <span>Trade War</span>
                            </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Trade Volume Exposure: <span className="text-blue-600">${(tradeVolume / 1000000).toFixed(1)}M</span>
                            </label>
                            <input 
                                type="range" 
                                min="1000000" 
                                max="500000000" 
                                step="1000000"
                                value={tradeVolume} 
                                onChange={(e) => setTradeVolume(Number(e.target.value))}
                                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-blue-600"
                            />
                        </div>
                    </div>
                </div>
            )}
            <TradeDisruptionDisplay 
                analysis={analysis} 
                showTariffOffsets={true} 
                tariffOffsetData={tariffData} 
            />
        </div>
    );
};

export default TradeDisruptionAnalyzer;
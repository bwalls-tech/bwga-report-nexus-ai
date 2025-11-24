
import { LiveServerMessage, Modality, Blob } from "@google/genai";
import React from 'react';

export type View = 'opportunities' | 'report' | 'compliance' | 'sample-report' | 'technical-manual' | 'who-we-are' | 'how-to-use' | 'terms-and-conditions' | 'report-entry';

export type SkillLevel = 'novice' | 'experienced' | 'expert';

export interface AnalyticalModule {
  id: string;
  name: string;
  description: string;
  status: 'Core' | 'Enterprise' | 'Future';
}

export interface AnalyticalModuleGroup {
  title: string;
  modules: AnalyticalModule[];
}

export type ReportLength = 'snapshot' | 'brief' | 'standard' | 'comprehensive';
export type OutputFormat = 'report' | 'letter' | 'both';
export type AnalysisDepth = 'standard' | 'quantum'; 

export interface ReportParameters {
  reportName: string;
  tier: string[];
  userName: string;
  userDepartment: string;
  organizationType: string;
  customOrganizationType?: string;
  organizationSubType?: string;
  customOrganizationSubType?: string;
  userAddress?: string; 
  userWebsite?: string; 
  userCountry: string;
  userCity?: string; 
  userTier: UserTier | string;
  skillLevel: SkillLevel; 
  governmentLevel?: string;
  aiPersona: string[];
  customAiPersona?: string;
  
  // Expanded Strategic Context
  strategicLens?: string[]; 
  toneAndStyle?: string[];
  region: string;
  industry: string[];
  customIndustry?: string;
  nicheAreas?: string[]; 
  
  idealPartnerProfile: string;
  
  // New Deal-Making Fields
  targetPartner?: string; 
  partnerDiscoveryMode?: boolean; 
  strategicMode?: 'specific' | 'discovery' | 'expansion'; 
  searchScope?: 'Local' | 'Regional' | 'Global'; 
  comparativeContext?: string[]; 
  intentTags?: string[]; 
  additionalContext?: string; 
  
  // Enhanced Strategic Mode Fields
  relationshipStage?: string;
  dueDiligenceDepth?: string;
  partnerCapabilities?: string[];
  operationalPriority?: string;
  riskTolerance?: string;
  expansionTimeline?: string;

  includeCrossSectorMatches?: boolean; 
  matchCount?: number; 
  partnershipSupportNeeds?: string[]; 
  comparisonHub?: string; 
  deliverableType?: string[]; 
  includeIceBreaker?: boolean; 
  analysisDepth?: AnalysisDepth; 

  problemStatement: string; 
  strategicObjectives?: string[]; 
  valueProposition?: string; 
  analysisTimeframe: string;
  analyticalModules: string[];
  reportLength: ReportLength;
  outputFormat: OutputFormat;
  stakeholderPerspectives?: string[];
  
  // Unprecedented Engine Outputs
  ivasData?: IVASAnalysis;
  scfData?: SCFAnalysis;
  laiData?: LAIAnalysis;
  quantumPathway?: string; 

  // Uploads
  uploadedFileName?: string;
  uploadedFileContent?: string;
  uploadedDocument?: boolean;
  
  // NSIL Engine fields
  refinedProblemStatement?: string;
  country?: string;
  persona?: string;
  organization?: string;
  // 12-step workflow fields
  strategicContext?: string;
  opportunityScore?: OpportunityScore;
  moduleScore?: ModuleScore;
  complexityScore?: ComplexityScore;
  // Metadata for app state
  reportId?: string;
  createdAt?: string;
  status?: 'draft' | 'generating' | 'complete' | 'failed';
  reportType?: string;
}

export interface IVASAnalysis {
    score: number;
    activationVelocity: string; 
    regulatoryFriction: 'Low' | 'Medium' | 'High';
    politicalWill: number; 
    catalystEvent?: string;
}

export interface SCFAnalysis {
    directJobs: number;
    indirectJobs: number;
    fiscalImpact: string;
    ecosystemRipple: string[];
}

export interface LAIAnalysis {
    latentAssets: {
        asset: string;
        potential: string;
        symbiosis: string;
    }[];
}

export type ReportSuggestions = Partial<Pick<ReportParameters, 'reportName' | 'region' | 'problemStatement' | 'idealPartnerProfile' | 'tier' | 'aiPersona'>> & {
    industry?: string; 
};

export interface ResearchAndScopeResult {
    summary: string;
    suggestions: ReportSuggestions;
}

// --- MULTI-AGENT TYPES ---
export type AgentType = 'scout' | 'strategist' | 'diplomat' | 'nexus';

export interface AgentAction {
    agent: AgentType;
    status: 'idle' | 'thinking' | 'searching' | 'answering';
    message?: string;
}

export interface MultiAgentResponse {
    agent: AgentType;
    content: string;
    sources?: { title: string; uri: string }[];
}

export interface LiveOpportunityItem {
  project_name: string;
  country: string;
  sector: string;
  value: string;
  summary: string;
  source_url: string;
  ai_feasibility_score?: number;
  ai_risk_assessment?: string;
  isUserAdded?: boolean;
}

export interface SymbiosisContext {
  topic: string;
  originalContent: string;
  reportParameters?: ReportParameters;
}

export type UserTier = 'basic' | 'professional' | 'enterprise';

export interface Tier {
  id: string;
  title: string;
  desc: string;
  features: string[];
}

export interface AiSuggestion {
  type: 'parameter' | 'content' | 'structure';
  field: string;
  value: any;
  confidence: number;
  reasoning: string;
}

export interface UserProfile {
  userName: string;
  userDepartment:string;
  organizationType: string;
  organizationSubType?: string;
  userAddress?: string; 
  userWebsite?: string; 
  userCountry: string;
  userTier: UserTier | string; 
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  agent?: AgentType; 
  sources?: { title: string; uri: string }[];
}

export interface DashboardIntelligence {
    category: string;
    items: {
        company: string;
        details: string;
        implication: string;
        source: string;
        url: string;
    }[];
}

export interface NewsContent {
    headline: string;
    summary: string;
    source: string;
    link: string;
    region: string;
}

export interface IndicatorContent {
    name: string;
    value: string;
    change: number;
    region: string;
    unit?: string;
}

export type FeedPost = {
    id: string;
    timestamp: string;
} & (
    | { type: 'opportunity'; content: LiveOpportunityItem }
    | { type: 'news'; content: NewsContent }
    | { type: 'indicator'; content: IndicatorContent }
);

export interface InquireResult {
  answer: string;
  sources: { web: { uri: string; title: string; } }[];
}

export interface LiveOpportunitiesResponse {
    feed: FeedPost[];
    isMockData?: boolean;
}

export interface UNComtradeOptions {
  reporter?: string;
  partner?: string;
  tradeFlow?: string;
  year?: string;
  classification?: string;
}

export interface UNComtradeResponse {
  commodity: string;
  commodityCode: string;
  reporter: string;
  partner: string;
  tradeFlow: string;
  tradeValue: number;
  netWeight: number;
  year: string;
  period: string;
}

export interface WorldBankOptions {
  country?: string;
  date?: string;
  format?: string;
}

export interface WorldBankResponse {
  indicator: { id: string; value: string };
  country: { id: string; value: string };
  countryiso3code: string;
  date: string;
  value: number;
  unit: string;
  obs_status: string;
  decimal: number;
}

export interface AiCapability {
  title: string;
  description: string;
  prompt: string;
}

export interface AiCapabilitiesResponse {
    greeting: string;
    capabilities: AiCapability[];
}

export interface EconomicData {
  gdp?: { value: number; year: string };
  population?: { value: number; year: string };
  inflation?: { value: number; year: string };
  fdi?: { value: number; year: string };
}

export interface PredictiveAnalysis {
  emergingTrends: { trend: string; justification: string; }[];
  futureOpportunities: { opportunity: string; rationale: string; }[];
  potentialDisruptions: { disruption: string; impact: string; }[];
}

// --- NEXUS BRAIN TYPES V1 ---
export type NexusBrainAction = 'diagnose' | 'simulate' | 'architect' | 'generate_model';

export interface RROI_Component {
  name: string;
  score: number; // 0-100
  analysis: string;
}
export interface RROI_Index {
  overallScore: number;
  summary: string;
  components: {
    humanCapital: RROI_Component;
    infrastructure: RROI_Component;
    agglomeration: RROI_Component;
    economicComposition: RROI_Component;
    governance: RROI_Component;
    qualityOfLife: RROI_Component;
  }
}

export interface TPT_Simulation {
  scenario: string;
  intervention: string;
  timeline: string;
  impactAnalysis: string;
  predictedOutcomes: {
    metric: string;
    startValue: number;
    endValue: number;
  }[];
}

export interface EcosystemPartner {
  type: 'Anchor' | 'Infrastructure' | 'Innovation' | 'Capital' | 'Government' | 'Community';
  entity: string; 
  rationale: string;
}
export interface SEAM_Blueprint {
  strategicObjective: string;
  ecosystemSummary: string;
  partners: EcosystemPartner[];
}

export type NexusBrainResponse = RROI_Index | TPT_Simulation | SEAM_Blueprint;

export interface DigitalTwinIntervention {
  type: 'Partner' | 'Policy' | 'Infrastructure';
  description: string;
  timeline?: string; 
}

export interface GenerativeModel {
  modelName: string;
  corePrinciples: { principle: string; rationale: string; }[];
  summary: string;
  description?: string;
}

export interface NexusBrainState {
  diagnosis: RROI_Index | null;
  simulation: TPT_Simulation | null;
  ecosystem: SEAM_Blueprint | null;
  generativeModel: GenerativeModel | null;
}

export interface GlobalCityData {
  city: string;
  country: string;
  region: string;
  population: number;
  gdp: number;
  growthRate: number;
  infrastructure: {
    transportation: number;
    digital: number;    utilities: number;
  };
  businessEnvironment: {
    easeOfDoingBusiness: number;
    corruptionIndex: number;
    regulatoryQuality: number;
  };
  talentPool: {
    educationLevel: number;
    skillsAvailability: number;
    laborCosts: number;
  };
  marketAccess: {
    domesticMarket: number;
    exportPotential: number;
    tradeRoutes: string[];
  };
}

export interface SuccessFactor {
  factor: string;
  weight: number;
  description: string;
  dataSources: string[];
  measurement: string;
}

export interface ComparativeAnalysis {
  primaryLocation: GlobalCityData;
  alternativeLocations: GlobalCityData[];
  successFactors: SuccessFactor[];
  comparativeScores: {
    location: string;
    totalScore: number;
    factorScores: Record<string, number>;
    strengths: string[];
    weaknesses: string[];
  }[];
  recommendations: {
    bestFit: string;
    rationale: string;
    riskLevel: 'Low' | 'Medium' | 'High';
    investmentPotential: number;
  };
}

export interface StakeholderPerspective {
  persona: 'Government' | 'Corporate' | 'Investor' | 'Academic' | 'Community';
  priorities: string[];
  concerns: string[];
  successMetrics: string[];
  riskFactors: string[];
  valueProposition: string;
}

export interface PredictiveGrowthModel {
  location: GlobalCityData;
  timeHorizon: number; // years
  growthScenarios: {
    scenario: string;
    probability: number;
    projectedGrowth: number[];
    keyDrivers: string[];
    interventions: string[];
  }[];
  riskEvolution: {
    year: number;
    riskLevel: number;
    primaryRisks: string[];
  }[];
  opportunityWindows: {
    startYear: number;
    duration: number;
    opportunityType: string;
    potentialImpact: number;
  }[];
}

export interface AlternativeLocationMatch {
  originalLocation: GlobalCityData;
  matchedLocations: {
    location: GlobalCityData;
    matchScore: number;
    matchReasons: string[];
    improvementAreas: string[];
    transitionChallenges: string[];
  }[];
  relocationStrategy: {
    timeline: string;
    resourceRequirements: string[];
    riskMitigation: string[];
    successProbability: number;
  };
}

export interface GlobalIntelligenceReport {
  executiveSummary: string;
  comparativeAnalysis: ComparativeAnalysis;
  stakeholderPerspectives: StakeholderPerspective[];
  predictiveModels: PredictiveGrowthModel;
  alternativeMatches: AlternativeLocationMatch;
  recommendations: {
    primaryRecommendation: string;
    alternativeOptions: string[];
    implementationRoadmap: string[];
    monitoringMetrics: string[];
  };
  riskAssessment: {
    overallRisk: 'Low' | 'Medium' | 'High';
    riskFactors: string[];
    mitigationStrategies: string[];
    contingencyPlans: string[];
  };
}

export type GlobalLetterType =
  | 'investment_proposal'
  | 'partnership_introduction'
  | 'joint_venture_proposal'
  | 'funding_request'
  | 'policy_advocacy'
  | 'government_partnership'
  | 'regulatory_compliance'
  | 'public_private_partnership'
  | 'market_entry_strategy'
  | 'supplier_relationship'
  | 'distribution_channel'
  | 'technology_transfer'
  | 'community_engagement'
  | 'university_collaboration'
  | 'industry_association'
  | 'international_organization';

export interface GlobalLetterTemplate {
  type: GlobalLetterType;
  title: string;
  description: string;
  applicablePersonas: ('Government' | 'Corporate' | 'Investor' | 'Academic' | 'Community')[];
  sectors: string[];
  content: {
    introduction: string;
    body: string[];
    conclusion: string;
    callToAction: string;
  };
  customizationFields: string[];
  successMetrics: string[];
}

export interface OpportunityScore {
  marketPotential: number; 
  investmentAttractiveness: number;
  competitiveAdvantage: number; 
  riskFactors: number;
  totalScore: number;
}

export interface ModuleScore {
  complexityLevel: number; 
  resourceRequirements: number; 
  implementationTimeline: number; 
  successProbability: number; 
  totalScore: number; 
}

export interface ComplexityScore {
  technicalComplexity: number; 
  stakeholderInvolvement: number; 
  regulatoryCompliance: number; 
  marketVolatility: number; 
  totalScore: number;
}

export type IntelligenceStep =
  | 'strategic-context'
  | 'rroi-analysis'
  | 'seam-architecture'
  | 'opportunity-identification'
  | 'partner-network-analysis'
  | 'risk-assessment'
  | 'technology-transfer'
  | 'implementation-roadmap'
  | 'resource-allocation'
  | 'performance-metrics'
  | 'sustainability-planning'
  | 'intelligence-dashboard';

export interface WorkflowProgress {
  currentStep: number;
  completedSteps: IntelligenceStep[];
  stepData: Record<IntelligenceStep, any>;
}

export interface ReportData {
  type: string;
  title: string;
  sections: {
    title: string;
    content: string;
  }[];
  analysisPoints: string[];
  recommendations: string[];
}

export interface RegionData {
    name: string;
    countries: string[];
}

export interface IndustryOption {
    id: string;
    title: string;
    icon: React.FC<any>;
}

export interface PersonaOption {
    id: string;
    title: string;
    description: string;
    icon: React.FC<any>;
    applicableOrgs?: string[];
    applicableIndustries?: string[]; // Added for industry filtering
}

export interface TierOption {
    id: string;
    title: string;
    desc: string;
    features: string[];
}

export type AIAgentProvider = 'google-gemini' | 'openai-gpt' | 'anthropic-claude';

export interface AIAgentConfig {
  provider: AIAgentProvider;
  model: string;
  apiKey?: string;
  temperature: number;
  maxTokens: number;
  enabled: boolean;
  priority: number;
  specializations: string[];
  rateLimits: { requestsPerMinute: number; requestsPerHour: number };
}

export interface AgentResponse {
  agentId: string;
  provider: AIAgentProvider;
  model: string;
  content: string;
  confidence: number;
  reasoning: string;
  processingTime: number;
  tokensUsed: number;
  timestamp: string;
  metadata?: any;
}

export type ConsensusMethod = 'voting' | 'confidence-weighted' | 'hierarchical';

export interface ConsensusResult {
  consensusContent: string;
  confidence: number;
  agreementLevel: 'unanimous' | 'majority' | 'split';
  participatingAgents: string[];
  dissentingOpinions: { agentId: string; alternativeContent: string; reasoning?: string }[];
  metadata: {
    totalAgents: number;
    consensusMethod: ConsensusMethod | string;
    processingTime: number;
  };
}

export interface MultiAgentTask {
  id: string;
  type?: string;
  prompt?: string;
  context?: any;
  requiredAgents: number;
  consensusMethod: ConsensusMethod;
  timeout: number;
}

export interface MultiAgentAnalysis {
  task: MultiAgentTask;
  responses: AgentResponse[];
  consensus: ConsensusResult;
  status: 'processing' | 'completed' | 'failed';
  startTime: string;
  endTime?: string;
  error?: string;
}

export interface AgentHealthStatus {
  agentId: string;
  status: 'healthy' | 'degraded' | 'unhealthy' | 'offline';
  lastResponseTime: number;
  errorCount: number;
  successRate: number;
  rateLimitRemaining: number;
  averageResponseTime: number;
}

export interface MultiAgentOrchestratorConfig {
  enabledAgents: string[];
  defaultConsensusMethod: ConsensusMethod;
  minConsensusThreshold: number;
  maxParallelTasks: number;
  taskTimeout: number;
  retryAttempts: number;
  fallbackToSingleAgent: boolean;
}

export type AnalysisMode = 'matchmaking' | 'market_analysis' | 'g2g_alignment';

export interface NSIL_ExecutiveSummary {
  overall_score: number;
  key_findings: string[];
  strategic_outlook: string;
}

export interface NSIL_MatchScore {
  value: number;
  confidence: string;
  rationale: string;
}

export interface NSIL_Match {
  company_profile: {
    name: string;
    origin: string;
    size: string;
    key_technologies: string[];
    target_markets: string[];
    strategic_focus: string;
  };
  synergy_analysis: {
    strategic_alignment: number;
    complementary_strengths: string[];
    competitive_advantages: string[];
    risk_factors: string[];
    mitigation_strategies: string[];
  };
  risk_map: {
    overall_risk: string;
    risk_categories: {
      geopolitical: { level: number; factors: string[] };
      market: { level: number; factors: string[] };
      operational: { level: number; factors: string[] };
      regulatory: { level: number; factors: string[] };
    };
    contingency_plans: string[];
  };
}

export interface NSIL_LQ_Analysis {
  industry: string;
  value: number;
  interpretation: string;
  benchmark_regions: string[];
  implications: string[];
}

export interface NSIL_ClusterAnalysis {
  anchor_industry: string;
  supporting_sectors: string[];
  supply_chain_gaps: string[];
  growth_potential: number;
  regional_advantages: string[];
}

export interface NSIL_FutureCast {
  scenarios: {
    name: string;
    drivers: string[];
    regional_impact: {
      effect: string;
      description: string;
    };
    recommendation: string;
    probability: number;
  }[];
  key_uncertainties: string[];
  recommended_actions: string[];
}

export interface FinancialFeasibility {
  irr: number;
  npv: number;
  payback_period: number;
  risk_adjusted_return: number;
  funding_requirements: number;
  roi_projections: { year: number; value: number }[];
}

export interface DevelopmentBankAlignment {
  bank_name: string;
  mandate_match: number;
  eligible_programs: string[];
  application_requirements: string[];
  success_probability: number;
}

export interface ClimateImpactProjection {
  timeframe: string;
  physical_risks: {
    flooding_days_increase: number;
    temperature_rise: number;
    extreme_weather_events: string[];
  };
  economic_impacts: {
    asset_damage: number;
    productivity_loss: number;
    adaptation_costs: number;
  };
  mitigation_strategies: string[];
}

export interface GeopoliticalInstabilityForecast {
  current_stability: number;
  emerging_risks: {
    risk: string;
    probability: number;
    timeline: string;
    potential_impact: string;
  }[];
  early_warning_indicators: string[];
  contingency_planning: string[];
}

export interface PolicyRecommendation {
  policy_area: string;
  current_gap: string;
  recommended_actions: string[];
  successful_examples: {
    region: string;
    policy: string;
    outcomes: string[];
  }[];
  implementation_timeline: string;
  expected_impact: string;
}

export interface ESG_Framework {
  environmental_score: number;
  social_score: number;
  governance_score: number;
  key_indicators: {
    category: string;
    metric: string;
    current_value: number;
    target_value: number;
    action_plan: string;
  }[];
  compliance_status: {
    standard: string;
    compliance_level: number;
    gaps: string[];
    required_actions: string[];
  }[];
}

export interface NSIL_Report {
  mode: AnalysisMode;
  executive_summary: NSIL_ExecutiveSummary;
  source_attribution: string[];
  match_score?: NSIL_MatchScore;
  match?: NSIL_Match;
  lq_analysis?: NSIL_LQ_Analysis[];
  cluster_analysis?: NSIL_ClusterAnalysis[];
  future_cast?: NSIL_FutureCast;
  financial_feasibility?: FinancialFeasibility;
  development_bank_alignment?: DevelopmentBankAlignment[];
  climate_impact?: ClimateImpactProjection;
  geopolitical_forecast?: GeopoliticalInstabilityForecast;
  policy_recommendations?: PolicyRecommendation[];
  esg_framework?: ESG_Framework;
}

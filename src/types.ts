export interface ReviewScores {
  problemValue: number;
  productClarity: number;
  differentiation: number;
  workflowQuality: number;
  architecture: number;
  codeQuality: number;
  security: number;
  reliability: number;
  uiQuality: number;
  uxQuality: number;
  accessibility: number;
  maintainability: number;
  marketReadiness: number;
  commercialPotential: number;
  overall: number;
  technical: number;
  design: number;
  business: number;
  evidenceCoverage: number;
}

export interface Recommendation {
  item: string;
  reason: string;
  userImpact: string;
  businessImpact: string;
  effort: 'Small' | 'Medium' | 'Large';
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  timing: 'Before launch' | 'After launch' | 'After customer validation';
}

export interface Recommendations {
  keep: Recommendation[];
  improve: Recommendation[];
  add: Recommendation[];
  remove: Recommendation[];
}

export interface PricingPlan {
  name: string;
  price: string;
  includes: string[];
  recommendedFor: string;
}

export interface Pricing {
  saas: PricingPlan[];
  license: PricingPlan[];
  whiteLabel: PricingPlan[];
  acquisition: {
    suggestedAskingRange: string;
    likelyClosingRange: string;
    walkAwayFloor: string;
    confidenceLevel: string;
    assumptions: string;
  };
}

export interface Comparable {
  name: string;
  url: string;
  targetCustomer: string;
  pricing: string;
  similarities: string;
  differences: string;
}

export interface Report {
  id: string;
  url?: string;
  repoUrl?: string;
  createdAt: string;
  executiveVerdict: string;
  whatItActuallyIs: string;
  corePrincipleReview: string;
  productLogicReview: string;
  architectureReview: string;
  codeQualityReview: string;
  securityReliabilityReview: string;
  visualUxReview: string;
  marketReadiness: string;
  scores: ReviewScores;
  recommendations: Recommendations;
  comparables: Comparable[];
  pricing: Pricing;
  topActions: string[];
  plan30Day: string;
  plan90Day: string;
  evidenceAndSources: string;
  unknownsAndConfidence: string;
  politeSummary: string;
  unfilteredSummary: string;
}

export interface AnalysisRequest {
  url?: string;
  repoUrl?: string;
  githubToken?: string;
  productName: string;
  description: string;
  intendedCustomer: string;
  devStage: string;
  pricing: string;
  businessModel: string;
  competitors: string;
  userGoals: string;
  consentGiven: boolean;
}

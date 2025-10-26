'use server';

import { 
  naturalLanguageDeployment, 
  type NaturalLanguageDeploymentInput, 
  type NaturalLanguageDeploymentOutput 
} from '@/ai/flows/natural-language-deployment';
import { 
  analyzeDeployment, 
  type AnalyzeDeploymentInput, 
  type AnalyzeDeploymentOutput 
} from '@/ai/flows/predictive-deployment-analysis';
import { 
  automatedIncidentRemediation, 
  type AutomatedIncidentRemediationInput, 
  type AutomatedIncidentRemediationOutput 
} from '@/ai/flows/automated-incident-remediation';
import { 
  getCostOptimizationRecommendations, 
  type CostOptimizationRecommendationsInput, 
  type CostOptimizationRecommendationsOutput 
} from '@/ai/flows/cost-optimization-recommendations';
import { 
  analyzeAndAlert, 
  type AnomalyDetectionInput, 
  type AnomalyDetectionOutput 
} from '@/ai/flows/anomaly-detection-alerting';

export async function runNaturalLanguageDeployment(input: NaturalLanguageDeploymentInput): Promise<NaturalLanguageDeploymentOutput> {
  try {
    return await naturalLanguageDeployment(input);
  } catch (error) {
    console.error(error);
    throw new Error('Failed to process natural language command.');
  }
}

export async function runPredictiveAnalysis(input: AnalyzeDeploymentInput): Promise<AnalyzeDeploymentOutput> {
  try {
    return await analyzeDeployment(input);
  } catch (error) {
    console.error(error);
    throw new Error('Failed to run predictive analysis.');
  }
}

export async function runIncidentRemediation(input: AutomatedIncidentRemediationInput): Promise<AutomatedIncidentRemediationOutput> {
  try {
    return await automatedIncidentRemediation(input);
  } catch (error) {
    console.error(error);
    throw new Error('Failed to run incident remediation.');
  }
}

export async function runCostOptimization(input: CostOptimizationRecommendationsInput): Promise<CostOptimizationRecommendationsOutput> {
  try {
    return await getCostOptimizationRecommendations(input);
  } catch (error) {
    console.error(error);
    throw new Error('Failed to get cost optimization recommendations.');
  }
}

export async function runAnomalyDetection(input: AnomalyDetectionInput): Promise<AnomalyDetectionOutput> {
  try {
    return await analyzeAndAlert(input);
  } catch (error) {
    console.error(error);
    throw new Error('Failed to run anomaly detection.');
  }
}

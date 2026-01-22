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
    console.error("[Natural Language Command Error]", error);
    throw error;
  }
}

export async function runPredictiveAnalysis(
  prevState: AnalyzeDeploymentOutput | null,
  formData: FormData
): Promise<AnalyzeDeploymentOutput> {
  const input: AnalyzeDeploymentInput = {
    serviceName: formData.get('serviceName') as string,
    version: formData.get('version') as string,
    environment: formData.get('environment') as string,
  };
  try {
    return await analyzeDeployment(input);
  } catch (error) {
    console.error("[Predictive Analysis Error]", error);
    throw error;
  }
}

export async function runIncidentRemediation(
  prevState: AutomatedIncidentRemediationOutput | null,
  formData: FormData
): Promise<AutomatedIncidentRemediationOutput> {
  const input: AutomatedIncidentRemediationInput = {
    incidentDescription: formData.get('incidentDescription') as string,
    serviceName: formData.get('serviceName') as string,
    incidentSeverity: formData.get('incidentSeverity') as 'critical' | 'high' | 'medium' | 'low',
    metricsData: formData.get('metricsData') as string,
  };
  try {
    return await automatedIncidentRemediation(input);
  } catch (error) {
    console.error("[Incident Remediation Error]", error);
    throw error;
  }
}

export async function runCostOptimization(
  prevState: CostOptimizationRecommendationsOutput | null,
  formData: FormData
): Promise<CostOptimizationRecommendationsOutput> {
  const cloudProviderValue = formData.get('cloudProvider');
  const input: CostOptimizationRecommendationsInput = {
    monthlyCloudCost: Number(formData.get('monthlyCloudCost')),
    trend: formData.get('trend') as string,
    cloudProvider: cloudProviderValue ? String(cloudProviderValue) : undefined,
  };

  try {
    return await getCostOptimizationRecommendations(input);
  } catch (error) {
    console.error("[Cost Optimization Error]", error);
    throw error;
  }
}

export async function runAnomalyDetection(
  prevState: AnomalyDetectionOutput | null,
  formData: FormData
): Promise<AnomalyDetectionOutput> {
  const input: AnomalyDetectionInput = {
    serviceName: formData.get('serviceName') as string,
    metricName: formData.get('metricName') as string,
    currentValue: Number(formData.get('currentValue')),
    baselineValue: Number(formData.get('baselineValue')),
    deviationPercentage: Number(formData.get('deviationPercentage')),
    trend: formData.get('trend') as string,
  };
  try {
    return await analyzeAndAlert(input);
  } catch (error) {
    console.error("[Anomaly Detection Error]", error);
    throw error;
  }
}

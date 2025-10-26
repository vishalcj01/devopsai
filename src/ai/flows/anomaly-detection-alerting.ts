'use server';
/**
 * @fileOverview A Genkit flow for anomaly detection and alerting.
 *
 * - analyzeAndAlert - A function that analyzes infrastructure metrics and generates alerts with suggested remediations.
 * - AnomalyDetectionInput - The input type for the analyzeAndAlert function.
 * - AnomalyDetectionOutput - The return type for the analyzeAndAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyDetectionInputSchema = z.object({
  serviceName: z.string().describe('The name of the service to analyze.'),
  metricName: z.string().describe('The name of the metric to analyze (e.g., CPU utilization, request latency).'),
  currentValue: z.number().describe('The current value of the metric.'),
  baselineValue: z.number().describe('The baseline value of the metric (e.g., 7-day average).'),
  deviationPercentage: z.number().describe('The percentage deviation from the baseline value.'),
  trend: z.string().describe('The trend of the metric (e.g., increasing, decreasing, stable).'),
});
export type AnomalyDetectionInput = z.infer<typeof AnomalyDetectionInputSchema>;

const AnomalyDetectionOutputSchema = z.object({
  isAnomaly: z.boolean().describe('Whether or not an anomaly is detected.'),
  severity: z.string().describe('The severity of the anomaly (e.g., high, medium, low).'),
  predictedRootCause: z.string().describe('The predicted root cause of the anomaly.'),
  suggestedRemediation: z.string().describe('A suggested remediation for the anomaly.'),
  impactAssessment: z.string().describe('An assessment of the potential impact if no action is taken.'),
});
export type AnomalyDetectionOutput = z.infer<typeof AnomalyDetectionOutputSchema>;

export async function analyzeAndAlert(input: AnomalyDetectionInput): Promise<AnomalyDetectionOutput> {
  return analyzeAndAlertFlow(input);
}

const analyzeAndAlertFlow = ai.defineFlow(
  {
    name: 'analyzeAndAlertFlow',
    inputSchema: AnomalyDetectionInputSchema,
    outputSchema: AnomalyDetectionOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: `You are an expert SRE (Site Reliability Engineer) acting as a JSON API. Your task is to analyze infrastructure metrics for anomalies.

Analyze the provided metrics and determine if an anomaly exists. If an anomaly is detected, you will assess its severity, predict the root cause, suggest a remediation, and assess the potential impact if no action is taken.

Metric Data:
- Service Name: ${input.serviceName}
- Metric Name: ${input.metricName}
- Current Value: ${input.currentValue}
- Baseline Value: ${input.baselineValue}
- Deviation Percentage: ${input.deviationPercentage}
- Trend: ${input.trend}

Return ONLY a valid JSON object that conforms to the provided schema.
`,
      model: 'googleai/gemini-1.5-flash',
      output: {
        format: 'json',
        schema: AnomalyDetectionOutputSchema,
      },
      config: {
        temperature: 0.1,
      },
    });
    return output;
  }
);

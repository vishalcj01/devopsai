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

const prompt = ai.definePrompt({
  name: 'anomalyDetectionPrompt',
  input: {schema: AnomalyDetectionInputSchema},
  output: {schema: AnomalyDetectionOutputSchema},
  prompt: `You are an expert SRE (Site Reliability Engineer) responsible for monitoring infrastructure metrics and detecting anomalies.

You will analyze the provided metrics and determine if an anomaly exists. If an anomaly is detected, you will assess its severity, predict the root cause, suggest a remediation, and assess the potential impact if no action is taken.

Service Name: {{{serviceName}}}
Metric Name: {{{metricName}}}
Current Value: {{{currentValue}}}
Baseline Value: {{{baselineValue}}}
Deviation Percentage: {{{deviationPercentage}}}
Trend: {{{trend}}}

Based on this information, determine if an anomaly is present, its severity (high, medium, low), the predicted root cause, a suggested remediation, and the potential impact if no action is taken.  Adhere to the schema provided for output formatting.
`,
});

const analyzeAndAlertFlow = ai.defineFlow(
  {
    name: 'analyzeAndAlertFlow',
    inputSchema: AnomalyDetectionInputSchema,
    outputSchema: AnomalyDetectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

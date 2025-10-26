'use server';
/**
 * @fileOverview An AI agent that provides predictive deployment analysis.
 *
 * - analyzeDeployment - A function that analyzes a proposed deployment and predicts potential issues.
 * - AnalyzeDeploymentInput - The input type for the analyzeDeployment function.
 * - AnalyzeDeploymentOutput - The return type for the analyzeDeployment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeDeploymentInputSchema = z.object({
  serviceName: z.string().describe('The name of the service being deployed.'),
  version: z.string().describe('The version of the service being deployed.'),
  environment: z
    .string()
    .describe(
      'The environment to which the service is being deployed (e.g., staging, production).'
    ),
});
export type AnalyzeDeploymentInput = z.infer<typeof AnalyzeDeploymentInputSchema>;

const AnalyzeDeploymentOutputSchema = z.object({
  riskScore: z
    .number()
    .describe(
      'A score from 0 to 10 indicating the predicted risk of the deployment, where higher scores indicate higher risk.'
    ),
  riskFactors: z
    .array(
      z.object({
        factor: z.string().describe('A description of the risk factor.'),
        recommendation: z
          .string()
          .describe('A recommendation to mitigate the risk factor.'),
      })
    )
    .describe('A list of risk factors identified for the deployment.'),
  optimalDeploymentWindow: z
    .string()
    .describe('The recommended time window for deployment based on the analysis.'),
  confidence: z
    .number()
    .describe(
      'A confidence score (0-100) for the accuracy of the risk assessment.'
    ),
});
export type AnalyzeDeploymentOutput = z.infer<
  typeof AnalyzeDeploymentOutputSchema
>;

export async function analyzeDeployment(
  input: AnalyzeDeploymentInput
): Promise<AnalyzeDeploymentOutput> {
  return analyzeDeploymentFlow(input);
}

const analyzeDeploymentFlow = ai.defineFlow(
  {
    name: 'analyzeDeploymentFlow',
    inputSchema: AnalyzeDeploymentInputSchema,
    outputSchema: AnalyzeDeploymentOutputSchema,
  },
  async input => {
    const {output} = await ai.prompt({
      prompt: `You are an expert DevOps engineer acting as a JSON API. Your task is to predict deployment risks.

  Analyze the proposed deployment based on the service name, version, and target environment.
  Consider potential risk factors such as database migration issues, resource contention, and dependencies on other services.
  Provide a risk score from 0 to 10, a list of risk factors with recommendations, an optimal deployment window, and a confidence score.

  Service Name: ${input.serviceName}
  Version: ${input.version}
  Environment: ${input.environment}

  Return ONLY a valid JSON object matching the output schema. Example:
  {
    "riskScore": 6.5,
    "riskFactors": [
      {
        "factor": "Database schema migration required.",
        "recommendation": "Perform a pre-deployment backup and test the migration script in a staging environment."
      },
      {
        "factor": "High memory consumption in previous versions.",
        "recommendation": "Monitor memory usage closely after deployment and be prepared to roll back."
      }
    ],
    "optimalDeploymentWindow": "Tuesday, 2 AM - 4 AM UTC",
    "confidence": 85
  }`,
      output: {
        format: 'json',
        schema: AnalyzeDeploymentOutputSchema,
      },
      model: 'googleai/gemini-1.5-flash',
    });
    return output!;
  }
);

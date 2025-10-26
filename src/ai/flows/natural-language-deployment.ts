'use server';

/**
 * @fileOverview This flow translates natural language deployment commands into actionable steps.
 *
 * - naturalLanguageDeployment - A function that takes a natural language command and returns a structured deployment plan.
 * - NaturalLanguageDeploymentInput - The input type for the naturalLanguageDeployment function.
 * - NaturalLanguageDeploymentOutput - The return type for the naturalLanguageDeployment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NaturalLanguageDeploymentInputSchema = z.object({
  command: z.string().describe('The natural language deployment command.'),
});
export type NaturalLanguageDeploymentInput = z.infer<typeof NaturalLanguageDeploymentInputSchema>;

const NaturalLanguageDeploymentOutputSchema = z.object({
  intent: z.string().describe('The intent of the command (e.g., deploy, rollback).'),
  serviceName: z.string().describe('The name of the service to be deployed.'),
  version: z.string().describe('The version of the service to deploy.'),
  environment: z.string().describe('The environment to deploy to (e.g., production, staging).'),
  strategy: z.string().optional().describe('The deployment strategy (e.g., blue-green, rolling).'),
  riskAssessment: z.string().describe('An assessment of the risks associated with the deployment.'),
  deploymentPlan: z.string().describe('A detailed, step-by-step deployment plan.'),
});
export type NaturalLanguageDeploymentOutput = z.infer<typeof NaturalLanguageDeploymentOutputSchema>;

export async function naturalLanguageDeployment(
  input: NaturalLanguageDeploymentInput
): Promise<NaturalLanguageDeploymentOutput> {
  return naturalLanguageDeploymentFlow(input);
}

const naturalLanguageDeploymentFlow = ai.defineFlow(
  {
    name: 'naturalLanguageDeploymentFlow',
    inputSchema: NaturalLanguageDeploymentInputSchema,
    outputSchema: NaturalLanguageDeploymentOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: `You are a DevOps automation assistant. Your task is to translate natural language deployment commands into structured deployment plans.

  Analyze the following command:
  ${input.command}

  Determine the intent, service name, version, environment, and deployment strategy (if specified). Provide a risk assessment and a detailed step-by-step deployment plan.

  Ensure that the intent, serviceName, version, environment, riskAssessment and deploymentPlan output fields are populated.
  If a deployment strategy is not specified, set strategy to "rolling".
  
  Return ONLY a valid JSON object that conforms to the provided schema.
  `,
      model: 'googleai/gemini-1.5-flash',
      output: {
        format: 'json',
        schema: NaturalLanguageDeploymentOutputSchema,
      },
      config: {
        temperature: 0.1,
      },
    });
    return output;
  }
);

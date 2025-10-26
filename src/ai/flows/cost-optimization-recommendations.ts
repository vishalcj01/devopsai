'use server';
/**
 * @fileOverview A cost optimization AI agent.
 *
 * - getCostOptimizationRecommendations - A function that handles the cost optimization recommendation process.
 * - CostOptimizationRecommendationsInput - The input type for the getCostOptimizationRecommendations function.
 * - CostOptimizationRecommendationsOutput - The return type for the getCostOptimizationRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CostOptimizationRecommendationsInputSchema = z.object({
  monthlyCloudCost: z
    .number()
    .describe('The total monthly cloud cost in USD.'),
  trend: z
    .string()
    .describe(
      'The trend of the cloud cost compared to the previous month (e.g., ↑ 23% vs. last month).'
    ),
  cloudProvider: z
    .string()
    .optional()
    .describe('The cloud provider (e.g., AWS, GCP, Azure).'),
});
export type CostOptimizationRecommendationsInput = z.infer<
  typeof CostOptimizationRecommendationsInputSchema
>;

const CostOptimizationRecommendationsOutputSchema = z.object({
  opportunities: z.array(
    z.object({
      type: z.string().describe('The type of optimization opportunity.'),
      resource: z.string().describe('The resource to optimize.'),
      currentCost: z.number().describe('The current cost of the resource.'),
      potentialSavings: z
        .number()
        .describe('The potential savings from optimizing the resource.'),
      recommendation: z
        .string()
        .describe('The recommendation for optimizing the resource.'),
      confidence: z
        .number()
        .describe('The confidence level of the recommendation (0-1).'),
    })
  ),
  totalPotentialSavings: z
    .number()
    .describe('The total potential savings from all opportunities.'),
  savingsPercentage: z
    .number()
    .describe('The percentage of savings from the total monthly cloud cost.'),
});
export type CostOptimizationRecommendationsOutput = z.infer<
  typeof CostOptimizationRecommendationsOutputSchema
>;

export async function getCostOptimizationRecommendations(
  input: CostOptimizationRecommendationsInput
): Promise<CostOptimizationRecommendationsOutput> {
  return costOptimizationRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'costOptimizationRecommendationsPrompt',
  input: {schema: CostOptimizationRecommendationsInputSchema},
  output: {schema: CostOptimizationRecommendationsOutputSchema},
  prompt: `You are an expert cloud cost optimization advisor. Given the following information about the monthly cloud cost, provide actionable recommendations to reduce spending.

Monthly Cloud Cost: {{{monthlyCloudCost}}} USD
Trend: {{{trend}}}
Cloud Provider: {{{cloudProvider}}}

Format your response as a JSON object matching this schema:
\n{{json schema=CostOptimizationRecommendationsOutputSchema}}

Consider these optimization opportunities:
1. Underutilized EC2 Instances: Downsize instances with <10% CPU utilization.
2. Unattached EBS Volumes: Archive or delete volumes not attached to instances.
3. Reserved Instance Opportunity: Convert on-demand instances to Reserved Instances.
4. Idle RDS Instances: Snapshot and terminate databases with no connections.
5. Right-size Kubernetes pods: Reduce CPU and memory requests for oversized pods.

Provide a list of opportunities with the type, resource, current cost, potential savings, recommendation, and confidence level. Calculate the total potential savings and the savings percentage.
`,
});

const costOptimizationRecommendationsFlow = ai.defineFlow(
  {
    name: 'costOptimizationRecommendationsFlow',
    inputSchema: CostOptimizationRecommendationsInputSchema,
    outputSchema: CostOptimizationRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

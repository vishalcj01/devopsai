'use server';
/**
 * @fileOverview Implements the Automated Incident Remediation flow.
 *
 * - automatedIncidentRemediation - A function that automatically detects and remediates incidents using pre-defined playbooks.
 * - AutomatedIncidentRemediationInput - The input type for the automatedIncidentRemediation function.
 * - AutomatedIncidentRemediationOutput - The return type for the automatedIncidentRemediation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomatedIncidentRemediationInputSchema = z.object({
  incidentDescription: z
    .string()
    .describe('A detailed description of the incident, including symptoms, affected services, and any relevant error messages.'),
  serviceName: z.string().describe('The name of the service experiencing the incident.'),
  incidentSeverity: z
    .enum(['critical', 'high', 'medium', 'low'])
    .describe('The severity level of the incident.'),
  metricsData: z
    .string()
    .describe(
      'Real-time metrics data related to the incident, formatted as a JSON string. Include relevant metrics like CPU utilization, memory usage, error rates, and latency.'
    ),
});
export type AutomatedIncidentRemediationInput = z.infer<
  typeof AutomatedIncidentRemediationInputSchema
>;

const RemediationActionSchema = z.object({
  actionDescription: z
    .string()
    .describe('Description of the remediation action taken.'),
  status: z.enum(['pending', 'in_progress', 'completed', 'failed']).describe('The status of the remediation action.'),
  details: z.string().optional().describe('Additional details or logs related to the action.'),
});

const AutomatedIncidentRemediationOutputSchema = z.object({
  rootCauseAnalysis: z
    .string()
    .describe('An analysis of the root cause of the incident.'),
  recommendedActions: z
    .array(z.string())
    .describe('A list of recommended remediation actions.'),
  actionsTaken: z.array(RemediationActionSchema).describe('A list of remediation actions that were automatically taken.'),
  incidentResolved: z
    .boolean()
    .describe('Whether the incident was successfully resolved.'),
  postmortemSummary: z
    .string()
    .describe('A summary of the incident and the remediation process.'),
});
export type AutomatedIncidentRemediationOutput = z.infer<
  typeof AutomatedIncidentRemediationOutputSchema
>;

export async function automatedIncidentRemediation(
  input: AutomatedIncidentRemediationInput
): Promise<AutomatedIncidentRemediationOutput> {
  return automatedIncidentRemediationFlow(input);
}

const automatedIncidentRemediationFlow = ai.defineFlow(
  {
    name: 'automatedIncidentRemediationFlow',
    inputSchema: AutomatedIncidentRemediationInputSchema,
    outputSchema: AutomatedIncidentRemediationOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: `You are an expert SRE responsible for automated incident remediation. Analyze the following incident and return ONLY a valid JSON object matching the provided schema.

Incident Details:
- Description: ${input.incidentDescription}
- Service: ${input.serviceName}
- Severity: ${input.incidentSeverity}
- Metrics: ${input.metricsData}

Based on this information, perform a root cause analysis, define recommended actions, simulate taking those actions, and provide a postmortem. The incident should be marked as resolved if the remediation is likely to succeed.
`,
      model: 'googleai/gemini-1.5-flash',
      output: {
        format: 'json',
        schema: AutomatedIncidentRemediationOutputSchema,
      },
      config: {
        temperature: 0.1
      }
    });
    return output;
  }
);

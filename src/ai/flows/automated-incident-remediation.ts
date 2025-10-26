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

const prompt = `You are an expert Site Reliability Engineer (SRE) responsible for automatically detecting, analyzing, and remediating incidents in a complex distributed system.

  An incident has been detected, and your goal is to automatically determine the root cause, recommend remediation actions, and execute those actions to resolve the incident.

  Here are the incident details:
  Description: {{{incidentDescription}}}
  Service Name: {{{serviceName}}}
  Severity: {{{incidentSeverity}}}
  Metrics Data: {{{metricsData}}}

  Based on this information, provide the following as a valid JSON object:

  1.  Root Cause Analysis: A detailed analysis of the most likely root cause of the incident.  Consider common SRE failure modes (e.g. memory leaks, database connection issues, etc.)
  2.  Recommended Actions: A list of specific remediation actions to take, based on the root cause analysis.  Be specific, and consider actions that can be automated.
  3.  Actions Taken:  Describe each action that was taken as part of the automated remediation process, its status, and any relevant details or logs.
  4.  Incident Resolved: A boolean value indicating whether the incident was successfully resolved.
  5.  Postmortem Summary: A brief summary of the incident, the remediation process, and any lessons learned.

  Ensure the output is valid JSON matching the schema. Assume that any actions listed in Actions Taken are automatically executed, including commands to restart pods, scale deployments, etc. If a command fails, it should be reflected in the action's status.

  Example:
  {
    "rootCauseAnalysis": "Memory leak in auth-service pod",
    "recommendedActions": ["Restart affected pods", "Scale replicas to 6"],
    "actionsTaken": [
      {
        "actionDescription": "Restart auth-service-7f8d9c-* pods",
        "status": "completed",
        "details": "Successfully restarted 3 pods"
      },
      {
        "actionDescription": "Scale replicas from 3 to 6 for auth-service deployment",
        "status": "completed",
        "details": "Scaled replicas to 6"
      }
    ],
    "incidentResolved": true,
    "postmortemSummary": "Incident was caused by a memory leak in the auth-service. Pods were automatically restarted and replicas scaled to mitigate the issue."
  }
  `;

const automatedIncidentRemediationFlow = ai.defineFlow(
  {
    name: 'automatedIncidentRemediationFlow',
    inputSchema: AutomatedIncidentRemediationInputSchema,
    outputSchema: AutomatedIncidentRemediationOutputSchema,
  },
  async input => {
    const { output } = await ai.generate({
      prompt: prompt,
      model: 'googleai/gemini-1.5-flash',
      output: {
        format: 'json',
        schema: AutomatedIncidentRemediationOutputSchema,
      },
      context: [input],
    });
    return output;
  }
);

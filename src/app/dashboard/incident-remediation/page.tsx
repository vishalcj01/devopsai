'use client';

import { useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { runIncidentRemediation } from '@/app/actions';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, CheckCircle2, XCircle, Hourglass, Settings2, ShieldQuestion, Activity } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { AutomatedIncidentRemediationOutput } from '@/ai/flows/automated-incident-remediation';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  incidentDescription: z.string().min(10, 'Description must be at least 10 characters.'),
  serviceName: z.string().min(1, 'Service name is required.'),
  incidentSeverity: z.enum(['critical', 'high', 'medium', 'low']),
  metricsData: z.string().refine((val) => {
    try { JSON.parse(val); return true; } catch { return false; }
  }, { message: 'Must be valid JSON.' }),
});

function RemediationResult({ result }: { result: AutomatedIncidentRemediationOutput }) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'failed': return <XCircle className="h-4 w-4 text-red-500" />;
      default: return <Hourglass className="h-4 w-4 text-yellow-500" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Activity /> Incident Response Report
        </CardTitle>
        <Badge variant={result.incidentResolved ? 'default' : 'destructive'} className="w-fit">
          {result.incidentResolved ? 'Incident Resolved' : 'Resolution Failed'}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <h3 className="font-semibold flex items-center gap-2"><ShieldQuestion /> Root Cause Analysis</h3>
          <p className="text-muted-foreground p-4 bg-muted rounded-md">{result.rootCauseAnalysis}</p>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold flex items-center gap-2"><Settings2 /> Actions Taken</h3>
          <ol className="relative border-l border-border ml-2">
            {result.actionsTaken.map((action, index) => (
              <li key={index} className="mb-4 ml-6">
                <span className="absolute flex items-center justify-center w-6 h-6 bg-primary-foreground rounded-full -left-3 ring-4 ring-primary">
                  {getStatusIcon(action.status)}
                </span>
                <div className="p-3 bg-muted rounded-lg">
                  <h4 className="font-medium">{action.actionDescription}</h4>
                  <p className="text-sm text-muted-foreground">{action.details}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold">Postmortem Summary</h3>
          <p className="text-muted-foreground text-sm">{result.postmortemSummary}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function IncidentRemediationPage() {
  const [state, formAction, isPending] = useActionState(runIncidentRemediation, null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      incidentDescription: 'API Gateway error rate spiked to 12.4%. Users are reporting 5xx errors.',
      serviceName: 'auth-service',
      incidentSeverity: 'critical',
      metricsData: JSON.stringify({ "cpu_utilization": 0.95, "memory_usage": "98%", "error_rate_p99": "12.4%", "latency_ms": 1200 }, null, 2),
    },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Intelligent Auto-Remediation"
        description="Simulate an incident and watch InfraPilot autonomously analyze and apply a fix."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Incident Report</CardTitle>
            <CardDescription>Fill in the details of the detected incident.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-4">
                <FormField control={form.control} name="serviceName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Service Name</FormLabel>
                    <FormControl><Input placeholder="e.g., auth-service" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="incidentSeverity" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Severity</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select severity" /></SelectTrigger></FormControl>
                      <SelectContent>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="incidentDescription" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl><Textarea placeholder="Describe the incident symptoms..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="metricsData" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Metrics Data (JSON)</FormLabel>
                    <FormControl><Textarea placeholder='e.g., {"cpu_utilization": 0.95}' {...field} rows={4} className="font-code" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" disabled={isPending} className="w-full">
                  {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Trigger Auto-Remediation
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div>
          {isPending && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Remediation in Progress...</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          )}
          {state && <RemediationResult result={state} />}
        </div>
      </div>
    </div>
  );
}

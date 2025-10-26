'use client';

import { useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { runAnomalyDetection } from '@/app/actions';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, AlertTriangle, Lightbulb, TrendingUp, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { AnomalyDetectionOutput } from '@/ai/flows/anomaly-detection-alerting';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  serviceName: z.string().min(1, 'Service name is required.'),
  metricName: z.string().min(1, 'Metric name is required.'),
  currentValue: z.coerce.number(),
  baselineValue: z.coerce.number(),
  deviationPercentage: z.coerce.number(),
  trend: z.string().min(1, 'Trend is required.'),
});

function AnomalyResult({ result }: { result: AnomalyDetectionOutput }) {
  const severityColor = result.severity.toLowerCase() === 'high' ? 'bg-red-500' : result.severity.toLowerCase() === 'medium' ? 'bg-yellow-500' : 'bg-green-500';
  const severityText = result.severity.toLowerCase() === 'high' ? 'text-red-400' : result.severity.toLowerCase() === 'medium' ? 'text-yellow-400' : 'text-green-400';

  if (!result.isAnomaly) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><CheckCircle className="text-green-500"/> No Anomaly Detected</CardTitle>
          <CardDescription>The analyzed metric is within normal operational parameters.</CardDescription>
        </CardHeader>
      </Card>
    )
  }
  
  return (
    <Card className="border-l-4 border-destructive">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2"><AlertTriangle className="text-destructive" /> Anomaly Detected</CardTitle>
        <CardDescription>AI analysis of the metric deviation.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-between items-center">
            <h3 className="font-semibold">Severity</h3>
            <Badge className={`${severityColor}/20 ${severityText} border-none capitalize`}>
              {result.severity}
            </Badge>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold flex items-center gap-2"><Lightbulb /> Predicted Root Cause</h3>
          <p className="text-muted-foreground p-3 bg-muted rounded-md">{result.predictedRootCause}</p>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold">Suggested Remediation</h3>
          <p className="text-muted-foreground">{result.suggestedRemediation}</p>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold flex items-center gap-2"><TrendingUp/> Impact Assessment</h3>
          <p className="text-muted-foreground">{result.impactAssessment}</p>
        </div>
        
        <div className="pt-4">
            <Button className="w-full">Auto-remediate</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function AnomalyDetectionPage() {
  const [state, formAction, isPending] = useActionState(runAnomalyDetection, null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      serviceName: 'payment-processing-api',
      metricName: 'Request latency (P95)',
      currentValue: 847,
      baselineValue: 340,
      deviationPercentage: 149,
      trend: 'increasing',
    },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Intelligent Anomaly Detection"
        description="Detect and diagnose anomalies in your infrastructure metrics with AI-powered analysis."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Metric Analysis</CardTitle>
            <CardDescription>Input the metric data you want to analyze for anomalies.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-4">
                <FormField control={form.control} name="serviceName" render={({ field }) => (
                  <FormItem><FormLabel>Service Name</FormLabel><FormControl><Input placeholder="e.g., payment-api" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="metricName" render={({ field }) => (
                  <FormItem><FormLabel>Metric Name</FormLabel><FormControl><Input placeholder="e.g., CPU utilization" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="currentValue" render={({ field }) => (
                    <FormItem><FormLabel>Current Value</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="baselineValue" render={({ field }) => (
                    <FormItem><FormLabel>Baseline Value</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="deviationPercentage" render={({ field }) => (
                    <FormItem><FormLabel>Deviation (%)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="trend" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Trend</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select trend" /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="increasing">Increasing</SelectItem>
                          <SelectItem value="decreasing">Decreasing</SelectItem>
                          <SelectItem value="stable">Stable</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <Button type="submit" disabled={isPending} className="w-full">
                  {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Analyze Metric
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div>
          {isPending && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Detecting Anomalies...</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          )}
          {state && <AnomalyResult result={state} />}
        </div>
      </div>
    </div>
  );
}

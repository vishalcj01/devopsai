'use client';

import { useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { runPredictiveAnalysis } from '@/app/actions';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, ShieldAlert, ShieldCheck, Thermometer } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import type { AnalyzeDeploymentOutput } from '@/ai/flows/predictive-deployment-analysis';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  serviceName: z.string().min(1, 'Service name is required.'),
  version: z.string().min(1, 'Version is required.'),
  environment: z.string().min(1, 'Environment is required.'),
});

function AnalysisResult({ result }: { result: AnalyzeDeploymentOutput }) {
  const riskColor = result.riskScore > 7 ? 'bg-red-500' : result.riskScore > 4 ? 'bg-yellow-500' : 'bg-green-500';
  const riskLabel = result.riskScore > 7 ? 'High' : result.riskScore > 4 ? 'Medium' : 'Low';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <ShieldCheck /> Analysis Complete
        </CardTitle>
        <CardDescription>AI-powered risk assessment for your deployment.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold">Deployment Risk Score</h3>
            <Badge variant={result.riskScore > 7 ? 'destructive' : 'secondary'}>{riskLabel} Risk</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Thermometer className="h-6 w-6 text-muted-foreground" />
            <Progress value={result.riskScore * 10} className="w-full [&>*]:bg-transparent" indicatorClassName={riskColor} />
            <span className="font-bold text-lg">{result.riskScore.toFixed(1)}/10</span>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold">Risk Factors Detected</h3>
          {result.riskFactors.map((factor, index) => (
            <div key={index} className="border-l-4 border-destructive p-4 bg-muted/50 rounded-r-lg">
              <p className="font-semibold flex items-center gap-2"><ShieldAlert className="h-5 w-5 text-destructive" /> {factor.factor}</p>
              <p className="text-muted-foreground text-sm mt-1 pl-7"><strong>Recommendation:</strong> {factor.recommendation}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold">Optimal Deployment Window</h3>
          <p className="text-primary font-mono">{result.optimalDeploymentWindow}</p>
        </div>

        <div className="text-sm text-muted-foreground">
          Confidence: <span className="font-semibold text-foreground">{result.confidence}%</span>
        </div>
        
        <div className="flex gap-2 pt-4">
            <Button>Schedule Auto-Deployment</Button>
            <Button variant="outline">Proceed with Monitoring</Button>
            <Button variant="ghost">Run Pre-flight Checks</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PredictiveAnalysisPage() {
  const [state, formAction, isPending] = useActionState(runPredictiveAnalysis, null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { serviceName: 'user-auth-service', version: 'v3.1.2', environment: 'staging' },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Predictive Deployment Analysis"
        description="Should I deploy now? Ask InfraPilot to analyze potential risks before you proceed."
      />
      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Deployment Details</CardTitle>
            <CardDescription>Provide the details of the deployment you want to analyze.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-4">
                <FormField
                  control={form.control}
                  name="serviceName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., user-auth-service" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="version"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Version / Tag</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., v3.1.2 or latest" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="environment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Environment</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., staging, production" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isPending} className="w-full">
                  {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Analyze Deployment
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div>
          {isPending && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Analyzing...</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          )}
          {state && <AnalysisResult result={state} />}
        </div>
      </div>
    </div>
  );
}

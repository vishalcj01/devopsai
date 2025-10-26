'use client';

import { useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { runCostOptimization } from '@/app/actions';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, TrendingUp, CircleDollarSign, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { CostOptimizationRecommendationsOutput } from '@/ai/flows/cost-optimization-recommendations';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  monthlyCloudCost: z.coerce.number().positive('Must be a positive number.'),
  trend: z.string().min(1, 'Trend is required.'),
  cloudProvider: z.string().optional(),
});

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

function OptimizationResult({ result }: { result: CostOptimizationRecommendationsOutput }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="font-headline flex items-center gap-2"><CircleDollarSign /> Cost Savings Report</CardTitle>
            <CardDescription>Total potential savings: <span className="text-primary font-bold">{formatCurrency(result.totalPotentialSavings)}/month ({result.savingsPercentage.toFixed(1)}%)</span></CardDescription>
          </div>
          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
            {formatCurrency(result.totalPotentialSavings)} SAVED
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Resource</TableHead>
              <TableHead>Recommendation</TableHead>
              <TableHead className="text-right">Savings</TableHead>
              <TableHead className="text-center">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {result.opportunities.map((opp, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="font-medium">{opp.type}</div>
                  <div className="text-sm text-muted-foreground font-code">{opp.resource}</div>
                </TableCell>
                <TableCell className="max-w-xs">{opp.recommendation}</TableCell>
                <TableCell className="text-right font-medium text-green-400">{formatCurrency(opp.potentialSavings)}</TableCell>
                <TableCell className="text-center">
                  <Button size="sm" variant="outline">
                    <Check className="mr-2 h-4 w-4" /> Auto-apply
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export default function CostOptimizationPage() {
  const [state, formAction, isPending] = useActionState(runCostOptimization, null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { monthlyCloudCost: 47234, trend: '↑ 23% vs. last month', cloudProvider: 'AWS' },
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Cost Optimization Advisor"
        description="Analyze your cloud spending and get actionable, AI-powered recommendations to reduce costs."
      />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="font-headline">Cloud Cost Input</CardTitle>
            <CardDescription>Provide your latest cloud cost data.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form action={formAction} className="space-y-4">
                <FormField control={form.control} name="monthlyCloudCost" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Monthly Cloud Cost (USD)</FormLabel>
                    <FormControl><Input type="number" placeholder="e.g., 50000" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="trend" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cost Trend</FormLabel>
                    <FormControl><Input placeholder="e.g., ↑ 15% vs. last month" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="cloudProvider" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cloud Provider (Optional)</FormLabel>
                    <FormControl><Input placeholder="e.g., AWS, GCP, Azure" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" disabled={isPending} className="w-full">
                  {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Generate Recommendations
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          {isPending && (
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Analyzing Costs...</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          )}
          {state && <OptimizationResult result={state} />}
        </div>
      </div>
    </div>
  );
}

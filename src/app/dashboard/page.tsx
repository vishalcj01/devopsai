import { PageHeader } from "@/components/page-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, BotMessageSquare, CircleDollarSign, HeartPulse, ShieldCheck, Siren } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const features = [
  {
    icon: BotMessageSquare,
    title: "Conversational Control",
    description: "Issue commands in plain English. Deploy, rollback, and query your infrastructure effortlessly.",
    href: "/dashboard/conversational-control",
  },
  {
    icon: ShieldCheck,
    title: "Predictive Deployment Analysis",
    description: "Forecast deployment risks with AI. Avoid outages before they happen.",
    href: "/dashboard/predictive-analysis",
  },
  {
    icon: HeartPulse,
    title: "Automated Incident Remediation",
    description: "Let AI handle incidents. Reduce MTTR with automated playbooks.",
    href: "/dashboard/incident-remediation",
  },
  {
    icon: CircleDollarSign,
    title: "Cost Optimization Advisor",
    description: "Discover and apply cloud cost savings with intelligent recommendations.",
    href: "/dashboard/cost-optimization",
  },
  {
    icon: Siren,
    title: "Intelligent Anomaly Detection",
    description: "Proactively detect and diagnose anomalies in your system metrics.",
    href: "/dashboard/anomaly-detection",
  },
];

const kpiData = [
  { name: 'MTTR', "Manual": 45, "InfraPilot": 8, unit: 'min' },
  { name: 'Change Failure Rate', "Manual": 15, "InfraPilot": 3, unit: '%' },
  { name: 'Incidents Avoided', "Manual": 0, "InfraPilot": 85, unit: '%' },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Welcome to InfraPilot"
        description="Your AI Co-Pilot for Infrastructure Operations. Select a tool to get started."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Performance KPIs</CardTitle>
            <CardDescription>Manual vs. InfraPilot-Powered Operations</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={kpiData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}/>
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`}/>
                <Tooltip
                  cursor={{ fill: 'hsl(var(--muted))' }}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: 'var(--radius)',
                  }}
                  labelStyle={{
                    color: 'hsl(var(--foreground))',
                    fontWeight: 'bold'
                  }}
                />
                <Legend iconSize={10} wrapperStyle={{fontSize: "12px"}}/>
                <Bar dataKey="Manual" fill="hsl(var(--secondary-foreground))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="InfraPilot" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start gap-4">
                <feature.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                  <CardDescription className="mt-1">{feature.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              <Button asChild variant="secondary" className="w-full">
                <Link href={feature.href}>
                  Launch Tool <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

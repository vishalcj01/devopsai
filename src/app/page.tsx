import Link from "next/link";
import {
  ArrowRight,
  BotMessageSquare,
  CheckCircle2,
  CircleDollarSign,
  HeartPulse,
  ShieldCheck,
  Siren,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Logo } from "@/components/logo";

const NETWORK_TIME_URL = "https://worldtimeapi.org/api/timezone/Etc/UTC";

async function getNetworkDate() {
  try {
    const response = await fetch(NETWORK_TIME_URL, {
      next: { revalidate: 3600 },
    });
    if (!response.ok) {
      throw new Error("Failed to fetch network time");
    }
    const data = (await response.json()) as { datetime?: string };
    if (!data?.datetime) {
      throw new Error("Network time missing");
    }
    return new Date(data.datetime);
  } catch {
    return new Date();
  }
}

const capabilities = [
  {
    icon: <BotMessageSquare className="h-7 w-7 text-primary" />,
    title: "Conversational Control",
    description: "Ship changes, query environments, and trigger playbooks from plain language prompts.",
  },
  {
    icon: <ShieldCheck className="h-7 w-7 text-primary" />,
    title: "Predictive Analysis",
    description: "Model deployment risk with anomaly detection, dependency graphs, and blast-radius scoring.",
  },
  {
    icon: <HeartPulse className="h-7 w-7 text-primary" />,
    title: "Auto-Remediation",
    description: "Resolve incidents with guided workflows and automated runbooks tailored to your stack.",
  },
  {
    icon: <CircleDollarSign className="h-7 w-7 text-primary" />,
    title: "Cost Optimization",
    description: "Spot idle spend, right-size services, and enforce budget guardrails with AI nudges.",
  },
  {
    icon: <Siren className="h-7 w-7 text-primary" />,
    title: "Anomaly Detection",
    description: "Detect, diagnose, and alert on emerging issues before they reach customers.",
  },
  {
    icon: <TrendingUp className="h-7 w-7 text-primary" />,
    title: "Performance Intelligence",
    description: "Track latency, SLO drift, and infra health with proactive trend forecasting.",
  },
];

const highlights = [
  "SOC2-ready auditing and access policies",
  "Human-in-the-loop approvals for critical changes",
  "Composable playbooks that mirror your existing processes",
  "Unified view across cloud, on-prem, and Kubernetes",
];

const testimonials = [
  {
    name: "Riley Chen",
    title: "Head of Platform, LumenPay",
    quote:
      "InfraPilot reduced our incident response time by 72% in the first month. The AI summaries are instantly actionable.",
  },
  {
    name: "Jamie Ortega",
    title: "VP Engineering, Orion Logistics",
    quote:
      "We replaced three dashboards with a single command center. The predictive scoring prevented two major outages last quarter.",
  },
  {
    name: "Priya Patel",
    title: "SRE Lead, NorthBridge Health",
    quote:
      "Auto-remediation handled overnight paging and gave our team their weekends back. It feels like hiring a senior SRE overnight.",
  },
];

const pricing = [
  {
    plan: "Launch",
    price: "$399",
    description: "For growing teams shipping weekly.",
    features: ["3 environments", "AI command center", "10 automated runbooks", "Email + Slack alerts"],
  },
  {
    plan: "Scale",
    price: "$899",
    description: "For multi-team organizations.",
    features: ["Unlimited environments", "Risk forecasting", "Custom playbooks", "24/7 monitoring"],
  },
  {
    plan: "Enterprise",
    price: "Custom",
    description: "For regulated or global infrastructure.",
    features: ["Dedicated infra graph", "Private LLM hosting", "SLA + onboarding", "Advanced compliance"],
  },
];

const faqs = [
  {
    question: "How does InfraPilot connect to our infrastructure?",
    answer:
      "Connect via secure API keys, read-only telemetry agents, or existing observability stacks. You can scope permissions per environment and team.",
  },
  {
    question: "Can we approve changes before they run?",
    answer:
      "Yes. Every automated action can require human approval. You decide the guardrails, approvers, and escalation paths.",
  },
  {
    question: "Is this compliant with SOC2 and HIPAA requirements?",
    answer:
      "InfraPilot supports SOC2, HIPAA, and GDPR workflows with audit logs, data residency controls, and secure access policies.",
  },
];

const workflowSteps = [
  {
    title: "Connect signals",
    description: "Ingest telemetry from cloud, CI/CD, and observability stacks. MoltBot builds a live infrastructure map.",
  },
  {
    title: "Predict risk",
    description: "Release intelligence scores every change with dependency and blast radius analysis.",
  },
  {
    title: "Automate response",
    description: "Trigger playbooks and auto-remediation workflows with approvals configured by your team.",
  },
];

const qualityGates = [
  {
    title: "Validation & security",
    items: [
      "Strict input validation with rate limits, audit trails, and XSS-safe rendering.",
      "Role-based access controls with approval gates for high-impact changes.",
      "Continuous compliance checks for SOC2, HIPAA, and GDPR readiness.",
    ],
  },
  {
    title: "Performance & reliability",
    items: [
      "Latency targets tracked with SLO alerts and automated regression checks.",
      "Network fallback logic with cached data and real-time health monitoring.",
      "Automated canary analysis before every production rollout.",
    ],
  },
  {
    title: "Failure handling",
    items: [
      "Safe retries with circuit breakers for flaky dependencies.",
      "Auto-remediation playbooks with human approvals for critical actions.",
      "Real-time incident routing to Slack, PagerDuty, and on-call rotations.",
    ],
  },
];

export default async function LandingPage() {
  const networkDate = await getNetworkDate();
  const formattedNetworkDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(networkDate);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <Logo />
        <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="#capabilities" className="hover:text-foreground transition">Capabilities</Link>
          <Link href="#workflow" className="hover:text-foreground transition">How it works</Link>
          <Link href="#quality-gates" className="hover:text-foreground transition">Quality</Link>
          <Link href="#pricing" className="hover:text-foreground transition">Pricing</Link>
          <Link href="#faq" className="hover:text-foreground transition">FAQ</Link>
        </div>
        <Button asChild size="sm" variant="secondary">
          <Link href="/dashboard">Sign in</Link>
        </Button>
      </header>

      <main className="flex-grow">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
            <div className="mx-auto max-w-3xl text-center">
              <Badge className="mb-5" variant="secondary">
                <Sparkles className="mr-2 h-4 w-4" />
                MoltBot AI operations platform
              </Badge>
              <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
                Run resilient infrastructure with an
                <span className="text-primary"> autonomous MoltBot co-pilot</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                InfraPilot orchestrates deploys, monitors risk, and auto-remediates incidents with MoltBot intelligence so your team can ship confidently.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                <Button asChild size="lg">
                  <Link href="/dashboard">
                    Launch Console <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="#pricing">View Pricing</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
                <span className="rounded-full border px-3 py-1">99.99% uptime guardrails</span>
                <span className="rounded-full border px-3 py-1">SOC2-ready</span>
                <span className="rounded-full border px-3 py-1">No-code runbooks</span>
                <span className="rounded-full border px-3 py-1">Network time verified: {formattedNetworkDate}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/40" id="capabilities">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight">Everything you need to stay ahead</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                Consolidate tooling, automate workflows, and keep engineers focused on building instead of firefighting.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((feature) => (
                <Card key={feature.title} className="bg-background/80 border-muted/60 shadow-sm">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      {feature.icon}
                      <div>
                        <CardTitle className="font-headline text-lg">{feature.title}</CardTitle>
                        <CardDescription className="mt-2 text-sm">
                          {feature.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16" id="workflow">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight">How MoltBot keeps releases safe</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                A clear workflow that keeps your teams in control while the AI handles the heavy lifting.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {workflowSteps.map((step, index) => (
                <Card key={step.title} className="bg-background/80 border-muted/60">
                  <CardHeader>
                    <div className="text-sm font-semibold text-primary">Step {index + 1}</div>
                    <CardTitle className="font-headline mt-2">{step.title}</CardTitle>
                    <CardDescription className="mt-2 text-sm">{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/40" id="quality-gates">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight">Quality gates that prevent bugs</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                Every feature ships with defined acceptance criteria, monitored performance targets, and failure-ready guardrails.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {qualityGates.map((gate) => (
                <Card key={gate.title} className="bg-background/80 border-muted/60">
                  <CardHeader>
                    <CardTitle className="font-headline text-lg">{gate.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid gap-3 text-sm text-muted-foreground">
                      {gate.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
              <div>
                <h2 className="font-headline text-3xl font-bold tracking-tight">Bring clarity to every release</h2>
                <p className="mt-4 text-muted-foreground">
                  InfraPilot builds a live infrastructure graph, links deployments to services, and predicts potential failure points
                  before they reach production.
                </p>
                <div className="mt-6 grid gap-3">
                  {highlights.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
                <Button asChild className="mt-8" variant="secondary">
                  <Link href="/dashboard">Explore the platform</Link>
                </Button>
              </div>
              <Card className="bg-background/70 border-muted/60">
                <CardHeader>
                  <CardTitle className="font-headline">Live Operations Snapshot</CardTitle>
                  <CardDescription>Across all critical services, last 24 hours.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="rounded-lg border border-dashed p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Deployments processed</span>
                      <span className="font-semibold">128</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-muted">
                      <div className="h-2 rounded-full bg-primary" style={{ width: "78%" }} />
                    </div>
                  </div>
                  <div className="rounded-lg border border-dashed p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Incidents auto-resolved</span>
                      <span className="font-semibold">34</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-muted">
                      <div className="h-2 rounded-full bg-primary" style={{ width: "62%" }} />
                    </div>
                  </div>
                  <div className="rounded-lg border border-dashed p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Cost savings identified</span>
                      <span className="font-semibold">$48k</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-muted">
                      <div className="h-2 rounded-full bg-primary" style={{ width: "91%" }} />
                    </div>
                  </div>
                  <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
                    Latest network sync: {formattedNetworkDate} (UTC)
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] items-center">
              <Card className="bg-background/80 border-muted/60">
                <CardHeader>
                  <CardTitle className="font-headline">Impact at a glance</CardTitle>
                  <CardDescription>Measured across early access customers.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
                  <div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Mean time to recovery</span>
                      <span className="font-semibold">-68%</span>
                    </div>
                    <Separator className="my-2" />
                    <p className="text-xs text-muted-foreground">AI playbooks resolve incidents before escalation.</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Deployment success rate</span>
                      <span className="font-semibold">+42%</span>
                    </div>
                    <Separator className="my-2" />
                    <p className="text-xs text-muted-foreground">Risk scoring prevents unstable releases.</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Monthly cloud savings</span>
                      <span className="font-semibold">$52k</span>
                    </div>
                    <Separator className="my-2" />
                    <p className="text-xs text-muted-foreground">Right-size recommendations and idle cleanup.</p>
                  </div>
                </CardContent>
              </Card>
              <div>
                <h2 className="font-headline text-3xl font-bold tracking-tight">Loved by platform teams</h2>
                <p className="mt-4 text-muted-foreground">
                  Teams from fintech to healthcare depend on InfraPilot for reliable releases, clear visibility, and confident
                  automation.
                </p>
                <div className="mt-8 grid gap-4">
                  {testimonials.map((item) => (
                    <Card key={item.name} className="bg-background/80 border-muted/60">
                      <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground">“{item.quote}”</p>
                        <div className="mt-4 text-sm font-semibold">{item.name}</div>
                        <div className="text-xs text-muted-foreground">{item.title}</div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16" id="pricing">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight">Simple pricing that scales</h2>
              <p className="mt-4 text-muted-foreground">
                Start fast, then expand to enterprise-grade controls as your infrastructure grows.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {pricing.map((plan) => (
                <Card key={plan.plan} className="bg-background/80 border-muted/60 flex flex-col">
                  <CardHeader>
                    <CardTitle className="font-headline">{plan.plan}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4 flex-grow">
                    <div className="text-3xl font-semibold">
                      {plan.price}
                      {plan.price !== "Custom" && <span className="text-sm text-muted-foreground"> / month</span>}
                    </div>
                    <ul className="grid gap-2 text-sm text-muted-foreground">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="mt-auto" variant={plan.plan === "Scale" ? "default" : "secondary"}>
                      <Link href="/dashboard">Get started</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/40" id="faq">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-start">
              <div>
                <h2 className="font-headline text-3xl font-bold tracking-tight">Frequently asked questions</h2>
                <p className="mt-4 text-muted-foreground">
                  Get clarity on security, onboarding, and how InfraPilot fits into your existing workflows.
                </p>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="py-10 px-8 text-center">
                <h2 className="font-headline text-3xl font-bold">Ready for stress-free operations?</h2>
                <p className="mt-4 text-primary-foreground/80 max-w-2xl mx-auto">
                  Launch InfraPilot in minutes, connect your monitoring stack, and start automating your infrastructure today.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
                  <Button asChild size="lg" variant="secondary">
                    <Link href="/dashboard">Start free trial</Link>
                  </Button>
                  <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90">
                    <Link href="/dashboard">Book a demo</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="py-10 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} InfraPilot. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

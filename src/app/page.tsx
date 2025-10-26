import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BotMessageSquare, CircleDollarSign, HeartPulse, ShieldCheck, Siren, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";

const features = [
  {
    icon: <BotMessageSquare className="w-8 h-8 text-primary" />,
    title: "Conversational Control",
    description: "Execute infrastructure commands using natural language.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Predictive Analysis",
    description: "Analyze deployment risks before they happen.",
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-primary" />,
    title: "Auto-Remediation",
    description: "Automatically detect and resolve incidents.",
  },
  {
    icon: <CircleDollarSign className="w-8 h-8 text-primary" />,
    title: "Cost Optimization",
    description: "Get AI-powered suggestions to reduce cloud spend.",
  },
  {
    icon: <Siren className="w-8 h-8 text-primary" />,
    title: "Anomaly Detection",
    description: "Proactively monitor and get alerted on anomalies.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Logo />
      </header>
      <main className="flex-grow">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-tight">
              Your AI Co-Pilot for
              <br />
              <span className="text-primary">Infrastructure Operations</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
              InfraPilot understands natural language to automate deployments, predict issues, and self-heal your infrastructure.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24 bg-card/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight">Core Capabilities</h2>
              <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
                A suite of intelligent tools to streamline your DevOps workflow.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="bg-background/70 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      {feature.icon}
                      <CardTitle className="font-headline">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="py-8 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} InfraPilot. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

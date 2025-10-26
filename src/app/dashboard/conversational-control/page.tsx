'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { runNaturalLanguageDeployment } from '@/app/actions';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Bot, User, ChevronsRight, CheckCircle2, ShieldAlert, GitBranch, Server, ArrowDown, ArrowUp } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { NaturalLanguageDeploymentOutput } from '@/ai/flows/natural-language-deployment';
import { Skeleton } from '@/components/ui/skeleton';

type Message = {
  id: number;
  role: 'user' | 'assistant' | 'loading';
  content: string | NaturalLanguageDeploymentOutput;
};

const DeploymentPlan = ({ plan }: { plan: NaturalLanguageDeploymentOutput }) => (
  <div className="space-y-4 text-sm">
    <div className="flex items-center gap-3">
      <CheckCircle2 className="h-5 w-5 text-green-500" />
      <p><strong>Intent:</strong> <span className="font-mono text-primary/90">{plan.intent}</span></p>
    </div>
    <div className="flex items-center gap-3">
      <Server className="h-5 w-5 text-muted-foreground" />
      <p><strong>Service:</strong> <span className="font-semibold">{plan.serviceName}</span></p>
    </div>
    <div className="flex items-center gap-3">
      <GitBranch className="h-5 w-5 text-muted-foreground" />
      <p><strong>Version:</strong> <span className="font-mono">{plan.version}</span></p>
    </div>
    <div className="flex items-center gap-3">
      <p><strong>Environment:</strong> <span className="font-semibold">{plan.environment}</span></p>
    </div>
    {plan.strategy && (
      <div className="flex items-center gap-3">
        <ChevronsRight className="h-5 w-5 text-muted-foreground" />
        <p><strong>Strategy:</strong> <span className="capitalize">{plan.strategy}</span></p>
      </div>
    )}
    <div className="rounded-md border bg-card p-4">
      <div className="flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-yellow-500 mt-0.5" />
        <div>
          <h4 className="font-semibold">Risk Assessment</h4>
          <p className="text-muted-foreground">{plan.riskAssessment}</p>
        </div>
      </div>
    </div>
     <div className="space-y-2">
        <h4 className="font-semibold">Deployment Plan:</h4>
        <pre className="font-code text-xs bg-muted p-4 rounded-md overflow-x-auto whitespace-pre-wrap">{plan.deploymentPlan}</pre>
    </div>
  </div>
);

export default function ConversationalControlPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const [state, formAction, isPending] = useActionState(
    async (previousState: any, formData: FormData) => {
      const command = formData.get('command') as string;
      if (!command) return null;

      setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: command }, { id: Date.now() + 1, role: 'loading', content: '' }]);
      
      const result = await runNaturalLanguageDeployment({ command });
      
      setMessages(prev => {
        const newMessages = prev.filter(m => m.role !== 'loading');
        return [...newMessages, { id: Date.now(), role: 'assistant', content: result }];
      });

      return result;
    },
    null
  );

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <Card className="h-[80vh] flex flex-col">
      <CardHeader>
        <PageHeader
          title="Conversational Infrastructure Control"
          description="Use natural language to manage your infrastructure. Try 'Deploy the payment-service v2.3.1 to production with blue-green strategy'"
        />
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="space-y-6 pr-4">
            {messages.map((message) => (
              <div key={message.id} className={cn('flex items-start gap-4', message.role === 'user' && 'justify-end')}>
                {message.role !== 'user' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback><Bot /></AvatarFallback>
                  </Avatar>
                )}
                <div className={cn(
                  'max-w-xl rounded-lg p-3',
                  message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                )}>
                  {message.role === 'loading' ? (
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-[250px]" />
                      <Skeleton className="h-4 w-[200px]" />
                    </div>
                  ) : typeof message.content === 'string' ? (
                    <p className="text-sm">{message.content}</p>
                  ) : (
                    <DeploymentPlan plan={message.content} />
                  )}
                </div>
                {message.role === 'user' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback><User /></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <form action={formAction} className="flex w-full items-center space-x-2">
          <Input name="command" placeholder="e.g., Deploy service-name v1.2.3 to staging" disabled={isPending} />
          <Button type="submit" disabled={isPending}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}

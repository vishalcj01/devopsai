import { Rocket } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2" aria-label="InfraPilot logo">
      <Rocket className="h-6 w-6 text-primary" />
      <h1 className="font-headline text-xl font-bold tracking-tighter">InfraPilot</h1>
    </div>
  );
}

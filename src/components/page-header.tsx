import type { FC, ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export const PageHeader: FC<PageHeaderProps> = ({ title, description, children }) => (
  <header className="mb-8">
    <h1 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl">{title}</h1>
    <p className="mt-2 max-w-3xl text-muted-foreground">{description}</p>
    {children}
  </header>
);

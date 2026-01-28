// components/HomeMain.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, GitBranch, Flag as Flask, TestTube, ArrowRight } from 'lucide-react';

export default function HomeMain() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-6xl">
            {'Advanced Bioprocess Modeling & Optimization'}
          </h1>
          <p className="mt-6 text-pretty text-lg leading-8 text-muted-foreground">
            {'Streamline your biotechnology workflows with hybrid modeling, real-time monitoring, and intelligent process optimization for upstream and downstream operations.'}
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 pb-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Workflow Builder Card */}
          <Card>
            <CardHeader>
              <GitBranch className="h-8 w-8 text-primary" />
              <CardTitle>{'Workflow Builder'}</CardTitle>
              <CardDescription>
                {'Design and execute complex bioprocess workflows visually'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" className="w-full">
                <Link href="/workflows">
                  {'Learn more'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Hybrid Modeling Card */}
          <Card>
            <CardHeader>
              <Flask className="h-8 w-8 text-primary" />
              <CardTitle>{'Hybrid Modeling'}</CardTitle>
              <CardDescription>
                {'Combine mechanistic and data-driven approaches for accurate predictions'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" className="w-full">
                <Link href="/models">
                  {'Learn more'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* DOE & Experiments Card */}
          <Card>
            <CardHeader>
              <TestTube className="h-8 w-8 text-primary" />
              <CardTitle>{'DOE & Experiments'}</CardTitle>
              <CardDescription>
                {'Design and analyze experiments with statistical rigor'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" className="w-full">
                <Link href="/experiments">
                  {'Learn more'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Real-time Monitoring Card */}
          <Card>
            <CardHeader>
              <Activity className="h-8 w-8 text-primary" />
              <CardTitle>{'Real-time Monitoring'}</CardTitle>
              <CardDescription>
                {'Track CHO, chromatography, and TFF processes live'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" className="w-full">
                <Link href="/dashboard">
                  {'Learn more'}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}

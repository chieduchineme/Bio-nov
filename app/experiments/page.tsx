'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, TestTube } from 'lucide-react';
import { formatDate } from '@/utils/formatters';
import { COLORS } from '@/utils/constants';
import { mockExperiments } from '@/lib/mock-data';

export default function ExperimentsPage() {
  const experiments = mockExperiments;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{'Experiments'}</h1>
          <p className="text-muted-foreground">
            {'Design and analyze bioprocess experiments'}
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          {'New Experiment'}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {experiments.map((experiment) => (
          <Link key={experiment.id} href={`/experiments/${experiment.id}`}>
            <Card className="h-full transition-all hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <TestTube className="h-5 w-5 text-primary" />
                  </div>
                  <Badge
                    variant="outline"
                    style={{
                      borderColor: COLORS.STATUS[experiment.status],
                      color: COLORS.STATUS[experiment.status],
                    }}
                  >
                    {experiment.status}
                  </Badge>
                </div>
                <CardTitle className="mt-4">{experiment.name}</CardTitle>
                <CardDescription>{experiment.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{'Type'}</span>
                    <Badge variant="secondary">{experiment.type.toUpperCase()}</Badge>
                  </div>
                  <div className="text-sm">
                    <div className="text-muted-foreground">{'Objective'}</div>
                    <div className="mt-1 font-medium">{experiment.objective}</div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{'Start Date'}</span>
                    <span className="font-medium">{formatDate(experiment.startDate)}</span>
                  </div>
                  {experiment.endDate && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{'End Date'}</span>
                      <span className="font-medium">{formatDate(experiment.endDate)}</span>
                    </div>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-1">
                  {experiment.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

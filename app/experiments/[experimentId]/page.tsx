'use client';

import { use } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockExperiments } from '@/lib/mock-data';
import { formatDate } from '@/utils/formatters';
import { COLORS } from '@/utils/constants';

interface ExperimentDetailPageProps {
  params: Promise<{ experimentId: string }>;
}

export default function ExperimentDetailPage({ params }: ExperimentDetailPageProps) {
  const { experimentId } = use(params);
  const experiment = mockExperiments.find((e) => e.id === experimentId);

  if (!experiment) {
    return <div>{'Experiment not found'}</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold">{experiment.name}</h1>
          <Badge
            variant="outline"
            style={{
              borderColor: COLORS.STATUS[experiment.status],
              color: COLORS.STATUS[experiment.status],
            }}
          >
            {experiment.status}
          </Badge>
          <Badge variant="secondary">{experiment.type.toUpperCase()}</Badge>
        </div>
        <p className="mt-2 text-muted-foreground">{experiment.description}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>{'Experiment Info'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{'Type'}</span>
              <span className="font-medium">{experiment.type.toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{'Status'}</span>
              <span className="font-medium">{experiment.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{'Start Date'}</span>
              <span className="font-medium">{formatDate(experiment.startDate)}</span>
            </div>
            {experiment.endDate && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">{'End Date'}</span>
                <span className="font-medium">{formatDate(experiment.endDate)}</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{'Objective'}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{experiment.objective}</p>
            {experiment.hypothesis && (
              <div className="mt-4">
                <div className="text-sm font-medium">{'Hypothesis'}</div>
                <p className="mt-1 text-sm text-muted-foreground">{experiment.hypothesis}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{'Experiment Runs'}</CardTitle>
          <CardDescription>{'Experimental data and results'}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {experiment.runs.length === 0
              ? 'No experimental runs yet'
              : `${experiment.runs.length} runs recorded`}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

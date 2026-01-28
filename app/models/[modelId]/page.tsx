'use client';

import { use } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import { mockModels } from '@/lib/mock-data';
import { formatNumber } from '@/utils/formatters';
import { COLORS } from '@/utils/constants';

interface ModelDetailPageProps {
  params: Promise<{ modelId: string }>;
}

export default function ModelDetailPage({ params }: ModelDetailPageProps) {
  const { modelId } = use(params);
  const model = mockModels.find((m) => m.id === modelId);

  if (!model) {
    return <div>{'Model not found'}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{model.name}</h1>
            <Badge
              variant="outline"
              style={{
                borderColor: COLORS.STATUS[model.status],
                color: COLORS.STATUS[model.status],
              }}
            >
              {model.status}
            </Badge>
            <Badge variant="secondary">{model.type}</Badge>
          </div>
          <p className="mt-2 text-muted-foreground">{model.description}</p>
        </div>
        <Button>
          <Play className="mr-2 h-4 w-4" />
          {'Run Simulation'}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>{'Model Info'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{'Version'}</span>
              <span className="font-medium">{model.version}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{'Type'}</span>
              <span className="font-medium">{model.type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{'Status'}</span>
              <span className="font-medium">{model.status}</span>
            </div>
          </CardContent>
        </Card>

        {model.validationMetrics && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>{'Validation Metrics'}</CardTitle>
              <CardDescription>{'Model performance indicators'}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div>
                  <div className="text-2xl font-bold">{formatNumber(model.validationMetrics.r2, 3)}</div>
                  <div className="text-xs text-muted-foreground">{'R² Score'}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{formatNumber(model.validationMetrics.rmse, 3)}</div>
                  <div className="text-xs text-muted-foreground">{'RMSE'}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{formatNumber(model.validationMetrics.mae, 3)}</div>
                  <div className="text-xs text-muted-foreground">{'MAE'}</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{formatNumber(model.validationMetrics.mape, 1)}%</div>
                  <div className="text-xs text-muted-foreground">{'MAPE'}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{'Model Inputs'}</CardTitle>
            <CardDescription>{'Configure simulation parameters'}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {'Input configuration panel would appear here'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{'Recent Simulations'}</CardTitle>
            <CardDescription>{'History of model executions'}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {'Simulation history would appear here'}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

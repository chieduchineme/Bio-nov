'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ProcessParameters, ProcessMetrics } from '@/types/bioprocess';
import { formatNumber } from '@/utils/formatters';

interface DownstreamPanelProps {
  parameters: ProcessParameters;
  metrics: ProcessMetrics;
}

export function DownstreamPanel({ parameters, metrics }: DownstreamPanelProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{'Downstream Parameters'}</CardTitle>
          <CardDescription>{'Purification process conditions'}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="text-sm text-muted-foreground">{'Buffer Composition'}</div>
              <div className="text-lg font-medium">{parameters.bufferComposition || 'N/A'}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'Flow Rate'}</div>
              <div className="text-2xl font-bold">{formatNumber(parameters.flowRate || 0, 1)} mL/min</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'Column Volume'}</div>
              <div className="text-2xl font-bold">{formatNumber(parameters.columnVolume || 0, 1)} mL</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{'Purification Metrics'}</CardTitle>
          <CardDescription>{'Product quality indicators'}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-sm text-muted-foreground">{'Yield'}</div>
              <div className="text-2xl font-bold text-chart-4">{formatNumber(metrics.yield, 1)}%</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'Purity'}</div>
              <div className="text-2xl font-bold text-chart-4">{formatNumber(metrics.purity, 2)}%</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'Impurity Level'}</div>
              <div className="text-2xl font-bold">{formatNumber(metrics.impurityLevel, 2)}%</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'HCP'}</div>
              <div className="text-2xl font-bold">{formatNumber(metrics.hostCellProtein || 0, 0)} ppm</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

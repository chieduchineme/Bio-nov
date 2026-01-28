'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { ProcessParameters, ProcessMetrics } from '@/types/bioprocess';
import { formatNumber } from '@/utils/formatters';

interface UpstreamPanelProps {
  parameters: ProcessParameters;
  metrics: ProcessMetrics;
}

export function UpstreamPanel({ parameters, metrics }: UpstreamPanelProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{'Upstream Parameters'}</CardTitle>
          <CardDescription>{'Cell culture process conditions'}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="text-sm text-muted-foreground">{'Temperature'}</div>
              <div className="text-2xl font-bold">{formatNumber(parameters.temperature || 0, 1)}°C</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'pH'}</div>
              <div className="text-2xl font-bold">{formatNumber(parameters.pH || 0, 2)}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'Dissolved Oxygen'}</div>
              <div className="text-2xl font-bold">{formatNumber(parameters.dissolvedOxygen || 0, 1)}%</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'Agitation Speed'}</div>
              <div className="text-2xl font-bold">{formatNumber(parameters.agitationSpeed || 0, 0)} RPM</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'Feed Rate'}</div>
              <div className="text-2xl font-bold">{formatNumber(parameters.feedRate || 0, 2)} mL/h</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'Glucose Conc.'}</div>
              <div className="text-2xl font-bold">{formatNumber(parameters.glucoseConcentration || 0, 1)} g/L</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{'Cell Culture Metrics'}</CardTitle>
          <CardDescription>{'Real-time monitoring data'}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-sm text-muted-foreground">{'Viability'}</div>
              <div className="text-2xl font-bold text-chart-4">{formatNumber(metrics.viability, 1)}%</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'VCD'}</div>
              <div className="text-2xl font-bold">{(metrics.viableCellDensity / 1e6).toFixed(1)}M cells/mL</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'TCD'}</div>
              <div className="text-2xl font-bold">{(metrics.totalCellDensity / 1e6).toFixed(1)}M cells/mL</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">{'Protein Conc.'}</div>
              <div className="text-2xl font-bold">{formatNumber(metrics.proteinConcentration, 2)} g/L</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

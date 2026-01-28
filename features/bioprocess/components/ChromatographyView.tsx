'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ProcessParameters } from '@/types/bioprocess';

interface ChromatographyViewProps {
  parameters: ProcessParameters;
}

export function ChromatographyView({ parameters }: ChromatographyViewProps) {
  const chromatographyTypes = {
    affinity: 'Affinity Chromatography',
    'ion-exchange': 'Ion Exchange Chromatography',
    'size-exclusion': 'Size Exclusion Chromatography',
    hydrophobic: 'Hydrophobic Interaction Chromatography',
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{'Chromatography Configuration'}</CardTitle>
        <CardDescription>{'Separation and purification setup'}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <div className="text-sm text-muted-foreground">{'Chromatography Type'}</div>
            <Badge variant="secondary" className="mt-1">
              {parameters.chromatographyType
                ? chromatographyTypes[parameters.chromatographyType]
                : 'Not specified'}
            </Badge>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">{'Resin Type'}</div>
            <div className="mt-1 font-medium">{parameters.resinType || 'N/A'}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">{'Loading Capacity'}</div>
            <div className="mt-1 text-xl font-bold">
              {parameters.loadingCapacity ? `${parameters.loadingCapacity} mg/mL` : 'N/A'}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">{'Elution Gradient'}</div>
            <div className="mt-1 font-medium">{parameters.elutionGradient || 'N/A'}</div>
          </div>
        </div>

        <div className="rounded-lg border border-border p-4">
          <h4 className="mb-2 text-sm font-medium">{'Process Flow'}</h4>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="rounded bg-primary/10 px-2 py-1">{'Equilibration'}</span>
            <span>{'→'}</span>
            <span className="rounded bg-primary/10 px-2 py-1">{'Loading'}</span>
            <span>{'→'}</span>
            <span className="rounded bg-primary/10 px-2 py-1">{'Wash'}</span>
            <span>{'→'}</span>
            <span className="rounded bg-primary/10 px-2 py-1">{'Elution'}</span>
            <span>{'→'}</span>
            <span className="rounded bg-primary/10 px-2 py-1">{'Regeneration'}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

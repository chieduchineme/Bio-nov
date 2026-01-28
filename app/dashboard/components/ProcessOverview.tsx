'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { BioprocessRun } from '@/types/bioprocess';
import { formatDateTime, formatNumber } from '@/utils/formatters';
import { cn } from '@/lib/utils';
import { COLORS } from '@/utils/constants';
import Link from 'next/link';

interface ProcessOverviewProps {
  runs: BioprocessRun[];
}

function getStatusColor(status: string) {
  return COLORS.STATUS[status as keyof typeof COLORS.STATUS] || COLORS.STATUS.idle;
}

function getStageColor(stage: string) {
  return COLORS.PROCESS_STAGE[stage as keyof typeof COLORS.PROCESS_STAGE] || '#6B7280';
}

export function ProcessOverview({ runs }: ProcessOverviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{'Active Bioprocess Runs'}</CardTitle>
        <CardDescription>{'Real-time monitoring of current production batches'}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {runs.map((run) => {
            const yieldProgress = (run.currentYield / run.targetYield) * 100;
            const isOnTrack = yieldProgress >= 80;

            return (
              <Link
                key={run.id}
                href={`/process/${run.id}`}
                className="block rounded-lg border border-border p-4 transition-colors hover:bg-accent"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{run.name}</h4>
                      <Badge
                        variant="outline"
                        style={{
                          borderColor: getStatusColor(run.status),
                          color: getStatusColor(run.status),
                        }}
                      >
                        {run.status}
                      </Badge>
                      <Badge
                        variant="outline"
                        style={{
                          borderColor: getStageColor(run.stage),
                          color: getStageColor(run.stage),
                        }}
                      >
                        {run.stage}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {run.batchId} • {run.cellLine} • {run.targetProtein}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={cn(
                      'text-sm font-medium',
                      isOnTrack ? 'text-chart-4' : 'text-amber-500'
                    )}>
                      {formatNumber(run.currentYield, 2)} / {formatNumber(run.targetYield, 2)} g/L
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatNumber(yieldProgress, 0)}% of target
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <Progress value={yieldProgress} className="h-2" />
                </div>

                <div className="mt-3 grid grid-cols-4 gap-4 text-xs">
                  <div>
                    <div className="text-muted-foreground">{'Viability'}</div>
                    <div className="font-medium">{formatNumber(run.metrics.viability, 1)}%</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">{'Purity'}</div>
                    <div className="font-medium">{formatNumber(run.metrics.purity, 1)}%</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">{'pH'}</div>
                    <div className="font-medium">{formatNumber(run.parameters.pH || 0, 1)}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">{'Temp'}</div>
                    <div className="font-medium">{formatNumber(run.parameters.temperature || 0, 1)}°C</div>
                  </div>
                </div>

                <div className="mt-2 text-xs text-muted-foreground">
                  {'Started: '}{formatDateTime(run.startDate)}
                </div>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

'use client';

import React from "react"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, TrendingUp, TrendingDown, Target, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DashboardKPIs } from '@/lib/mock-data';
import { formatNumber, formatPercentage } from '@/utils/formatters';

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

function KPICard({ title, value, change, icon }: KPICardProps) {
  const isPositive = change >= 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className={cn(
          'flex items-center gap-1 text-xs',
          isPositive ? 'text-chart-4' : 'text-destructive'
        )}>
          {isPositive ? (
            <TrendingUp className="h-3 w-3" />
          ) : (
            <TrendingDown className="h-3 w-3" />
          )}
          <span>{formatPercentage(Math.abs(change) / 100, 1)} from last month</span>
        </div>
      </CardContent>
    </Card>
  );
}

interface KPIGridProps {
  kpis: DashboardKPIs;
}

export function KPIGrid({ kpis }: KPIGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <KPICard
        title="Active Processes"
        value={kpis.activeProcesses.toString()}
        change={kpis.activeProcessesChange}
        icon={<Activity className="h-4 w-4" />}
      />
      <KPICard
        title="Average Yield"
        value={`${formatNumber(kpis.averageYield, 1)}%`}
        change={kpis.averageYieldChange}
        icon={<Target className="h-4 w-4" />}
      />
      <KPICard
        title="Success Rate"
        value={`${formatNumber(kpis.successRate, 1)}%`}
        change={kpis.successRateChange}
        icon={<TrendingUp className="h-4 w-4" />}
      />
      <KPICard
        title="Total Batches"
        value={kpis.totalBatches.toString()}
        change={kpis.totalBatchesChange}
        icon={<Package className="h-4 w-4" />}
      />
    </div>
  );
}

'use client';

import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ProcessYieldChartProps {
  title: string;
  description?: string;
  data: Array<{ name: string; yield: number; target: number }>;
  height?: number;
}

export function ProcessYieldChart({ title, description, data, height = 300 }: ProcessYieldChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="name" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px',
              }}
            />
            <Legend />
            <Bar dataKey="yield" fill="#10b981" name="Actual Yield" />
            <Bar dataKey="target" fill="#3b82f6" name="Target Yield" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

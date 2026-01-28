'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface HeatmapChartProps {
  title: string;
  description?: string;
  data: number[][];
  xLabels: string[];
  yLabels: string[];
  colorScale?: [string, string];
}

export function HeatmapChart({
  title,
  description,
  data,
  xLabels,
  yLabels,
  colorScale = ['#3b82f6', '#ef4444'],
}: HeatmapChartProps) {
  const max = Math.max(...data.flat());
  const min = Math.min(...data.flat());

  const getColor = (value: number) => {
    const normalized = (value - min) / (max - min);
    return `hsl(${220 - normalized * 80}, 70%, ${70 - normalized * 40}%)`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            <div className="flex">
              <div className="w-20" />
              {xLabels.map((label, i) => (
                <div key={i} className="w-16 text-center text-xs">
                  {label}
                </div>
              ))}
            </div>
            {data.map((row, i) => (
              <div key={i} className="flex items-center">
                <div className="w-20 text-xs">{yLabels[i]}</div>
                {row.map((value, j) => (
                  <div
                    key={j}
                    className="flex h-16 w-16 items-center justify-center text-xs font-medium"
                    style={{ backgroundColor: getColor(value) }}
                  >
                    {value.toFixed(2)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

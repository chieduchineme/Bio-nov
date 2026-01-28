'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import type { WorkflowNode } from '@/types/workflow';
import { cn } from '@/lib/utils';

interface StepNodeProps {
  node: WorkflowNode;
  isSelected: boolean;
  onClick: () => void;
}

const nodeTypeColors: Record<string, string> = {
  upstream: 'bg-purple-500/10 text-purple-500',
  downstream: 'bg-cyan-500/10 text-cyan-500',
  chromatography: 'bg-green-500/10 text-green-500',
  tff: 'bg-blue-500/10 text-blue-500',
  analysis: 'bg-orange-500/10 text-orange-500',
  decision: 'bg-yellow-500/10 text-yellow-500',
  'data-input': 'bg-gray-500/10 text-gray-500',
  'data-output': 'bg-pink-500/10 text-pink-500',
};

export function StepNode({ node, isSelected, onClick }: StepNodeProps) {
  const colorClass = nodeTypeColors[node.type] || 'bg-gray-500/10 text-gray-500';

  return (
    <Card
      className={cn(
        'w-[180px] cursor-pointer border-2 transition-all',
        isSelected
          ? 'border-primary shadow-lg ring-2 ring-primary/20'
          : 'border-border hover:border-primary/50 hover:shadow-md'
      )}
      onClick={onClick}
    >
      <CardHeader className="p-3 pb-2">
        <div className="flex items-center gap-2">
          <div className={cn('flex h-7 w-7 items-center justify-center rounded text-xs font-bold', colorClass)}>
            {node.type[0].toUpperCase()}
          </div>
          <div className="flex-1 truncate text-sm font-semibold">{node.name}</div>
        </div>
      </CardHeader>
      <CardContent className="p-3 pt-0">
        <div className="text-xs text-muted-foreground">{node.type}</div>
        {node.inputs.length > 0 && (
          <div className="mt-2 text-xs text-muted-foreground">
            {node.inputs.length} input{node.inputs.length !== 1 && 's'}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

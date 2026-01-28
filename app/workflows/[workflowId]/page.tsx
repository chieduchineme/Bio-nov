'use client';

import { use, useEffect } from 'react';
import { useWorkflow } from '@/features/workflows/hooks/useWorkflow';
import { useWorkflowStore } from '@/store/workflow.store';
import { WorkflowCanvas } from './components/WorkflowCanvas';
import { WorkflowToolbar } from './components/WorkflowToolbar';
import { Loader } from '@/components/feedback/Loader';
import { ErrorState } from '@/components/feedback/ErrorState';
import { Badge } from '@/components/ui/badge';
import { COLORS } from '@/utils/constants';

interface WorkflowDetailPageProps {
  params: Promise<{ workflowId: string }>;
}

export default function WorkflowDetailPage({ params }: WorkflowDetailPageProps) {
  const { workflowId } = use(params);
  const { workflow, isLoading, error, update, execute, isUpdating, isExecuting } = useWorkflow(workflowId);
  const { setNodes, setEdges, nodes, edges, markClean } = useWorkflowStore();

  useEffect(() => {
    if (workflow) {
      setNodes(workflow.nodes);
      setEdges(workflow.edges);
      markClean();
    }
  }, [workflow, setNodes, setEdges, markClean]);

  const handleSave = async () => {
    try {
      await update({
        nodes,
        edges,
      });
      markClean();
    } catch (err) {
      console.error('[novasign] Failed to save workflow:', err);
    }
  };

  const handleExecute = async () => {
    try {
      await execute({});
    } catch (err) {
      console.error('[novasign] Failed to execute workflow:', err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[600px] items-center justify-center">
        <Loader size="lg" text="Loading workflow..." />
      </div>
    );
  }

  if (error || !workflow) {
    return (
      <div className="flex h-[600px] items-center justify-center">
        <ErrorState
          message="Failed to load workflow. Please try again."
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{workflow.name}</h1>
            <Badge
              variant="outline"
              style={{
                borderColor: COLORS.STATUS[workflow.status],
                color: COLORS.STATUS[workflow.status],
              }}
            >
              {workflow.status}
            </Badge>
          </div>
          <p className="mt-1 text-muted-foreground">{workflow.description}</p>
          <div className="mt-2 flex gap-2">
            {workflow.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden rounded-lg border border-border">
        <WorkflowToolbar
          workflowId={workflowId}
          onSave={handleSave}
          onExecute={handleExecute}
          isSaving={isUpdating}
          isExecuting={isExecuting}
        />
        <div className="h-[calc(100%-49px)] p-4">
          <WorkflowCanvas workflowId={workflowId} />
        </div>
      </div>
    </div>
  );
}

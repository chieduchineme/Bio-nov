'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { workflowService } from '@/services/workflow.service';
import { QUERY_KEYS } from '@/utils/constants';
import type { Workflow } from '@/types/workflow';

/**
 * Custom hook that manages all server state
 * related to a single workflow.
 */
export function useWorkflow(id: string) {
  // Access the shared React Query cache
  const queryClient = useQueryClient();

  /**
   * useQuery:
   * Declaratively fetches workflow data
   * and keeps it cached and synchronized.
   */
  const workflowQuery = useQuery({
    queryKey: [QUERY_KEYS.WORKFLOW, id], // Unique cache identity
    queryFn: () => workflowService.getWorkflowById(id),
    enabled: !!id, // Only run when an ID exists
  });

  /**
   * useMutation:
   * Represents an action that changes server data.
   */
  const updateMutation = useMutation({
    mutationFn: (data: Partial<Workflow>) =>
      workflowService.updateWorkflow(id, data),

    // Synchronize cache after a successful update
    onSuccess: (updatedWorkflow) => {
      queryClient.setQueryData(
        [QUERY_KEYS.WORKFLOW, id],
        updatedWorkflow
      );

      // Invalidate related queries so lists refresh
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.WORKFLOWS],
      });
    },
  });

  /**
   * Another mutation for executing workflows.
   * Execution is a side effect, not cached data.
   */
  const executeMutation = useMutation({
    mutationFn: (inputs: Record<string, unknown>) =>
      workflowService.executeWorkflow(id, inputs),
  });

  /**
   * Mutation for deleting workflows.
   */
  const deleteMutation = useMutation({
    mutationFn: () => workflowService.deleteWorkflow(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.WORKFLOWS],
      });
    },
  });

  /**
   * The hook returns data + actions.
   * Components stay declarative and clean.
   */
  return {
    workflow: workflowQuery.data,
    isLoading: workflowQuery.isLoading,
    error: workflowQuery.error,

    update: updateMutation.mutateAsync,
    execute: executeMutation.mutateAsync,
    delete: deleteMutation.mutateAsync,

    isUpdating: updateMutation.isPending,
    isExecuting: executeMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}

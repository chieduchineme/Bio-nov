'use client';

import { useMutation, useQuery } from '@tanstack/react-query';
import { modelService } from '@/services/model.service';
import { QUERY_KEYS } from '@/utils/constants';

export function useModelSimulation(modelId: string) {
  const runSimulation = useMutation({
    mutationFn: (inputs: Record<string, number | string>) =>
      modelService.runSimulation(modelId, inputs),
  });

  const getSimulations = useQuery({
    queryKey: [QUERY_KEYS.MODEL, modelId, 'simulations'],
    queryFn: () => modelService.getModelSimulations(modelId),
    enabled: !!modelId,
  });

  return {
    runSimulation: runSimulation.mutateAsync,
    isRunning: runSimulation.isPending,
    simulations: getSimulations.data || [],
    isLoadingSimulations: getSimulations.isLoading,
  };
}

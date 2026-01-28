'use client';

import { useQuery } from '@tanstack/react-query';
import { bioprocessService } from '../services';
import { QUERY_KEYS } from '@/utils/constants';

export function useBioprocessData(runId?: string) {
  const runsQuery = useQuery({
    queryKey: [QUERY_KEYS.BIOPROCESS_RUNS],
    queryFn: () => bioprocessService.getBioprocessRuns(),
  });

  const runQuery = useQuery({
    queryKey: [QUERY_KEYS.BIOPROCESS_RUN, runId],
    queryFn: () => bioprocessService.getBioprocessRunById(runId!),
    enabled: !!runId,
  });

  return {
    runs: runsQuery.data || [],
    isLoadingRuns: runsQuery.isLoading,
    run: runQuery.data,
    isLoadingRun: runQuery.isLoading,
  };
}

import { httpClient } from '@/services/httpClient';
import type { ApiResponse } from '@/types/common';
import type { BioprocessRun } from '@/types/bioprocess';

export const bioprocessService = {
  async getBioprocessRuns(): Promise<BioprocessRun[]> {
    const response = await httpClient.get<ApiResponse<BioprocessRun[]>>('/bioprocess/runs');
    return response.data || [];
  },

  async getBioprocessRunById(id: string): Promise<BioprocessRun> {
    const response = await httpClient.get<ApiResponse<BioprocessRun>>(`/bioprocess/runs/${id}`);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get bioprocess run');
  },

  async updateParameters(runId: string, parameters: Record<string, unknown>): Promise<BioprocessRun> {
    const response = await httpClient.patch<ApiResponse<BioprocessRun>>(
      `/bioprocess/runs/${runId}/parameters`,
      { parameters }
    );
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to update parameters');
  },
};

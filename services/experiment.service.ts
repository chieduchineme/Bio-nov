import type { ApiResponse, PaginatedResponse } from '@/types/common';
import type { Experiment } from '@/types/experiment';
import { httpClient } from './httpClient';

export const experimentService = {
  async getExperiments(page = 1, pageSize = 20): Promise<PaginatedResponse<Experiment>> {
    return httpClient.get<PaginatedResponse<Experiment>>(`/experiments?page=${page}&pageSize=${pageSize}`);
  },

  async getExperimentById(id: string): Promise<Experiment> {
    const response = await httpClient.get<ApiResponse<Experiment>>(`/experiments/${id}`);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get experiment');
  },

  async createExperiment(experiment: Partial<Experiment>): Promise<Experiment> {
    const response = await httpClient.post<ApiResponse<Experiment>>('/experiments', experiment);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to create experiment');
  },

  async updateExperiment(id: string, experiment: Partial<Experiment>): Promise<Experiment> {
    const response = await httpClient.put<ApiResponse<Experiment>>(`/experiments/${id}`, experiment);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to update experiment');
  },

  async deleteExperiment(id: string): Promise<void> {
    await httpClient.delete(`/experiments/${id}`);
  },
};

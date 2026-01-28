import type { ApiResponse, PaginatedResponse } from '@/types/common';
import type { Model, Simulation } from '@/types/modeling';
import { httpClient } from './httpClient';

export const modelService = {
  async getModels(page = 1, pageSize = 20): Promise<PaginatedResponse<Model>> {
    return httpClient.get<PaginatedResponse<Model>>(`/models?page=${page}&pageSize=${pageSize}`);
  },

  async getModelById(id: string): Promise<Model> {
    const response = await httpClient.get<ApiResponse<Model>>(`/models/${id}`);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get model');
  },

  async createModel(model: Partial<Model>): Promise<Model> {
    const response = await httpClient.post<ApiResponse<Model>>('/models', model);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to create model');
  },

  async updateModel(id: string, model: Partial<Model>): Promise<Model> {
    const response = await httpClient.put<ApiResponse<Model>>(`/models/${id}`, model);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to update model');
  },

  async deleteModel(id: string): Promise<void> {
    await httpClient.delete(`/models/${id}`);
  },

  async runSimulation(modelId: string, inputs: Record<string, number | string>): Promise<Simulation> {
    const response = await httpClient.post<ApiResponse<Simulation>>(
      `/models/${modelId}/simulate`,
      { inputs }
    );
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to run simulation');
  },

  async getSimulation(simulationId: string): Promise<Simulation> {
    const response = await httpClient.get<ApiResponse<Simulation>>(
      `/models/simulations/${simulationId}`
    );
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get simulation');
  },

  async getModelSimulations(modelId: string): Promise<Simulation[]> {
    const response = await httpClient.get<ApiResponse<Simulation[]>>(
      `/models/${modelId}/simulations`
    );
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get simulations');
  },
};

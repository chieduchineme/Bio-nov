import type { ApiResponse, PaginatedResponse } from '@/types/common';
import type { Workflow, WorkflowExecution } from '@/types/workflow';
import { httpClient } from './httpClient';

export const workflowService = {
  async getWorkflows(page = 1, pageSize = 20): Promise<PaginatedResponse<Workflow>> {
    return httpClient.get<PaginatedResponse<Workflow>>(`/workflows?page=${page}&pageSize=${pageSize}`);
  },

  async getWorkflowById(id: string): Promise<Workflow> {
    const response = await httpClient.get<ApiResponse<Workflow>>(`/workflows/${id}`);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get workflow');
  },

  async createWorkflow(workflow: Partial<Workflow>): Promise<Workflow> {
    const response = await httpClient.post<ApiResponse<Workflow>>('/workflows', workflow);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to create workflow');
  },

  async updateWorkflow(id: string, workflow: Partial<Workflow>): Promise<Workflow> {
    const response = await httpClient.put<ApiResponse<Workflow>>(`/workflows/${id}`, workflow);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to update workflow');
  },

  async deleteWorkflow(id: string): Promise<void> {
    await httpClient.delete(`/workflows/${id}`);
  },

  async executeWorkflow(id: string, inputs: Record<string, unknown>): Promise<WorkflowExecution> {
    const response = await httpClient.post<ApiResponse<WorkflowExecution>>(
      `/workflows/${id}/execute`,
      { inputs }
    );
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to execute workflow');
  },

  async getWorkflowExecution(executionId: string): Promise<WorkflowExecution> {
    const response = await httpClient.get<ApiResponse<WorkflowExecution>>(
      `/workflows/executions/${executionId}`
    );
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get execution');
  },
};

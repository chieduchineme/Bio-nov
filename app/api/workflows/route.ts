import { NextResponse } from 'next/server';
import { mockWorkflows } from '@/lib/mock-data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number.parseInt(searchParams.get('page') || '1');
  const pageSize = Number.parseInt(searchParams.get('pageSize') || '20');

  // Mock paginated response
  return NextResponse.json({
    success: true,
    data: mockWorkflows,
    pagination: {
      page,
      pageSize,
      total: mockWorkflows.length,
    },
  });
}

export async function POST(request: Request) {
  try {
    const workflow = await request.json();

    // Mock create workflow
    const newWorkflow = {
      ...workflow,
      id: `wf-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'idle' as const,
      version: 1,
      nodes: workflow.nodes || [],
      edges: workflow.edges || [],
      variables: workflow.variables || [],
      tags: workflow.tags || [],
    };

    return NextResponse.json({
      success: true,
      data: newWorkflow,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to create workflow' },
      { status: 500 }
    );
  }
}

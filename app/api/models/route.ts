import { NextResponse } from 'next/server';
import { mockModels } from '@/lib/mock-data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number.parseInt(searchParams.get('page') || '1');
  const pageSize = Number.parseInt(searchParams.get('pageSize') || '20');

  return NextResponse.json({
    success: true,
    data: mockModels,
    pagination: {
      page,
      pageSize,
      total: mockModels.length,
    },
  });
}

export async function POST(request: Request) {
  try {
    const model = await request.json();

    const newModel = {
      ...model,
      id: `model-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'idle' as const,
      equations: model.equations || [],
      parameters: model.parameters || [],
      inputs: model.inputs || [],
      outputs: model.outputs || [],
      tags: model.tags || [],
    };

    return NextResponse.json({
      success: true,
      data: newModel,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Failed to create model' },
      { status: 500 }
    );
  }
}

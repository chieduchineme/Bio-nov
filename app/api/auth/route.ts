import { NextResponse } from 'next/server';
import { mockUser } from '@/lib/mock-data';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (email && password) {
      return NextResponse.json({
        success: true,
        data: {
          user: mockUser,
          token: 'jwt-token-' + Date.now(),
        },
      });
    }

    return NextResponse.json(
      { success: false, message: 'Invalid credentials' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Authentication error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Mock get current user
  return NextResponse.json({
    success: true,
    data: mockUser,
  });
}

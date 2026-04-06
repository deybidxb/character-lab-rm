import { NextResponse } from 'next/server';

const BACKEND_URL = 'http://127.0.0.1:3001/favorites';

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    console.log(`DELETE /api/favorites/${id} - Fetching from: ${BACKEND_URL}/${id}`);
    const response = await fetch(`${BACKEND_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`Failed to delete from backend: ${response.statusText}`);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

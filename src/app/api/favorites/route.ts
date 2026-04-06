import { NextResponse } from 'next/server';

const BACKEND_URL = 'http://127.0.0.1:3001/favorites';

export async function GET() {
  try {
    console.log(`[API PROXY] GET ${BACKEND_URL}`);
    const response = await fetch(BACKEND_URL, { cache: 'no-store' });
    if (!response.ok) {
      console.error(`[API PROXY] GET failed: ${response.status} ${response.statusText}`);
      return NextResponse.json({ error: `Backend error: ${response.statusText}` }, { status: response.status });
    }
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error(`[API PROXY] GET error: ${error.message}`);
    return NextResponse.json({ error: 'Backend unreachable' }, { status: 503 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log(`[API PROXY] POST ${BACKEND_URL} with:`, body.name);

    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[API PROXY] POST failed: ${response.status} ${response.statusText}`);
      console.error(`[API PROXY] Backend details: ${errorText}`);
      return NextResponse.json({ error: `Backend error: ${response.statusText}`, details: errorText }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error(`[API PROXY] POST error: ${error.message}`);
    return NextResponse.json({ error: 'Backend unreachable or request malformed' }, { status: 503 });
  }
}

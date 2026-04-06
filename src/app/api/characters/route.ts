import { NextResponse } from 'next/server';
import { getCharacters } from 'rickmortyapi';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') || '1';
  const name = searchParams.get('name') || '';
  const status = searchParams.get('status') || '';
  const gender = searchParams.get('gender') || '';

  let apiUrl = `https://rickandmortyapi.com/api/character?page=${page}&name=${name}`;
  if (status) apiUrl += `&status=${status}`;
  if (gender) apiUrl += `&gender=${gender}`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (response.ok) {
      return NextResponse.json(data);
    } else {
      // If the API returns a 404 (e.g. no results found matching filter), return it correctly
      return NextResponse.json(data, { status: response.status });
    }
  } catch (error: any) {
    console.error('Error fetching from rickmortyapi:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

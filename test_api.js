const BACKEND_URL = 'http://localhost:3001/favorites';

async function test() {
  try {
    console.log('Fetching from:', BACKEND_URL);
    const response = await fetch(BACKEND_URL);
    console.log('Status:', response.status);
    console.log('Status Text:', response.statusText);
    const text = await response.text();
    console.log('Response Body:', text.substring(0, 200));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

test();

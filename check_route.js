async function check() {
  try {
    const res = await fetch('http://localhost:3000/api/characters');
    const data = await res.json();
    console.log('Status:', res.status);
    console.log('Results:', data.results ? data.results.length : 0);
  } catch (e) {
    console.error('Fetch Error:', e.message);
  }
}
check();

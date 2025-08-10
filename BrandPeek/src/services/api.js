const BASE_URL = 'https://<YOUR-MOCKAPI-BASE>/api/v1'; // <-- replace with your MockAPI base

export async function fetchBrands() {
  try {
    const res = await fetch(`${BASE_URL}/brands`);
    if (!res.ok) throw new Error('Failed to fetch brands');
    return await res.json();
  } catch (err) {
    throw err;
  }
}

export async function fetchBrandById(id) {
  try {
    const res = await fetch(`${BASE_URL}/brands/${id}`);
    if (!res.ok) throw new Error('Failed to fetch brand details');
    return await res.json();
  } catch (err) {
    throw err;
  }
}

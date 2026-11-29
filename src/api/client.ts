const BASE_URL = 'https://dummyjson.com';

export async function loadData<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}/${path}`);

  if (!response.ok) {
    throw new Error(`Request to /${path} failed with status: ${response.status}`);
  }
  const data = await response.json();

  return data;
}

import { LaunchQuery, LaunchQueryResponse } from './types';

const API_BASE_URL = 'https://api.spacexdata.com/v5';

export async function queryLaunches(query: LaunchQuery): Promise<LaunchQueryResponse> {
  const response = await fetch(`${API_BASE_URL}/launches/query`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(query),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch launches');
  }

  return response.json();
}

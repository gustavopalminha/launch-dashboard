import { Launch, LaunchStatus } from './types';

export function getStatus(launch: Launch): 'success' | 'failure' | 'upcoming' {
  if (new Date(launch.date_utc) > new Date()) return 'upcoming';
  return launch.success ? 'success' : 'failure';
}

export function buildLaunchQuery(
  searchQuery: string,
  statusFilter: LaunchStatus
): Record<string, unknown> {
  const query: Record<string, unknown> = {};
  
  if (searchQuery) query.$text = { $search: searchQuery };
  
  if (statusFilter === 'success') {
    query.success = true;
    query.date_utc = { $lte: new Date().toISOString() };
  } else if (statusFilter === 'failure') {
    query.success = false;
    query.date_utc = { $lte: new Date().toISOString() };
  } else if (statusFilter === 'upcoming') {
    query.date_utc = { $gt: new Date().toISOString() };
  }
  
  return query;
}

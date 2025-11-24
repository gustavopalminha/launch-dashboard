'use client';

import { useState, useEffect } from 'react';
import { Launch, LaunchStatus } from '@/lib/types';
import { queryLaunches } from '@/lib/api';
import { buildLaunchQuery } from '@/lib/launch-utils';
import { ITEMS_PER_PAGE } from '@/lib/constants';

export function useLaunches(searchQuery: string, statusFilter: LaunchStatus) {
  const [launches, setLaunches] = useState<Launch[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  useEffect(() => {
    setPage(1);
    setLaunches([]);
  }, [searchQuery, statusFilter]);

  useEffect(() => {
    async function fetchLaunches() {
      if (page === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);
      
      try {
        const query = buildLaunchQuery(searchQuery, statusFilter);
        const response = await queryLaunches({
          query: Object.keys(query).length > 0 ? query : undefined,
          options: {
            populate: ['launchpad', 'rocket'],
            sort: { flight_number: 'desc' },
            limit: ITEMS_PER_PAGE,
            page,
          },
        });
        
        setLaunches((prev) => page === 1 ? response.docs : [...prev, ...response.docs]);
        setHasNextPage(response.hasNextPage);
      } catch {
        setError('Failed to load launches');
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    }
    
    fetchLaunches();
  }, [searchQuery, statusFilter, page]);

  return { launches, loading, loadingMore, error, page, setPage, hasNextPage };
}

'use client';

import { useState, useEffect } from 'react';
import { LaunchStatus } from '@/lib/types';
import { useFavorites } from '@/hooks/use-favorites';
import { useLaunches } from '@/hooks/useLaunches';
import { SearchSection } from '@/components/organisms/SearchSection';
import { NoResultsSearch } from '@/components/organisms/NoResultsSearch';
import { LoadingState } from '@/components/organisms/LoadingState';
import { ErrorState } from '@/components/organisms/ErrorState';
import { LaunchGrid } from '@/components/organisms/LaunchGrid';
import { LoadMoreButton } from '@/components/atoms/LoadMoreButton';
import { usePageContext } from '@/contexts/PageContext';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<LaunchStatus>('all');
  const { launches, loading, loadingMore, error, setPage, hasNextPage } = useLaunches(searchQuery, statusFilter);
  const { favorites, toggleFavorite } = useFavorites();
  const { setTotalLaunches, setLoading: setPageLoading } = usePageContext();

  useEffect(() => {
    setTotalLaunches(launches.length);
    setPageLoading(loading);
  }, [launches.length, loading, setTotalLaunches, setPageLoading]);

  if (loading) {
    return (
      <>
        <SearchSection onSearch={setSearchQuery} statusFilter={statusFilter} onStatusChange={setStatusFilter} />
        <div className="bg-neutral-100 dark:bg-neutral-900 min-h-screen">
          <div className="container mx-auto px-4 py-8">
            <LoadingState />
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <SearchSection onSearch={setSearchQuery} statusFilter={statusFilter} onStatusChange={setStatusFilter} />
        <div className="bg-neutral-100 dark:bg-neutral-900 min-h-screen">
          <div className="container mx-auto px-4 py-8">
            <ErrorState message={error} />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SearchSection onSearch={setSearchQuery} statusFilter={statusFilter} onStatusChange={setStatusFilter} />
      <div className="bg-neutral-100 dark:bg-neutral-900 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {launches.length === 0 ? (
            <NoResultsSearch />
          ) : (
            <>
              <LaunchGrid launches={launches} favorites={favorites} onToggleFavorite={toggleFavorite} />
              {hasNextPage && (
                <div className="mt-8 flex justify-center">
                  <LoadMoreButton onClick={() => setPage((p) => p + 1)} loading={loadingMore} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

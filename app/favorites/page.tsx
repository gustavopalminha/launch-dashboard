'use client';

import { useEffect, useState } from 'react';
import { Launch } from '@/lib/types';
import { queryLaunches } from '@/lib/api';
import { useFavorites } from '@/hooks/use-favorites';
import { LoadingState } from '@/components/organisms/LoadingState';
import { ErrorState } from '@/components/organisms/ErrorState';
import { LaunchGrid } from '@/components/organisms/LaunchGrid';
import { NoResultsFavorites } from '@/components/organisms/NoResultsFavorites';
import { usePageContext } from '@/contexts/PageContext';

export default function FavoritesPage() {
  const [launches, setLaunches] = useState<Launch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { setTotalLaunches, setLoading: setPageLoading } = usePageContext();

  useEffect(() => {
    setTotalLaunches(launches.length);
    setPageLoading(loading);
  }, [launches.length, loading, setTotalLaunches, setPageLoading]);

  useEffect(() => {
    async function fetchFavorites() {
      if (favorites.length === 0) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const response = await queryLaunches({
          query: {
            _id: { $in: favorites },
          },
          options: {
            populate: ['launchpad', 'rocket'],
          },
        });
        setLaunches(response.docs);
      } catch {
        setError('Failed to load favorites');
      } finally {
        setLoading(false);
      }
    }
    fetchFavorites();
  }, [favorites]);

  if (loading) {
    return (
      <div className="bg-neutral-100 dark:bg-neutral-900 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <LoadingState count={3} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-neutral-100 dark:bg-neutral-900 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <ErrorState message={error} />
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="bg-neutral-100 dark:bg-neutral-900 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <NoResultsFavorites />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-neutral-100 dark:bg-neutral-900 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <LaunchGrid launches={launches} favorites={favorites} onToggleFavorite={toggleFavorite} />
      </div>
    </div>
  );
}

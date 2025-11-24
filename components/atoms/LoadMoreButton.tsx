'use client';

import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

type LoadMoreButtonProps = {
  onClick: () => void;
  loading: boolean;
}

export const LoadMoreButton = ({ onClick, loading }: LoadMoreButtonProps) => {
  return (
    <Button 
      data-testid="load-more-button" 
      onClick={onClick} 
      disabled={loading}
      className="bg-white text-black hover:bg-gray-100 dark:bg-black dark:text-white dark:hover:bg-gray-900 cursor-pointer"
    >
      {loading ? (
        <>
          <Loader2 className="animate-spin" />
          Loading...
        </>
      ) : (
        'Load More'
      )}
    </Button>
  );
}

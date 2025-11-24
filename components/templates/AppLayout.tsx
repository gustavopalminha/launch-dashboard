'use client';

import { usePathname } from 'next/navigation';
import { PageHeader } from '@/components/organisms/PageHeader';
import { usePageContext } from '@/contexts/PageContext';

type AppLayoutProps = {
  children: React.ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
  const pathname = usePathname();
  const { totalLaunches, loading } = usePageContext();
  const isFavorites = pathname === '/favorites';

  return (
    <>
      <PageHeader
        totalLaunches={totalLaunches}
        title={isFavorites ? 'Favourites' : 'Making life Multiplanetary'}
        description={
          isFavorites
            ? 'Your collection of moments that changed space forever.'
            : 'To revolutionize space technology, with the ultimate goal of enabling people to live on other planets.'
        }
        loading={loading}
        showCounter={!isFavorites}
      />
      {children}
    </>
  );
}

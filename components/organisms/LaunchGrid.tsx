import { Launch } from '@/lib/types';
import { LaunchCard } from './LaunchCard';

interface LaunchGridProps {
  launches: Launch[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export function LaunchGrid({ launches, favorites, onToggleFavorite }: LaunchGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {launches.map((launch, i) => (
        <div 
          key={launch.id} 
          className="animate-in fade-in slide-in-from-bottom-4" 
          style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'backwards' }}
        >
          <LaunchCard
            launch={launch}
            isFavorite={favorites.includes(launch.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </div>
      ))}
    </div>
  );
}

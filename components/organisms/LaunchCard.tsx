'use client';

import { Launch } from '@/lib/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { LaunchDetails } from './LaunchDetails';
import { StatusBadge } from '../atoms/StatusBadge';
import { getStatus } from '@/lib/launch-utils';

type LaunchCardProps = {
  launch: Launch;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const LaunchCard = ({ launch, isFavorite, onToggleFavorite }: LaunchCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const status = getStatus(launch);

  return (
    <Card data-testid="launch-card" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col overflow-hidden p-0" style={{ backgroundColor: 'var(--app-card-bg)' }}>
      <CardHeader className="flex-1">
        <div className="flex justify-between items-center mb-4 pt-4">
          <StatusBadge status={status} />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onToggleFavorite(launch.id)}
            className="transition-transform duration-200 hover:scale-125 active:scale-95 cursor-pointer hover:bg-transparent bg-transparent dark:hover:bg-transparent"
          >
            <Heart className={`transition-all duration-300 w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500 scale-110' : ''}`} />
          </Button>
        </div>
        <div className="space-y-[5px]">
          <h3 className="text-lg font-bold h-[34px] flex items-center">{launch.name}</h3>
          <p className="text-sm">
            <span className="text-gray-400">Launch date: </span>
            <span className="text-black dark:text-white">{launch.date_utc}</span>
          </p>
        </div>
      </CardHeader>
      {expanded && (
        <CardContent className="pt-0">
          <div className="animate-in fade-in slide-in-from-top-2 duration-300">
            <LaunchDetails launch={launch} />
          </div>
        </CardContent>
      )}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setExpanded(!expanded)}
        className="w-full rounded-none border-0 mt-auto h-16 cursor-pointer"
        style={{ backgroundColor: 'var(--app-card-bg)' }}
      >
          {expanded ? (
            <>
              Less Details <ChevronUp className="ml-2 h-4 w-4" />
            </>
          ) : (
            <>
              More Details <ChevronDown className="ml-2 h-4 w-4" />
            </>
          )}
      </Button>
    </Card>
  );
}

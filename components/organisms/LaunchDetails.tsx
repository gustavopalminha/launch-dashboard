import { Launch } from '@/lib/types';
import Image from 'next/image';
import { Suspense } from 'react';
import { LoadingSpinner } from '../atoms/LoadingSpinner';
import { DetailRow } from '../atoms/DetailRow';
import { ExternalLink } from '../atoms/ExternalLink';

interface LaunchDetailsProps {
  launch: Launch;
}

export function LaunchDetails({ launch }: LaunchDetailsProps) {
  const rocketImage = launch.rocket.flickr_images?.[0];
  return (
    <div className="space-y-4 mt-4 p-4 rounded-md" style={{ backgroundColor: 'var(--app-details-bg)' }}>
      <div className="grid gap-2 text-sm">
        <DetailRow label="Flight Number" value={String(launch.flight_number)} />
        <DetailRow label="Rocket name" value={launch.rocket.name} />
        <DetailRow label="Mission details" value={launch.details ?? 'No details available'} />
        <DetailRow label="Region" value={launch.launchpad.region} />
      </div>

      {rocketImage && (
        <Suspense fallback={
          <div className="relative w-full h-48 rounded-md overflow-hidden bg-gray-200 flex items-center justify-center">
            <LoadingSpinner />
          </div>
        }>
          <div className="relative w-full h-48 rounded-md overflow-hidden group">
            <Image
              src={rocketImage}
              alt={launch.rocket.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </Suspense>
      )}

      <div className="grid gap-2 text-sm">
        <DetailRow label="Links to media" hasBorder={false}>
          {!launch.links.webcast && !launch.links.article && !launch.links.wikipedia ? (
            <p className="text-sm text-muted-foreground dark:text-white">Not available</p>
          ) : (
            <>
              {launch.links.webcast && (
                <p><ExternalLink href={launch.links.webcast}>YouTube webcast</ExternalLink></p>
              )}
              {launch.links.article && (
                <p><ExternalLink href={launch.links.article}>Article</ExternalLink></p>
              )}
              {launch.links.wikipedia && (
                <p><ExternalLink href={launch.links.wikipedia}>Wikipedia</ExternalLink></p>
              )}
            </>
          )}
        </DetailRow>
      </div>
    </div>
  );
}

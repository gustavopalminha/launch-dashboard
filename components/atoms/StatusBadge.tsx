import { STATUS_CONFIG } from '@/lib/constants';

interface StatusBadgeProps {
  status: 'success' | 'failure' | 'upcoming';
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className="inline-flex items-center justify-center rounded-md border-2 bg-transparent text-[0.625rem] px-1.5 py-0.5 h-5 font-medium"
      style={{ borderColor: config.color, color: config.color }}
    >
      {config.label}
    </span>
  );
}

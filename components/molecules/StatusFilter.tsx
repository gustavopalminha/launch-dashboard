'use client';

import { LaunchStatus } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type StatusFilterProps = {
  value: LaunchStatus;
  onChange: (status: LaunchStatus) => void;
}

export const StatusFilter = ({ value, onChange }: StatusFilterProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[130px] !h-12 text-black dark:text-white" style={{ backgroundColor: 'var(--app-search-bg)' }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent style={{ backgroundColor: 'var(--app-card-bg)' }}>
        <SelectItem value="all" className="h-12 dark:hover:bg-[var(--app-select-hover)]" style={{ '--hover-bg': 'var(--app-select-hover)' } as React.CSSProperties}>Status</SelectItem>
        <SelectItem value="success" className="h-12 dark:hover:bg-[var(--app-select-hover)]" style={{ '--hover-bg': 'var(--app-select-hover)' } as React.CSSProperties}>Success</SelectItem>
        <SelectItem value="failure" className="h-12 dark:hover:bg-[var(--app-select-hover)]" style={{ '--hover-bg': 'var(--app-select-hover)' } as React.CSSProperties}>Failure</SelectItem>
        <SelectItem value="upcoming" className="h-12 dark:hover:bg-[var(--app-select-hover)]" style={{ '--hover-bg': 'var(--app-select-hover)' } as React.CSSProperties}>Upcoming</SelectItem>
      </SelectContent>
    </Select>
  );
}

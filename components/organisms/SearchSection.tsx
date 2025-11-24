import { LaunchStatus } from '@/lib/types';
import { SearchBar } from '../molecules/SearchBar';
import { StatusFilter } from '../molecules/StatusFilter';

type SearchSectionProps = {
  onSearch: (query: string) => void;
  statusFilter: LaunchStatus;
  onStatusChange: (status: LaunchStatus) => void;
}

export const SearchSection = ({ onSearch, statusFilter, onStatusChange }: SearchSectionProps) => {
  return (
    <div className="bg-neutral-100 dark:bg-neutral-900">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4">
          <div className="text-black dark:text-white font-semibold">
            Launches
          </div>
          <div className="flex-1" />
          <SearchBar onSearch={onSearch} />
          <StatusFilter value={statusFilter} onChange={onStatusChange} />
        </div>
      </div>
    </div>
  );
}

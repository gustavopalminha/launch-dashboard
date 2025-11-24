'use client';

import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { DEBOUNCE_DELAY } from '@/lib/constants';

type SearchBarProps = {
  onSearch: (query: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [value, setValue] = useState('');
  const debouncedValue = useDebounce(value, DEBOUNCE_DELAY);

  useEffect(() => {
    onSearch(debouncedValue);
  }, [debouncedValue, onSearch]);

  return (
    <Input
      placeholder="Search for launches"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="w-[600px] h-12 text-black dark:text-white placeholder:text-gray-400"
      style={{ backgroundColor: 'var(--app-search-bg)' }}
    />
  );
}

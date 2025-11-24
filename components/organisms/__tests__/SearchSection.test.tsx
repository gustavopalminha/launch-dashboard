import { render, screen } from '@testing-library/react';
import { SearchSection } from '../SearchSection';

jest.mock('../../../hooks/useDebounce', () => ({
  useDebounce: (value: string) => value,
}));

describe('SearchSection', () => {
  it('renders search bar and filter', () => {
    render(<SearchSection onSearch={() => {}} statusFilter="all" onStatusChange={() => {}} />);
    expect(screen.getByPlaceholderText(/search for launches/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders launches label', () => {
    render(<SearchSection onSearch={() => {}} statusFilter="all" onStatusChange={() => {}} />);
    expect(screen.getByText(/launches/i)).toBeInTheDocument();
  });
});

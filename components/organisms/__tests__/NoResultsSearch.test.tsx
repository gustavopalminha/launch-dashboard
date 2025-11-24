import { render, screen } from '@testing-library/react';
import { NoResultsSearch } from '../NoResultsSearch';

describe('NoResultsSearch', () => {
  it('renders no results message', () => {
    render(<NoResultsSearch />);
    expect(screen.getByText(/lost in space/i)).toBeInTheDocument();
    expect(screen.getByText(/try searching with different terms/i)).toBeInTheDocument();
  });
});

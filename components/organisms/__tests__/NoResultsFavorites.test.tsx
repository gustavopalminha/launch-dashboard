import { render, screen } from '@testing-library/react';
import { NoResultsFavorites } from '../NoResultsFavorites';

describe('NoResultsFavorites', () => {
  it('renders empty state message', () => {
    render(<NoResultsFavorites />);
    expect(screen.getByText(/this space looks empty/i)).toBeInTheDocument();
    expect(screen.getByText(/time to explore some launches/i)).toBeInTheDocument();
  });
});

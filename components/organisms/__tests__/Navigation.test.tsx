import { render, screen } from '@testing-library/react';
import { Navigation } from '../Navigation';

jest.mock('../../../hooks/use-theme', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: jest.fn() }),
}));

describe('Navigation', () => {
  it('renders brand name', () => {
    render(<Navigation />);
    expect(screen.getByText(/SpaceX/i)).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Navigation />);
    expect(screen.getByRole('link', { name: /launches/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /favorites/i })).toBeInTheDocument();
  });

  it('renders theme toggle', () => {
    render(<Navigation />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});

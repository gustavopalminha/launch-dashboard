import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeToggle } from '../ThemeToggle';

jest.mock('../../../hooks/use-theme', () => ({
  useTheme: jest.fn(() => ({
    theme: 'light',
    toggleTheme: jest.fn(),
  })),
}));

describe('ThemeToggle', () => {
  it('renders toggle button', () => {
    render(<ThemeToggle />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('calls toggleTheme on click', async () => {
    const toggleTheme = jest.fn();
    const { useTheme } = require('../../../hooks/use-theme');
    useTheme.mockReturnValue({ theme: 'light', toggleTheme });
    
    render(<ThemeToggle />);
    await userEvent.click(screen.getByRole('button'));
    expect(toggleTheme).toHaveBeenCalledTimes(1);
  });
});

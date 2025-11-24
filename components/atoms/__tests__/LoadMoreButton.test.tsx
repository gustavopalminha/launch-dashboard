import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoadMoreButton } from '../LoadMoreButton';

describe('LoadMoreButton', () => {
  it('renders button with text', () => {
    render(<LoadMoreButton onClick={() => {}} loading={false} />);
    expect(screen.getByRole('button', { name: /load more/i })).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const onClick = jest.fn();
    render(<LoadMoreButton onClick={onClick} loading={false} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('shows loading state', () => {
    render(<LoadMoreButton onClick={() => {}} loading={true} />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('disables button when loading', () => {
    render(<LoadMoreButton onClick={() => {}} loading={true} />);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});

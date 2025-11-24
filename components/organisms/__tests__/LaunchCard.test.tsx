import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LaunchCard } from '../LaunchCard';
import { Launch } from '@/lib/types';

const mockLaunch: Launch = {
  id: '1',
  name: 'Test Launch',
  date_utc: '2024-01-01T00:00:00.000Z',
  success: true,
  flight_number: 1,
  details: 'Test details',
  links: { article: null, webcast: null, wikipedia: null },
  rocket: { id: 'r1', name: 'Falcon 9', flickr_images: [] },
  launchpad: { id: 'l1', region: 'Florida' },
};

describe('LaunchCard', () => {
  it('renders launch name', () => {
    render(<LaunchCard launch={mockLaunch} isFavorite={false} onToggleFavorite={() => {}} />);
    expect(screen.getByText('Test Launch')).toBeInTheDocument();
  });

  it('renders launch date', () => {
    render(<LaunchCard launch={mockLaunch} isFavorite={false} onToggleFavorite={() => {}} />);
    expect(screen.getByText('2024-01-01T00:00:00.000Z')).toBeInTheDocument();
  });

  it('calls onToggleFavorite when heart clicked', async () => {
    const onToggleFavorite = jest.fn();
    render(<LaunchCard launch={mockLaunch} isFavorite={false} onToggleFavorite={onToggleFavorite} />);
    const buttons = screen.getAllByRole('button');
    await userEvent.click(buttons[0]);
    expect(onToggleFavorite).toHaveBeenCalledWith('1');
  });

  it('expands details on button click', async () => {
    render(<LaunchCard launch={mockLaunch} isFavorite={false} onToggleFavorite={() => {}} />);
    await userEvent.click(screen.getByText(/more details/i));
    expect(screen.getByText(/less details/i)).toBeInTheDocument();
  });
});

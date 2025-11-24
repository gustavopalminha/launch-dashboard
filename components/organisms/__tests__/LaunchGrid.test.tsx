import { render, screen } from '@testing-library/react';
import { LaunchGrid } from '../LaunchGrid';
import { Launch } from '@/lib/types';

const mockLaunches: Launch[] = [
  {
    id: '1',
    name: 'Launch 1',
    date_utc: '2024-01-01T00:00:00.000Z',
    success: true,
    flight_number: 1,
    details: null,
    links: { article: null, webcast: null, wikipedia: null },
    rocket: { id: 'r1', name: 'Falcon 9', flickr_images: [] },
    launchpad: { id: 'l1', region: 'Florida' },
  },
  {
    id: '2',
    name: 'Launch 2',
    date_utc: '2024-01-02T00:00:00.000Z',
    success: false,
    flight_number: 2,
    details: null,
    links: { article: null, webcast: null, wikipedia: null },
    rocket: { id: 'r2', name: 'Falcon Heavy', flickr_images: [] },
    launchpad: { id: 'l2', region: 'California' },
  },
];

describe('LaunchGrid', () => {
  it('renders all launches', () => {
    render(<LaunchGrid launches={mockLaunches} favorites={[]} onToggleFavorite={() => {}} />);
    expect(screen.getByText('Launch 1')).toBeInTheDocument();
    expect(screen.getByText('Launch 2')).toBeInTheDocument();
  });

  it('renders empty grid when no launches', () => {
    const { container } = render(<LaunchGrid launches={[]} favorites={[]} onToggleFavorite={() => {}} />);
    expect(container.querySelector('.grid')).toBeInTheDocument();
  });
});

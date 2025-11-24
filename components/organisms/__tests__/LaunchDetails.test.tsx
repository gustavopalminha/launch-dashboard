import { render, screen } from '@testing-library/react';
import { LaunchDetails } from '../LaunchDetails';
import { Launch } from '@/lib/types';

const mockLaunch: Launch = {
  id: '1',
  name: 'Test Launch',
  date_utc: '2024-01-01T00:00:00.000Z',
  success: true,
  flight_number: 42,
  details: 'Mission details',
  links: {
    article: 'https://article.com',
    webcast: 'https://youtube.com',
    wikipedia: 'https://wikipedia.com',
  },
  rocket: { id: 'r1', name: 'Falcon 9', flickr_images: ['https://image.com/1.jpg'] },
  launchpad: { id: 'l1', region: 'Florida' },
};

describe('LaunchDetails', () => {
  it('renders flight number', () => {
    render(<LaunchDetails launch={mockLaunch} />);
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('renders rocket name', () => {
    render(<LaunchDetails launch={mockLaunch} />);
    expect(screen.getByText('Falcon 9')).toBeInTheDocument();
  });

  it('renders mission details', () => {
    render(<LaunchDetails launch={mockLaunch} />);
    const details = screen.getAllByText('Mission details');
    expect(details.length).toBeGreaterThan(0);
  });

  it('renders region', () => {
    render(<LaunchDetails launch={mockLaunch} />);
    expect(screen.getByText('Florida')).toBeInTheDocument();
  });

  it('renders links when available', () => {
    render(<LaunchDetails launch={mockLaunch} />);
    expect(screen.getByText('YouTube webcast')).toBeInTheDocument();
    expect(screen.getByText('Article')).toBeInTheDocument();
    expect(screen.getByText('Wikipedia')).toBeInTheDocument();
  });

  it('shows not available when no links', () => {
    const launchNoLinks = { ...mockLaunch, links: { article: null, webcast: null, wikipedia: null } };
    render(<LaunchDetails launch={launchNoLinks} />);
    expect(screen.getByText('Not available')).toBeInTheDocument();
  });
});

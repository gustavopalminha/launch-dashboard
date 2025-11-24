import { render, screen } from '@testing-library/react';
import { AppLayout } from '../AppLayout';

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/'),
}));

jest.mock('../../../contexts/PageContext', () => ({
  usePageContext: () => ({ totalLaunches: 100, loading: false }),
}));

describe('AppLayout', () => {
  it('renders children', () => {
    render(<AppLayout><div>Test Content</div></AppLayout>);
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('renders page header', () => {
    render(<AppLayout><div>Content</div></AppLayout>);
    expect(screen.getByText(/making life multiplanetary/i)).toBeInTheDocument();
  });

  it('shows favorites title on favorites page', () => {
    const { usePathname } = require('next/navigation');
    usePathname.mockReturnValue('/favorites');
    render(<AppLayout><div>Content</div></AppLayout>);
    expect(screen.getByText(/favourites/i)).toBeInTheDocument();
  });
});

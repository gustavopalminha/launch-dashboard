import { render, screen } from '@testing-library/react';
import { StatusBadge } from '../StatusBadge';

describe('StatusBadge', () => {
  it('renders success status', () => {
    render(<StatusBadge status="success" />);
    expect(screen.getByText('SUCCESSFUL')).toBeInTheDocument();
  });

  it('renders failure status', () => {
    render(<StatusBadge status="failure" />);
    expect(screen.getByText('FAILED')).toBeInTheDocument();
  });

  it('renders upcoming status', () => {
    render(<StatusBadge status="upcoming" />);
    expect(screen.getByText('UPCOMING')).toBeInTheDocument();
  });
});

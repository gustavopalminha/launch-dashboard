import { render, screen } from '@testing-library/react';
import { PageHeader } from '../PageHeader';

describe('PageHeader', () => {
  it('renders title and description', () => {
    render(<PageHeader totalLaunches={100} />);
    expect(screen.getByText(/making life multiplanetary/i)).toBeInTheDocument();
  });

  it('renders total launches counter', () => {
    render(<PageHeader totalLaunches={100} />);
    expect(screen.getByText('100')).toBeInTheDocument();
    expect(screen.getByText(/total launches/i)).toBeInTheDocument();
  });

  it('shows loading state', () => {
    render(<PageHeader totalLaunches={0} loading={true} />);
    expect(screen.getByText('...')).toBeInTheDocument();
  });

  it('hides counter when showCounter is false', () => {
    render(<PageHeader totalLaunches={100} showCounter={false} />);
    expect(screen.queryByText('100')).not.toBeInTheDocument();
    expect(screen.queryByText(/total launches/i)).not.toBeInTheDocument();
  });

  it('renders custom title and description', () => {
    render(<PageHeader totalLaunches={50} title="Custom Title" description="Custom Description" />);
    expect(screen.getByText('Custom Title')).toBeInTheDocument();
    expect(screen.getByText('Custom Description')).toBeInTheDocument();
  });
});

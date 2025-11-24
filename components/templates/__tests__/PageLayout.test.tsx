import { render, screen } from '@testing-library/react';
import { PageLayout } from '../PageLayout';

describe('PageLayout', () => {
  it('renders header, search, and children', () => {
    render(
      <PageLayout
        header={<div>Header</div>}
        search={<div>Search</div>}
      >
        <div>Content</div>
      </PageLayout>
    );
    expect(screen.getByText('Header')).toBeInTheDocument();
    expect(screen.getByText('Search')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders without search section', () => {
    render(
      <PageLayout header={<div>Header</div>}>
        <div>Content</div>
      </PageLayout>
    );
    expect(screen.getByText('Header')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });
});

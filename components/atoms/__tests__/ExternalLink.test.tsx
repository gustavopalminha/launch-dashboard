import { render, screen } from '@testing-library/react';
import { ExternalLink } from '../ExternalLink';

describe('ExternalLink', () => {
  it('renders link with correct href', () => {
    render(<ExternalLink href="https://example.com">Test Link</ExternalLink>);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://example.com');
  });

  it('opens in new tab', () => {
    render(<ExternalLink href="https://example.com">Test Link</ExternalLink>);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders children', () => {
    render(<ExternalLink href="https://example.com">Click Here</ExternalLink>);
    expect(screen.getByText('Click Here')).toBeInTheDocument();
  });
});

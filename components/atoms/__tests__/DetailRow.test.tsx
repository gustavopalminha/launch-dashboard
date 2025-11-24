import { render, screen } from '@testing-library/react';
import { DetailRow } from '../DetailRow';

describe('DetailRow', () => {
  it('renders label and value', () => {
    render(<DetailRow label="Test Label" value="Test Value" />);
    expect(screen.getByText('Test Label')).toBeInTheDocument();
    expect(screen.getByText('Test Value')).toBeInTheDocument();
  });

  it('renders children instead of value when provided', () => {
    render(<DetailRow label="Test Label"><span>Custom Content</span></DetailRow>);
    expect(screen.getByText('Custom Content')).toBeInTheDocument();
  });

  it('applies border by default', () => {
    const { container } = render(<DetailRow label="Test" value="Value" />);
    expect(container.firstChild).toHaveClass('border-b pb-2');
  });

  it('removes border when hasBorder is false', () => {
    const { container } = render(<DetailRow label="Test" value="Value" hasBorder={false} />);
    expect(container.firstChild).not.toHaveClass('border-b pb-2');
  });
});

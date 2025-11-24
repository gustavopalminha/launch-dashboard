import { render } from '@testing-library/react';
import { LoadingState } from '../LoadingState';

describe('LoadingState', () => {
  it('renders default number of skeletons', () => {
    const { container } = render(<LoadingState />);
    const grid = container.querySelector('.grid');
    expect(grid).toBeInTheDocument();
    expect(grid?.children.length).toBe(6);
  });

  it('renders custom number of skeletons', () => {
    const { container } = render(<LoadingState count={3} />);
    const grid = container.querySelector('.grid');
    expect(grid?.children.length).toBe(3);
  });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StatusFilter } from '../StatusFilter';

describe('StatusFilter', () => {
  it('renders with current value', () => {
    render(<StatusFilter value="all" onChange={() => {}} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders status filter', () => {
    const onChange = jest.fn();
    render(<StatusFilter value="all" onChange={onChange} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });
});

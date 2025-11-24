import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from '../SearchBar';

jest.mock('../../../hooks/useDebounce', () => ({
  useDebounce: (value: string) => value,
}));

describe('SearchBar', () => {
  it('renders input field', () => {
    render(<SearchBar onSearch={() => {}} />);
    expect(screen.getByPlaceholderText(/search for launches/i)).toBeInTheDocument();
  });

  it('updates value on input', async () => {
    render(<SearchBar onSearch={() => {}} />);
    const input = screen.getByPlaceholderText(/search for launches/i);
    await userEvent.type(input, 'falcon');
    expect(input).toHaveValue('falcon');
  });

  it('calls onSearch with debounced value', async () => {
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} />);
    const input = screen.getByPlaceholderText(/search for launches/i);
    await userEvent.type(input, 'test');
    expect(onSearch).toHaveBeenCalledWith('test');
  });
});

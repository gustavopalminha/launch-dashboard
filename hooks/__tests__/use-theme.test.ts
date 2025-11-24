import { renderHook, act, waitFor } from '@testing-library/react';
import { useTheme } from '../use-theme';

const mockLocalStorage = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', { value: mockLocalStorage, writable: true });

describe('useTheme', () => {
  beforeEach(() => {
    mockLocalStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('initializes with light theme', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('light');
  });

  it('toggles theme to dark', () => {
    const { result } = renderHook(() => useTheme());
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).toBe('dark');
  });

  it('toggles theme back to light', async () => {
    const { result } = renderHook(() => useTheme());
    act(() => {
      result.current.toggleTheme();
    });
    await waitFor(() => expect(result.current.theme).toBe('dark'));
    act(() => {
      result.current.toggleTheme();
    });
    await waitFor(() => expect(result.current.theme).toBe('light'));
  });
});

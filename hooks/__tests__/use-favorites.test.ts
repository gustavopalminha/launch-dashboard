import { renderHook, act, waitFor } from '@testing-library/react';
import { useFavorites } from '../use-favorites';

const mockLocalStorage = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', { value: mockLocalStorage, writable: true });

describe('useFavorites', () => {
  beforeEach(() => {
    mockLocalStorage.clear();
  });

  it('initializes with empty favorites', () => {
    const { result } = renderHook(() => useFavorites());
    expect(result.current.favorites).toEqual([]);
  });

  it('toggles favorite on', () => {
    const { result } = renderHook(() => useFavorites());
    act(() => {
      result.current.toggleFavorite('1');
    });
    expect(result.current.favorites).toContain('1');
  });

  it('toggles favorite off', async () => {
    const { result } = renderHook(() => useFavorites());
    act(() => {
      result.current.toggleFavorite('1');
    });
    await waitFor(() => expect(result.current.favorites).toContain('1'));
    act(() => {
      result.current.toggleFavorite('1');
    });
    await waitFor(() => expect(result.current.favorites).not.toContain('1'));
  });

  it('checks if item is favorite', () => {
    const { result } = renderHook(() => useFavorites());
    act(() => {
      result.current.toggleFavorite('1');
    });
    expect(result.current.isFavorite('1')).toBe(true);
    expect(result.current.isFavorite('2')).toBe(false);
  });
});

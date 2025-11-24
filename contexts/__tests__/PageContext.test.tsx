import { renderHook, act } from '@testing-library/react';
import { PageProvider, usePageContext } from '../PageContext';

describe('PageContext', () => {
  it('provides default values', () => {
    const { result } = renderHook(() => usePageContext(), {
      wrapper: PageProvider,
    });
    expect(result.current.totalLaunches).toBe(0);
    expect(result.current.loading).toBe(false);
  });

  it('updates total launches', () => {
    const { result } = renderHook(() => usePageContext(), {
      wrapper: PageProvider,
    });
    act(() => {
      result.current.setTotalLaunches(100);
    });
    expect(result.current.totalLaunches).toBe(100);
  });

  it('updates loading state', () => {
    const { result } = renderHook(() => usePageContext(), {
      wrapper: PageProvider,
    });
    act(() => {
      result.current.setLoading(true);
    });
    expect(result.current.loading).toBe(true);
  });
});

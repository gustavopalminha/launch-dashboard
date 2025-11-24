import { renderHook, waitFor } from '@testing-library/react';
import { useLaunches } from '../useLaunches';
import * as api from '../../lib/api';

jest.mock('../../lib/api');

const mockResponse = {
  docs: [
    {
      id: '1',
      name: 'Test Launch',
      date_utc: '2024-01-01T00:00:00.000Z',
      success: true,
      flight_number: 1,
      details: null,
      links: { article: null, webcast: null, wikipedia: null },
      rocket: { id: 'r1', name: 'Falcon 9', flickr_images: [] },
      launchpad: { id: 'l1', region: 'Florida' },
    },
  ],
  totalDocs: 1,
  page: 1,
  totalPages: 1,
  hasNextPage: false,
};

describe('useLaunches', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches launches on mount', async () => {
    (api.queryLaunches as jest.Mock).mockResolvedValue(mockResponse);
    
    const { result } = renderHook(() => useLaunches('', 'all'));
    
    expect(result.current.loading).toBe(true);
    
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.launches).toEqual(mockResponse.docs);
  });

  it('handles errors', async () => {
    (api.queryLaunches as jest.Mock).mockRejectedValue(new Error('Failed'));
    
    const { result } = renderHook(() => useLaunches('', 'all'));
    
    await waitFor(() => expect(result.current.error).toBe('Failed to load launches'));
  });
});

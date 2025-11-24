import { queryLaunches } from '../api';

global.fetch = jest.fn();

describe('api', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches launches successfully', async () => {
    const mockResponse = { docs: [], totalDocs: 0, page: 1, totalPages: 1, hasNextPage: false };
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => mockResponse,
    });

    const result = await queryLaunches({ options: { populate: ['rocket'], limit: 10 } });
    expect(result).toEqual(mockResponse);
  });

  it('throws error on failed fetch', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({ ok: false });
    await expect(queryLaunches({ options: { populate: ['rocket'], limit: 10 } })).rejects.toThrow('Failed to fetch launches');
  });
});

import { getStatus, buildLaunchQuery } from '../launch-utils';
import { Launch } from '../types';

describe('launch-utils', () => {
  describe('getStatus', () => {
    it('returns upcoming for future launches', () => {
      const launch = { date_utc: '2099-01-01T00:00:00.000Z', success: null } as Launch;
      expect(getStatus(launch)).toBe('upcoming');
    });

    it('returns success for successful past launches', () => {
      const launch = { date_utc: '2020-01-01T00:00:00.000Z', success: true } as Launch;
      expect(getStatus(launch)).toBe('success');
    });

    it('returns failure for failed past launches', () => {
      const launch = { date_utc: '2020-01-01T00:00:00.000Z', success: false } as Launch;
      expect(getStatus(launch)).toBe('failure');
    });
  });

  describe('buildLaunchQuery', () => {
    it('builds query with search text', () => {
      const query = buildLaunchQuery('falcon', 'all');
      expect(query.$text).toEqual({ $search: 'falcon' });
    });

    it('builds query for success filter', () => {
      const query = buildLaunchQuery('', 'success');
      expect(query.success).toBe(true);
      expect(query.date_utc).toBeDefined();
    });

    it('builds query for failure filter', () => {
      const query = buildLaunchQuery('', 'failure');
      expect(query.success).toBe(false);
      expect(query.date_utc).toBeDefined();
    });

    it('builds query for upcoming filter', () => {
      const query = buildLaunchQuery('', 'upcoming');
      expect(query.date_utc).toBeDefined();
    });

    it('returns empty query for all filter', () => {
      const query = buildLaunchQuery('', 'all');
      expect(Object.keys(query).length).toBe(0);
    });
  });
});

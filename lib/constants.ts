export const STATUS_CONFIG = {
  success: { label: 'SUCCESSFUL', color: 'var(--app-status-success)' },
  failure: { label: 'FAILED', color: 'var(--app-status-failure)' },
  upcoming: { label: 'UPCOMING', color: 'var(--app-status-upcoming)' },
} as const;

export const FAVORITES_KEY = 'spacex-favorites';
export const THEME_KEY = 'theme';
export const DEBOUNCE_DELAY = 700;
export const ITEMS_PER_PAGE = 30;

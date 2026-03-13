export const APP_NAME = 'VSBook';
export const APP_VERSION = '1.0.0';
export const MAX_FILE_SIZE = 50 * 1024 * 1024;
export const SUPPORTED_FORMATS = ['application/pdf'];

export const ZOOM_LEVELS = [25, 50, 75, 100, 125, 150, 200, 300, 400];
export const DEFAULT_ZOOM = 100;
export const MIN_ZOOM = 25;
export const MAX_ZOOM = 400;
export const ZOOM_STEP = 25;

export const SIDEBAR_MIN_WIDTH = 180;
export const SIDEBAR_MAX_WIDTH = 500;
export const SIDEBAR_DEFAULT_WIDTH = 280;

export const TOPBAR_HEIGHT = 35;
export const STATUSBAR_HEIGHT = 22;

export const ANIMATION_DURATION = {
  INSTANT: 100,
  FAST: 150,
  NORMAL: 250,
  SLOW: 350,
};

/** Words per page (each tab = one page, max 1000 words by default). */
export const WORDS_PER_PAGE_DEFAULT = 1000;
export const WORDS_PER_PAGE_MIN = 100;
export const WORDS_PER_PAGE_MAX = 5000;

export const LOCAL_STORAGE_KEYS = {
  FILES: 'vsbook-files',
  READER: 'vsbook-reader',
  UI: 'vsbook-ui',
};

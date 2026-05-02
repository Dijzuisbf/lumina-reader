export const DEFAULT_SETTINGS = {
  fontSize: 18,
  lineHeight: 1.8,
  theme: 'dark' as const,
  fontFamily: 'Inter',
  sidebarCollapsed: false,
};

export const DEFAULT_STATS = {
  booksCompleted: 0,
  pagesThisWeek: 0,
  totalTimeReading: 0,
  streak: 0,
  weeklyProgress: [0, 0, 0, 0, 0, 0, 0],
};

export const STORAGE_KEYS = {
  BOOKS: 'lumina_books',
  STATS: 'lumina_stats',
  SETTINGS: 'lumina_settings',
};

export const THEMES = {
  dark: {
    background: '#0a0a0f',
    text: '#f8fafc',
  },
  light: {
    background: '#ffffff',
    text: '#1e293b',
  },
  sepia: {
    background: '#f4ecd8',
    text: '#5b4636',
  },
};

export const FONT_FAMILIES = [
  'Inter',
  'Georgia',
  'Times New Roman',
  'Arial',
  'Verdana',
];

export const STATUS_COLORS = {
  reading: 'bg-accent-primary',
  completed: 'bg-green-500',
  toread: 'bg-text-secondary',
};

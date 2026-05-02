export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl?: string;
  filePath: string;
  fileType: 'epub' | 'pdf';
  addedAt: number;
  lastReadAt?: number;
  progress: number;
  status: 'reading' | 'completed' | 'toread';
  totalLocations?: number;
  currentLocation?: string;
}

export interface ReadingStats {
  booksCompleted: number;
  pagesThisWeek: number;
  totalTimeReading: number;
  streak: number;
  weeklyProgress: number[];
}

export interface AppSettings {
  fontSize: number;
  lineHeight: number;
  theme: 'dark' | 'light' | 'sepia';
  fontFamily: string;
  sidebarCollapsed: boolean;
}

export interface AppState {
  books: Book[];
  stats: ReadingStats;
  settings: AppSettings;
  currentBookId?: string;
}

export type PageRoute = '/' | '/library' | '/upload' | '/dashboard' | '/settings';

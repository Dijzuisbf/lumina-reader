import { Book, ReadingStats, AppSettings } from '@/types';
import { STORAGE_KEYS, DEFAULT_SETTINGS, DEFAULT_STATS } from './constants';

export function getBooks(): Book[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEYS.BOOKS);
  return stored ? JSON.parse(stored) : [];
}

export function saveBooks(books: Book[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
}

export function addBook(book: Book): void {
  const books = getBooks();
  books.push(book);
  saveBooks(books);
}

export function updateBook(id: string, updates: Partial<Book>): void {
  const books = getBooks();
  const index = books.findIndex((b) => b.id === id);
  if (index !== -1) {
    books[index] = { ...books[index], ...updates };
    saveBooks(books);
  }
}

export function deleteBook(id: string): void {
  const books = getBooks();
  const filtered = books.filter((b) => b.id !== id);
  saveBooks(filtered);
}

export function getBookById(id: string): Book | undefined {
  const books = getBooks();
  return books.find((b) => b.id === id);
}

export function getStats(): ReadingStats {
  if (typeof window === 'undefined') return DEFAULT_STATS;
  const stored = localStorage.getItem(STORAGE_KEYS.STATS);
  return stored ? JSON.parse(stored) : DEFAULT_STATS;
}

export function saveStats(stats: ReadingStats): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
}

export function getSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
}

export function saveSettings(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

export function exportLibrary(): string {
  const books = getBooks();
  const stats = getStats();
  const settings = getSettings();
  return JSON.stringify({ books, stats, settings }, null, 2);
}

export function importLibrary(data: string): void {
  try {
    const parsed = JSON.parse(data);
    if (parsed.books) saveBooks(parsed.books);
    if (parsed.stats) saveStats(parsed.stats);
    if (parsed.settings) saveSettings(parsed.settings);
  } catch (e) {
    console.error('Failed to import library:', e);
  }
}

export function resetAll(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.BOOKS);
  localStorage.removeItem(STORAGE_KEYS.STATS);
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
}

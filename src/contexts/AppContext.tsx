'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Book, ReadingStats, AppSettings } from '@/types';
import {
  getBooks,
  saveBooks,
  getStats,
  saveStats,
  getSettings,
  saveSettings,
} from '@/lib/storage';
import { DEFAULT_SETTINGS, DEFAULT_STATS } from '@/lib/constants';

interface AppContextType {
  books: Book[];
  stats: ReadingStats;
  settings: AppSettings;
  addBook: (book: Book) => void;
  updateBook: (id: string, updates: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  updateStats: (updates: Partial<ReadingStats>) => void;
  updateSettings: (updates: Partial<AppSettings>) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [books, setBooks] = useState<Book[]>([]);
  const [stats, setStats] = useState<ReadingStats>(DEFAULT_STATS);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setBooks(getBooks());
      setStats(getStats());
      setSettings(getSettings());
      setIsLoading(false);
    }
  }, []);

  const addBook = useCallback((book: Book) => {
    setBooks((prev) => {
      const updated = [...prev, book];
      saveBooks(updated);
      return updated;
    });
  }, []);

  const updateBook = useCallback((id: string, updates: Partial<Book>) => {
    setBooks((prev) => {
      const updated = prev.map((b) => (b.id === id ? { ...b, ...updates } : b));
      saveBooks(updated);
      return updated;
    });
  }, []);

  const deleteBook = useCallback((id: string) => {
    setBooks((prev) => {
      const updated = prev.filter((b) => b.id !== id);
      saveBooks(updated);
      return updated;
    });
  }, []);

  const updateStats = useCallback((updates: Partial<ReadingStats>) => {
    setStats((prev) => {
      const updated = { ...prev, ...updates };
      saveStats(updated);
      return updated;
    });
  }, []);

  const updateSettings = useCallback((updates: Partial<AppSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...updates };
      saveSettings(updated);
      return updated;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        books,
        stats,
        settings,
        addBook,
        updateBook,
        deleteBook,
        updateStats,
        updateSettings,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

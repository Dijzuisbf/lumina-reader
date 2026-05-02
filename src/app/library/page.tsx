'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, SortAsc, BookOpen } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { BookCard } from '@/components/BookCard';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

type FilterStatus = 'all' | 'reading' | 'completed' | 'toread';
type SortOption = 'date' | 'title' | 'author' | 'progress';

export default function LibraryPage() {
  const { books, updateBook, deleteBook } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [sortBy, setSortBy] = useState<SortOption>('date');

  const filteredBooks = books
    .filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || book.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return a.author.localeCompare(b.author);
        case 'progress':
          return b.progress - a.progress;
        case 'date':
        default:
          return b.addedAt - a.addedAt;
      }
    });

  const statusCounts = {
    all: books.length,
    reading: books.filter((b) => b.status === 'reading').length,
    completed: books.filter((b) => b.status === 'completed').length,
    toread: books.filter((b) => b.status === 'toread').length,
  };

  return (
    <div className="min-h-screen animated-gradient">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <Header
        sidebarCollapsed={sidebarCollapsed}
        onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <main
        className="pt-16 transition-all duration-300"
        style={{ paddingLeft: sidebarCollapsed ? 80 : 260 }}
      >
        <div className="p-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold text-text-primary mb-2">Bibliothèque</h1>
            <p className="text-text-secondary">{books.length} livres dans votre collection</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col md:flex-row gap-4 mb-8"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Rechercher par titre ou auteur..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-background-surface border border-border rounded-xl text-text-primary placeholder-text-secondary focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all"
              />
            </div>

            <div className="flex gap-2">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none pl-4 pr-10 py-3 bg-background-surface border border-border rounded-xl text-text-primary cursor-pointer focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all"
                >
                  <option value="date">Date d&apos;ajout</option>
                  <option value="title">Titre</option>
                  <option value="author">Auteur</option>
                  <option value="progress">Progression</option>
                </select>
                <SortAsc className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary pointer-events-none" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-2 mb-8 overflow-x-auto pb-2"
          >
            {(['all', 'reading', 'completed', 'toread'] as FilterStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all ${
                  statusFilter === status
                    ? 'gradient-bg text-white shadow-glow'
                    : 'bg-background-surface text-text-secondary hover:text-text-primary'
                }`}
              >
                {status === 'all' ? 'Tous' : status === 'reading' ? 'En lecture' : status === 'completed' ? 'Terminés' : 'À lire'}
                <span className="ml-2 text-sm opacity-70">({statusCounts[status]})</span>
              </button>
            ))}
          </motion.div>

          {filteredBooks.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence>
                {filteredBooks.map((book, index) => (
                  <motion.div
                    key={book.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <BookCard
                      book={book}
                      onRead={(id) => (window.location.href = `/reader/${id}`)}
                      onDelete={deleteBook}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-background-surface flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                Aucun livre trouvé
              </h3>
              <p className="text-text-secondary">
                {searchQuery
                  ? 'Essayez avec d&apos;autres termes de recherche'
                  : 'Importez des livres pour commencer'}
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
